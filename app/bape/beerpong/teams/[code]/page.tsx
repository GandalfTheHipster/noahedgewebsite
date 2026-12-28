import type { Metadata } from "next"
import DirectImage from "@/components/ui/DirectImage"
import { getBapeMediaSource } from "@/lib/bape-media"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react"
import type { CSSProperties } from "react"

import { BapePageShell, BapePanel, BapeSectionHeader } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BeerPongSeasonResults } from "@/components/bape/BeerPongSeasonResults"
import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { TeamLink } from "@/components/entity/TeamLink"
import { BAPE_PROFILES, DEFAULT_BAPE_PROFILE_AVATAR, getBapeProfileAvatar } from "@/lib/data/BapeProfiles"
import { BEERPONG_2025_26_TEAMS, BEERPONG_LEAGUE_LOGO, BEERPONG_TEAMS, CHRISTMAS_DAY_CEASEFIRE } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_COMPLETED_FIXTURES, getCompletedBeerPongRounds } from "@/lib/data/beerpong/BeerPongFixture"
import { formatGamedayTime, gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { BEERPONG_2025_26_ARCHIVE, BEERPONG_2025_26_PLAYOFFS, getBeerPongPlayoffFinish } from "@/lib/data/beerpong/playoffs"

import styles from "../teams.module.css"

type Match = {
  teamA: string
  teamB: string
  scoreA: number | null
  scoreB: number | null
}

function getRecord(matches: Match[], teamCode: string) {
  let wins = 0
  let losses = 0
  let draws = 0

  for (const match of matches) {
    if (match.scoreA === null || match.scoreB === null) continue

    const isTeamA = match.teamA === teamCode
    const score = isTeamA ? match.scoreA : match.scoreB
    const opponentScore = isTeamA ? match.scoreB : match.scoreA
    if (score > opponentScore) wins++
    else if (score < opponentScore) losses++
    else draws++
  }

  return { wins, losses, draws, played: wins + losses + draws }
}

function formatRecord({ wins, losses, draws }: ReturnType<typeof getRecord>) {
  return draws > 0 ? `${wins}–${losses}–${draws}` : `${wins}–${losses}`
}

export function generateStaticParams() {
  return BEERPONG_TEAMS.map((team) => ({ code: team.code.toLowerCase() }))
}

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params
  const team = BEERPONG_TEAMS.find((team) => team.code.toLowerCase() === code)
  if (!team) return { title: "Teams | Bape Beer Pong League" }

  return {
    title: `${team.name} | Bape Beer Pong League`,
    icons: { icon: team.logo },
  }
}

