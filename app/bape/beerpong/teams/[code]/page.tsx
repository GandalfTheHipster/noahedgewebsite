import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { BapePageShell, BapePanel, BapeSectionHeader } from "@/components/bape/BapePageChrome"
import { BeerPongFixtureCard } from "@/components/bape/BeerPongFixtureCard"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BeerPongSeasonResults } from "@/components/bape/BeerPongSeasonResults"
import { BAPE_PROFILES, getBapeProfileAvatar } from "@/lib/data/BapeProfiles"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_COMPLETED_FIXTURES, BEERPONG_UPCOMING_FIXTURES } from "@/lib/data/beerpong/BeerPongFixture"
import { BEERPONG_2025_26_ARCHIVE, BEERPONG_2025_26_PLAYOFFS, getBeerPongPlayoffFinish } from "@/lib/data/beerpong/playoffs"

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

export default async function BeerPongTeamPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const team = BEERPONG_TEAMS.find((team) => team.code.toLowerCase() === code)
  if (!team) notFound()

  const players = Object.values(BAPE_PROFILES).filter((player) => team.players.includes(player.bapeID))
  const results = BEERPONG_COMPLETED_FIXTURES.filter(
    (match) => match.teamA === team.code || match.teamB === team.code,
  )
  const upcoming = BEERPONG_UPCOMING_FIXTURES.filter(
    (match) => match.teamA === team.code || match.teamB === team.code,
  )
  const playoffs = BEERPONG_2025_26_PLAYOFFS.filter(
    (match) => match.teamA === team.code || match.teamB === team.code,
  )

  const grandFinals = playoffs.filter((match) => match.round === "grand-final")
  const championships = grandFinals.filter((match) => match.winner === team.code).length
  const allTimeRecord = getRecord([...results, ...playoffs], team.code)
  const regularSeasonRecord = getRecord(results, team.code)
  const opponents = BEERPONG_TEAMS
    .filter((club) => club.code !== team.code)
    .sort((a, b) => a.name.localeCompare(b.name))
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

  return (
    <BapePageShell>
      <div className="flex flex-col gap-8">
        <BeerPongPageHeader />

        <BapePanel className="overflow-hidden">
          <section aria-label="Club overview" className="flex items-center gap-4 p-4 sm:gap-6 sm:p-6">
            <Image src={team.logo} alt="" width={104} height={104} className="size-20 shrink-0 object-contain sm:size-[104px]" />
            <div>
              <h2 className="mb-2 text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{team.name}</h2>
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Players</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {players.map((player) => (
                  <li key={player.bapeID} className="flex items-center gap-2 text-sm font-medium sm:text-base">
                    <Image src={getBapeProfileAvatar(player)} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
                    {player.firstName} {player.lastName}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <dl id="stats" className="scroll-mt-24 grid grid-cols-2 bg-muted/30 text-center sm:grid-cols-4">
            {stats.map(({ label, value }) => (
              <div key={label} className="flex flex-col items-center gap-1 border-t px-2 py-4 odd:border-r sm:border-r sm:py-5 sm:last:border-r-0">
                <dt className="order-2 text-xs font-medium text-muted-foreground sm:text-sm">{label}</dt>
                <dd className="text-2xl font-bold tabular-nums tracking-tight sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </BapePanel>

        <section className="flex flex-col gap-4">
          <div>
            <BapeSectionHeader title="Head-to-head" />
            <p className="mt-1 text-sm text-muted-foreground">
              Records show wins–losses, with draws where applicable. All-time totals include playoffs.
            </p>
          </div>
          <BapePanel className="overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b bg-muted/30 text-xs text-muted-foreground sm:text-sm">
                <tr>
                  <th scope="col" className="px-3 py-3 text-left sm:px-4">Opponent</th>
                  <th scope="col" className="px-2 py-3">Regular season</th>
                  <th scope="col" className="px-2 py-3">Playoffs</th>
                  <th scope="col" className="px-2 py-3">Overall</th>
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
                    <tr key={club.code}>
                      <th scope="row" className="px-3 py-2 text-left font-medium sm:px-4">
                        <Link href={`/bape/beerpong/teams/${club.code.toLowerCase()}`} className="inline-flex items-center gap-2 hover:underline">
                          <Image src={club.logo} alt="" width={28} height={28} className="size-7 shrink-0 object-contain" />
                          {club.name}
                        </Link>
                      </th>
                      {[regularSeason, playoffs, overall].map((record, index) => (
                        <td key={index} className={`whitespace-nowrap px-2 py-2 text-center tabular-nums ${index === 2 ? "font-semibold" : ""}`}>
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

        <section className="flex flex-col gap-4">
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
                const opponent = BEERPONG_TEAMS.find((club) => club.code === (isTeamA ? match.teamB : match.teamA))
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
        </section>

        <section id="schedule" className="flex scroll-mt-24 flex-col gap-4">
          <BapeSectionHeader title="Schedule" />
          {upcoming.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((fixture) => (
                <BeerPongFixtureCard key={`${fixture.round}-${fixture.game}`} fixture={fixture} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No upcoming matches are scheduled.</p>
          )}
          {results.length > 0 && (
            <>
              <h3 className="font-semibold">Regular-season results</h3>
              <BeerPongSeasonResults fixtures={results} />
            </>
          )}
        </section>
      </div>
    </BapePageShell>
  )
}