export default async function BeerPongTeamPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const team = BEERPONG_TEAMS.find((team) => team.code.toLowerCase() === code)
  if (!team) notFound()

  const isFolded = Boolean(team.foldedInto)
  const destination = BEERPONG_TEAMS.find(({ code }) => code === team.foldedInto)
  const mergedClub = BEERPONG_TEAMS.find(({ foldedInto }) => foldedInto === team.code)
  const seasonTeam = BEERPONG_2025_26_TEAMS.find((club) => club.code === team.code)
  const playersById = new Map(BAPE_PROFILES.map((player) => [player.bapeID, player]))
  const transferredPlayers = team.players
    .flatMap((id) => playersById.get(id) ?? [])
    .map(({ firstName, lastName }) => `${firstName} ${lastName}`)
    .join(", ")
  const players = team.players.flatMap((id) => playersById.get(id) ?? []).slice(0, 4).map((player) => {
    const avatar = getBapeProfileAvatar(player)
    return { ...player, portrait: avatar === DEFAULT_BAPE_PROFILE_AVATAR ? null : getBapeMediaSource(avatar, "thumb") }
  })
  const results = BEERPONG_COMPLETED_FIXTURES.filter(
    (match) => match.teamA === team.code || match.teamB === team.code,
  )
  const gamedays = gamedays2027.map(({ fixtures, ...day }) => ({
    ...day,
    fixtures: fixtures.filter((match) => match.teamA === team.code || match.teamB === team.code),
  }))
  const playoffs = BEERPONG_2025_26_PLAYOFFS.filter(
    (match) => match.teamA === team.code || match.teamB === team.code,
  )

  const grandFinals = playoffs.filter((match) => match.round === "grand-final")
  const championships = grandFinals.filter((match) => match.winner === team.code).length
  const allTimeRecord = getRecord([...results, ...playoffs], team.code)
  const regularSeasonRecord = getRecord(results, team.code)
  const recentResults = [
    ...getCompletedBeerPongRounds(results).flatMap(({ round, matches }) =>
      matches.map((match) => ({ ...match, id: `${round}-${match.game}`, label: `Round ${round}` })),
    ),
    ...playoffs,
  ].slice(-4).reverse()
  const opponents = BEERPONG_TEAMS
    .filter((club) => club.code !== team.code)
    .sort((a, b) => Number(Boolean(a.foldedInto)) - Number(Boolean(b.foldedInto)) || a.name.localeCompare(b.name))
    .map((club) => {
      const involvesOpponent = (match: Match) => match.teamA === club.code || match.teamB === club.code

      return {
        club,
        regularSeason: getRecord(results.filter(involvesOpponent), team.code),
        playoffs: getRecord(playoffs.filter(involvesOpponent), team.code),
      }
    })

  const stats = [
    { label: "Championships", value: championships },
    { label: "Grand Final appearances", value: grandFinals.length },
    { label: "All-time record", value: formatRecord(allTimeRecord) },
    { label: "Established", value: team.establishedYear },
  ]
  const previousLogos = team.previousLogos ?? []
  const profileSections = [
    { label: "Roster", id: "roster" },
    { label: "Stats", id: "stats" },
  ]
  if (!isFolded) profileSections.push({ label: "Schedule", id: "schedule" })
  if (seasonTeam) profileSections.push({ label: "History", id: "history" })
  if (previousLogos.length > 0) {
    profileSections.push({ label: "Logos", id: "previous-logos" })
  }

  return (
    <BapePageShell>
      <div className="flex flex-col gap-8 sm:gap-10" style={{ "--club-color": team.color } as CSSProperties}>
        <BeerPongPageHeader titleAs="p" />

        <section aria-labelledby="team-name">
          <div className={`${styles.clubHero} relative grid min-h-52 grid-cols-[minmax(0,1fr)_5rem] items-center gap-2 overflow-hidden px-4 py-7 text-white min-[400px]:grid-cols-[minmax(0,1fr)_7rem] sm:grid-cols-[minmax(0,1fr)_12rem] sm:gap-6 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,1fr)_17rem] lg:px-10`}>
            <div className="relative min-w-0">
              <Link href="/bape/beerpong/teams" className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline sm:text-sm">
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                All teams
              </Link>
              <h1 id="team-name" className="text-pretty text-[clamp(1.75rem,5.8vw,4.75rem)] font-black uppercase leading-[0.98] tracking-tight">
                {team.name}
              </h1>
            </div>
            <div className={`${styles.crest} grid aspect-square place-items-center`}>
              <DirectImage src={team.logo} alt="" width={220} height={220} preload className="size-full max-h-[220px] object-contain drop-shadow-xl" />
            </div>
          </div>
          <nav aria-label="Team profile" className="flex border-x border-b bg-card sm:px-4">
            {profileSections.map(({ label, id }) => (
              <a key={id} href={`#${id}`} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 px-1 text-xs font-bold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:flex-none sm:px-5 sm:text-sm">
                {label}
                <ArrowDown aria-hidden="true" className="hidden size-3.5 text-muted-foreground sm:block" />
              </a>
            ))}
          </nav>
        </section>

        {destination && (
          <BapePanel className="space-y-2 p-4 sm:p-5">
            <h2 className="font-bold">Christmas Day Ceasefire</h2>
            <p className="text-sm text-muted-foreground">
              <>{team.name} folded on <time dateTime={CHRISTMAS_DAY_CEASEFIRE.date}>25 December 2026</time>. {team.code === "PCK" ? "As part of the merger, " : ""}{transferredPlayers} joins <Link href={`/bape/beerpong/teams/${destination.code.toLowerCase()}`} className="underline underline-offset-4">{destination.name}</Link> for 2027. {team.shortName}’s results and club records are archived here.</>
            </p>
            <Link href={`/beerpong/articles/${CHRISTMAS_DAY_CEASEFIRE.slug}`} className="inline-block text-sm font-semibold underline underline-offset-4">
              Read the merger announcement
            </Link>
          </BapePanel>
        )}

        {recentResults.length > 0 && (
          <section aria-labelledby="recent-results" className="overflow-hidden rounded-sm border bg-card">
            <div className="flex items-center justify-between gap-3 border-b bg-muted/40 px-3 py-2 sm:px-4">
              <h2 id="recent-results" className="text-sm font-extrabold uppercase tracking-wide">Recent results</h2>
              {!isFolded && <a href="#schedule" className="inline-flex min-h-8 items-center gap-1.5 text-xs font-semibold underline-offset-4 hover:underline sm:text-sm">
                2027 schedule
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </a>}
            </div>
            <ul className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
              {recentResults.map((match) => {
                const isTeamA = match.teamA === team.code
                const score = isTeamA ? match.scoreA : match.scoreB
                const opponentScore = isTeamA ? match.scoreB : match.scoreA
                const opponent = BEERPONG_2025_26_TEAMS.find((club) => club.code === (isTeamA ? match.teamB : match.teamA))
                const outcome = score === opponentScore ? "Draw" : score > opponentScore ? "Won" : "Lost"

                return (
                  <li key={match.id} className="min-w-0 bg-card px-3 py-3 sm:px-4">
                    <div className="mb-2 flex flex-wrap justify-between gap-x-2 gap-y-0.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                      <span>{match.label}</span>
                      <span>Final</span>
                    </div>
                    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 text-sm font-semibold">
                      <DirectImage src={seasonTeam?.logo ?? team.logo} alt="" width={24} height={24} className="size-5 object-contain" />
                      <span title={team.name} className="truncate">{team.shortName}</span>
                      <span className="font-bold tabular-nums">{score}</span>
                      {opponent ? <DirectImage src={opponent.logo} alt="" width={24} height={24} className="size-5 object-contain" /> : <span />}
                      <span title={opponent?.name} className="truncate">{opponent?.shortName ?? (isTeamA ? match.teamB : match.teamA)}</span>
                      <span className="font-bold tabular-nums">{opponentScore}</span>
                    </div>
                    <p className="mt-2 text-xs font-semibold text-muted-foreground">{outcome}</p>
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-10">
          <section id="roster" aria-labelledby="roster-title" className="grid scroll-mt-32 content-start gap-4">
            <h2 id="roster-title" className="border-b pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Roster</h2>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {players.map((player) => (
                <li key={player.bapeID} className={isFolded ? "grayscale" : undefined}>
                  <EntityTrigger
                    type="person"
                    id={String(player.bapeID)}
                    className="flex h-full w-full flex-col overflow-hidden rounded-sm border bg-card hover:bg-muted"
                  >
                    <span className={`${styles.playerPortrait} grid h-32 w-full place-items-end justify-items-center border-b sm:h-40`}>
                      <DirectImage
                        src={player.portrait ?? BEERPONG_LEAGUE_LOGO}
                        alt=""
                        width={160}
                        height={160}
                        className={player.portrait
                          ? "size-32 max-w-full object-cover object-top sm:size-40"
                          : "size-20 self-center object-contain sm:size-24"}
                      />
                    </span>
                    <span className={`px-3 py-3 text-pretty text-sm font-bold leading-tight sm:text-base ${isFolded ? "text-muted-foreground" : ""}`}>
                      {player.firstName} {player.lastName}
                      {isFolded && <span className="mt-1 block text-xs font-medium">Former player</span>}
                      {!isFolded && (
                        <span className="mt-1 block text-xs font-medium text-muted-foreground">
                          {mergedClub?.players.includes(player.bapeID) ? "Joined 2027" : "Founder"}
                        </span>
                      )}
                    </span>
                  </EntityTrigger>
                </li>
              ))}
            </ul>
          </section>

          <section id="stats" aria-labelledby="stats-title" className="grid scroll-mt-32 content-start gap-4">
            <h2 id="stats-title" className="border-b pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Club stats</h2>
            <dl className="grid grid-cols-2 overflow-hidden rounded-sm border bg-card">
              {stats.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1 border-b px-3 py-4 odd:border-r [&:nth-last-child(-n+2)]:border-b-0 sm:px-5 sm:py-5">
                  <dt className="order-2 text-xs font-semibold text-muted-foreground sm:text-sm">{label}</dt>
                  <dd className="text-3xl font-black tabular-nums tracking-tight sm:text-4xl">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section className="flex flex-col gap-4">
          <BapeSectionHeader title="Head-to-head" />
          <BapePanel className="overflow-hidden">
            <table className="w-full table-fixed text-xs sm:table-auto sm:text-sm">
              <thead className="border-b bg-muted/30 text-xs text-muted-foreground sm:text-sm">
                <tr>
                  <th scope="col" className="w-[40%] px-2 py-3 text-left sm:w-auto sm:px-4">Opponent</th>
                  <th scope="col" className="px-0.5 py-3 sm:px-2">Regular season</th>
                  <th scope="col" className="px-0.5 py-3 sm:px-2">Playoffs</th>
                  <th scope="col" className="px-0.5 py-3 sm:px-2">Overall</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {opponents.map(({ club, regularSeason, playoffs }) => {
                  const overall = {
                    wins: regularSeason.wins + playoffs.wins,
                    losses: regularSeason.losses + playoffs.losses,
                    draws: regularSeason.draws + playoffs.draws,
                    played: regularSeason.played + playoffs.played,
                  }

                  return (
                    <tr key={club.code} className={club.foldedInto ? "text-muted-foreground" : undefined}>
                      <th scope="row" className="px-2 py-2 text-left font-medium sm:px-4">
                        <a href={`/bape/beerpong/teams/${club.code.toLowerCase()}`} className="inline-flex items-center gap-1.5 hover:underline sm:gap-2">
                          <DirectImage src={club.logo} alt="" width={28} height={28} className={`size-4 shrink-0 object-contain sm:size-7 ${club.foldedInto ? "grayscale" : ""}`} />
                          {club.name}
                        </a>
                      </th>
                      {[regularSeason, playoffs, overall].map((record, index) => (
                        <td key={index} className={`whitespace-nowrap px-0.5 py-2 text-center tabular-nums sm:px-2 ${index === 2 ? "font-semibold" : ""}`}>
                          {record.played ? formatRecord(record) : <span aria-label="No matches">—</span>}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </BapePanel>
        </section>

        {!isFolded && <section id="schedule" className="flex scroll-mt-32 flex-col gap-4">
          <BapeSectionHeader title="2027 Schedule" />
          <div className="grid gap-4 md:grid-cols-2">
            {gamedays.filter(({ fixtures }) => fixtures.length > 0).map(({ slug, label, date, displayDate, href, fixtures }) => (
              <BapePanel key={slug} className="min-w-0 overflow-hidden">
                <h3 className="border-b bg-muted/40 text-sm font-bold">
                  <Link href={href} className="flex items-center gap-2 px-3 py-3 underline-offset-4 hover:underline sm:px-4">
                    {label}
                    <time dateTime={date} className="ml-auto font-medium text-muted-foreground">{displayDate}</time>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </h3>
                <ul className="divide-y">
                  {fixtures.map(({ game, teamA, teamB, time, table, scoreA, scoreB }) => {
                    const isTeamA = teamA === team.code
                    const opponentCode = isTeamA ? teamB : teamA
                    const opponent = BEERPONG_TEAMS.find(({ code }) => code === opponentCode)
                    const score = isTeamA ? scoreA : scoreB
                    const opponentScore = isTeamA ? scoreB : scoreA

                    return (
                      <li key={game} className="grid grid-cols-[5rem_minmax(0,1fr)_auto] items-center gap-2 px-3 py-2 text-sm sm:px-4">
                        <div className="text-xs tabular-nums">
                          <time dateTime={`${date}T${time}`} className="block font-semibold">{formatGamedayTime(time)}</time>
                          <span className="text-muted-foreground">Table {table}</span>
                        </div>
                        <TeamLink code={opponentCode} className="flex min-w-0 items-center gap-2 font-semibold">
                          {opponent && <DirectImage src={opponent.logo} alt="" width={28} height={28} className="size-7 shrink-0 object-contain" />}
                          {opponent?.shortName ?? opponentCode}
                        </TeamLink>
                        {score !== null && opponentScore !== null && (
                          <span className="font-semibold tabular-nums">{score}–{opponentScore}</span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </BapePanel>
            ))}
          </div>
        </section>}

        {seasonTeam && (
          <section id="history" className="flex scroll-mt-32 flex-col gap-4">
            <BapeSectionHeader title="History" />
            <BapePanel className="p-4 sm:p-5">
              <Link href="/bape/beerpong/2025-2026" className="font-semibold hover:underline">
                {BEERPONG_2025_26_ARCHIVE.season}
              </Link>
              <p className="mt-1 text-sm text-muted-foreground">
                {formatRecord(regularSeasonRecord)} regular season · {team.pts} points · {getBeerPongPlayoffFinish(team.code)}
              </p>
              <ul className="mt-4 divide-y border-t text-sm">
                {playoffs.map((match) => {
                  const isTeamA = match.teamA === team.code
                  const opponent = BEERPONG_2025_26_TEAMS.find((club) => club.code === (isTeamA ? match.teamB : match.teamA))
                  const score = isTeamA ? match.scoreA : match.scoreB
                  const opponentScore = isTeamA ? match.scoreB : match.scoreA

                  return (
                    <li key={match.id} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2">
                      <span>{match.label} vs {opponent?.name}</span>
                      <span className="font-medium tabular-nums">
                        {match.winner === team.code ? "Won" : "Lost"} {score}–{opponentScore}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </BapePanel>
            {results.length > 0 && (
              <div className="grid gap-3" aria-label="2026 regular-season results">
                <p className="font-semibold">2026 regular-season results</p>
                <BeerPongSeasonResults teams={BEERPONG_2025_26_TEAMS} fixtures={results} />
              </div>
            )}
          </section>
        )}

        {previousLogos.length > 0 && (
          <section id="previous-logos" className="flex scroll-mt-32 flex-col gap-4">
            <BapeSectionHeader title="Previous Logos" />
            <ul className="flex flex-wrap gap-4">
              {previousLogos.map(({ src, label }) => (
                <li key={src} className="w-40 overflow-hidden rounded-sm border bg-card sm:w-48">
                  <figure>
                    <div className="grid aspect-square place-items-center border-b bg-muted/40 p-5">
                      <DirectImage src={src} alt={`${label} crest`} width={144} height={144} className="size-full object-contain" />
                    </div>
                    <figcaption className="px-3 py-3 text-sm font-bold">{label}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </BapePageShell>
  )
}
