"use client"

import DirectImage from "@/components/ui/DirectImage"
import { Dialog } from "radix-ui"
import { ArrowUpRight, ChevronDown, X } from "lucide-react"

import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { BAPE_PROFILES, DEFAULT_BAPE_PROFILE_AVATAR, getBapeProfileAvatar, getBapeProfileThumbnail } from "@/lib/data/BapeProfiles"
import { getOlympicCountry } from "@/lib/data/olympics/countries"
import { expandDivisionResults } from "@/lib/data/olympics/division-results"
import { getDrinkingStandings, type DrinkingTeamRoster } from "@/lib/olympics-drinking"
import type { OlympicEvent } from "@/lib/data/olympics/olympics-template"

export function UpcomingOlympicsEvent({
  event,
  hasMedalGames,
  teamRosters = [],
  compact = false,
  result = false,
}: {
  event: OlympicEvent
  hasMedalGames?: boolean
  teamRosters?: DrinkingTeamRoster[]
  compact?: boolean
  result?: boolean
}) {
  const completed = event.status === "completed"
  const showDrinkingDetails = event.id === "drinking" && (!completed || event.drinkingContributions || event.drinkingTeamScores)
  const showSchedule = !event.nights?.length && (!completed || event.scheduledDate || event.scheduledTime || event.location)
  const order = event.battingOrder ?? event.playingOrder
  const orderLabel = event.battingOrder ? "Batting order" : "Playing order"
  const scoreLabel = event.battingOrder ? "Runs" : "Points"
  const results = event.battingOrder ? event.runs : event.points
  const divisionResults = completed && event.divisions?.length && !result ? expandDivisionResults(event) : []
  const podium = divisionResults.length ? {
    ...event,
    gold: divisionResults.flatMap((division) => division.gold ?? []),
    silver: divisionResults.flatMap((division) => division.silver ?? []),
    bronze: divisionResults.flatMap((division) => division.bronze ?? []),
  } : event

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        {result ? (
          <button
            type="button"
            className="group flex min-h-11 w-full min-w-0 items-center gap-2 rounded-md text-left text-xs font-medium leading-snug text-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-2.5 sm:text-sm"
          >
            <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center text-lg leading-none sm:size-7 sm:text-xl">{event.emoji}</span>
            <span className="min-w-0 underline-offset-4 group-hover:underline [overflow-wrap:anywhere]">{event.name}</span>
          </button>
        ) : <button
          type="button"
          id={`event-${event.id}`}
          className={compact
            ? "mt-1 inline-flex min-h-8 items-center gap-1.5 rounded-md text-left text-sm font-semibold text-foreground underline-offset-4 hover:text-violet-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            : "group flex min-h-20 w-full min-w-0 items-center gap-3 rounded-lg px-1 py-4 text-left transition hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"}
        >
          <span aria-hidden="true" className={compact ? "shrink-0 text-base leading-none" : "grid size-10 shrink-0 place-items-center rounded-xl bg-muted/40 text-xl leading-none"}>{event.emoji}</span>
          <span className={compact ? "" : "min-w-0 flex-1"}>
            <span className={compact ? "" : "block text-sm font-medium text-foreground/90 group-hover:underline underline-offset-4"}>{event.name}</span>
            {!compact ? (
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                {event.scheduledDate
                  ? [event.scheduledDate, event.scheduledTime].filter(Boolean).join(" · ")
                  : event.nights?.length
                    ? `${event.nights.length} sessions`
                    : "View event details"}
              </span>
            ) : null}
          </span>
          {!compact ? <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground/60 transition group-hover:text-foreground" /> : null}
        </button>}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55" />
        <Dialog.Content
          aria-describedby={undefined}
          className={`fixed left-1/2 top-1/2 z-50 max-h-[86dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl border bg-background shadow-2xl focus:outline-none ${event.nights?.length ? "" : "p-6"}`}
        >
          <div className={event.nights?.length ? "sticky top-0 z-10 border-b bg-background px-4 py-4 sm:px-5" : ""}>
          <div className="flex items-center gap-3 pr-10">
            <span aria-hidden="true" className="text-3xl leading-none">{event.emoji}</span>
            <Dialog.Title className="text-xl font-semibold">{event.name}</Dialog.Title>
          </div>
          <Dialog.Close asChild>
            <button
              type="button"
              aria-label="Close event"
              className="absolute right-3 top-3 grid size-10 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-5" />
            </button>
          </Dialog.Close>
          </div>
          <div className={event.nights?.length ? "px-4 pb-5 sm:px-5" : ""}>
          {showDrinkingDetails && !completed ? (
            <p className="mt-6 rounded-xl border bg-muted/20 p-4 text-sm">
              Begins at check-in and ends when the closing ceremony begins.
            </p>
          ) : showSchedule ? <dl className="mt-6 grid grid-cols-2 gap-3 rounded-xl border bg-muted/20 p-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Date</dt>
              <dd className="mt-1 text-sm font-semibold">{event.scheduledDate || "To be confirmed"}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Time</dt>
              <dd className="mt-1 text-sm font-semibold">{event.scheduledTime || "To be confirmed"}</dd>
            </div>
            {event.location ? (
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs font-medium text-muted-foreground">Location</dt>
                <dd className="mt-1 text-sm font-semibold">{event.location}</dd>
              </div>
            ) : null}
          </dl> : null}
          {event.nights?.length ? (
            <CookingDetails nights={event.nights} />
          ) : event.bowlingScores ? (
            <BowlingScores scores={event.bowlingScores} />
          ) : event.id === "mario-kart" && event.points ? (
            <div className="mt-6 grid gap-6">
              <section className="grid gap-3" aria-label="Mario Kart points">
                <h3 className="text-sm font-semibold">Points</h3>
                <div className="overflow-hidden rounded-xl border">
                  <table className="w-full text-sm">
                    <caption className="sr-only">Mario Kart team points</caption>
                    <thead className="bg-muted/40 text-muted-foreground">
                      <tr>
                        <th scope="col" className="px-4 py-3 text-left font-medium">Country</th>
                        <th scope="col" className="px-4 py-3 text-right font-medium">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(event.points ?? {}).map(([country, points]) => (
                        <tr key={country} className="border-t">
                          <th scope="row" className="px-4 py-2"><MatchTeam country={country} align="left" /></th>
                          <td className="px-4 py-2 text-right font-semibold tabular-nums">
                            {points ?? <><span aria-hidden="true">—</span><span className="sr-only">Not recorded</span></>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              {!completed && <EventPodium />}
            </div>
          ) : showDrinkingDetails ? (
            <DrinkingDetails rosters={teamRosters} event={event} />
          ) : event.masterminds ? (
            <TriviaDetails event={event} />
          ) : event.runners?.length ? (
            <SprintRunners runners={event.runners} />
          ) : order?.length ? (
            <section className="mt-6 grid gap-3" aria-label={orderLabel}>
              <div className="flex items-center justify-between px-4">
                <h3 className="text-sm font-semibold">{orderLabel}</h3>
                <span className="w-14 text-center text-xs font-medium text-muted-foreground">{scoreLabel}</span>
              </div>
              <ol className="grid gap-3">
                {order.map((country, index) => (
                  <li key={country} className="flex items-center gap-3 rounded-xl border bg-muted/20 px-4 py-3">
                    <span aria-hidden="true" className="w-6 shrink-0 text-sm font-semibold tabular-nums text-muted-foreground">{index + 1}</span>
                    <MatchTeam country={country} align="left" />
                    <span
                      aria-label={`${country} ${scoreLabel.toLowerCase()}: ${results?.[country] ?? "not recorded"}`}
                      className="flex min-h-10 w-14 shrink-0 items-center justify-center rounded-md border bg-background text-sm font-semibold tabular-nums"
                    >
                      {results?.[country] ?? <span aria-hidden="true">—</span>}
                    </span>
                  </li>
                ))}
              </ol>
              <ScoreMedals order={order} results={results} scoreLabel={scoreLabel} />
            </section>
          ) : event.divisions?.length ? (
            <PickleballDetails event={event} />
          ) : (hasMedalGames && !completed) || event.openingMatchWinners?.length ? (
            <div className="mt-6 grid gap-5">
              <MedalGames
                openingMatches={event.openingMatches}
                openingMatchWinners={event.openingMatchWinners}
                goldWinner={event.gold?.[0]}
                bronzeWinner={event.bronze?.[0]}
              />
            </div>
          ) : completed ? null : (
            <div className="mt-6 grid gap-3" role="list" aria-label="Games to be scheduled">
              {[1, 2].map((game) => (
                <div key={game} role="listitem" className="h-20 rounded-xl border border-dashed bg-muted/20">
                  <span className="sr-only">Game {game}, to be scheduled</span>
                </div>
              ))}
            </div>
          )}
          {completed && (
            <div className="mt-6">
              <EventPodium event={podium} />
            </div>
          )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function PickleballDetails({ event }: { event: OlympicEvent }) {
  return (
    <div className="mt-6 grid gap-5">
      {event.divisions?.map((division) => (
        <section key={division.name} className="grid gap-4 rounded-xl border p-3 sm:p-4" aria-label={division.name}>
          <h3 className="border-b pb-3 text-base font-semibold">{division.name}</h3>
          <MedalGames
            openingMatches={event.openingMatches}
            goldMatch={division.goldMatch}
            bronzeMatch={division.bronzeMatch}
            players={division.players}
          />
        </section>
      ))}
    </div>
  )
}

function MedalGames({ openingMatches, openingMatchWinners, goldWinner, bronzeWinner, goldMatch, bronzeMatch, players }: {
  openingMatches?: OlympicEvent["openingMatches"]
  openingMatchWinners?: OlympicEvent["openingMatchWinners"]
  goldWinner?: string
  bronzeWinner?: string
  goldMatch?: NonNullable<OlympicEvent["divisions"]>[number]["goldMatch"]
  bronzeMatch?: NonNullable<OlympicEvent["divisions"]>[number]["bronzeMatch"]
  players?: Record<string, [string, string?]>
}) {
  const [firstMatch, secondMatch] = openingMatches ?? []
  const [firstWinner, secondWinner] = openingMatchWinners ?? []
  const firstLoser = firstWinner && firstMatch?.includes(firstWinner) && firstMatch.find((team) => team !== firstWinner)
  const secondLoser = secondWinner && secondMatch?.includes(secondWinner) && secondMatch.find((team) => team !== secondWinner)

  return (
    <>
      <section className="grid gap-3" aria-label="Opening matches">
        <h3 className="text-sm font-semibold">Opening matches</h3>
        {openingMatches?.length ? (
          openingMatches.map((teams, index) => (
            <GameSlot key={index} label={`Match ${index + 1}`} teams={teams} players={players} winner={openingMatchWinners?.[index]} />
          ))
        ) : (
          <>
            <GameSlot label="Match 1" />
            <GameSlot label="Match 2" />
          </>
        )}
      </section>
      <section className="grid gap-3" aria-label="Gold medal game">
        <h3 className="text-sm font-semibold"><span aria-hidden="true">🥇 </span>Gold medal game</h3>
        <GameSlot label="Gold medal game" teams={goldMatch?.teams ?? (firstWinner && secondWinner && firstLoser && secondLoser ? [firstWinner, secondWinner] : undefined)} winner={goldMatch?.winner ?? goldWinner} players={players} />
      </section>
      <section className="grid gap-3" aria-label="Bronze medal game">
        <h3 className="text-sm font-semibold"><span aria-hidden="true">🥉 </span>Bronze medal game</h3>
        <GameSlot label="Bronze medal game" teams={bronzeMatch?.teams ?? (firstLoser && secondLoser ? [firstLoser, secondLoser] : undefined)} winner={bronzeMatch?.winner ?? bronzeWinner} players={bronzeMatch?.players ?? players} />
      </section>
    </>
  )
}

function CookingDetails({ nights }: { nights: NonNullable<OlympicEvent["nights"]> }) {
  const countries = [...new Set(nights.flatMap((night) => Object.keys(night.points ?? night.chosenDishes ?? {})))]
  const totals = countries.map((country) => {
    const scores = nights
      .map((night) => night.points?.[country])
      .filter((score): score is number => score != null)
    return {
      country,
      total: scores.length > 0
        ? scores.reduce((sum, score) => sum + score, 0)
        : null,
    }
  }).sort((a, b) => {
    if (a.total == null) return b.total == null ? 0 : 1
    if (b.total == null) return -1
    return b.total - a.total
  })

  let previousTotal: number | null = null
  let previousRank = 0
  const rankedTotals = totals.map((entry, index) => {
    const rank = entry.total == null
      ? null
      : entry.total === previousTotal
        ? previousRank
        : index + 1
    if (entry.total != null) {
      previousTotal = entry.total
      previousRank = rank ?? previousRank
    }
    return { ...entry, rank }
  })

  return (
    <div className="mt-4 grid gap-5">
      {nights.map((night) => {
        const nightCountries = Object.keys(night.points ?? night.chosenDishes ?? {})
        return (
        <section key={night.id} className="overflow-hidden rounded-xl border" aria-label={night.label}>
          <div className="border-b bg-muted/30 px-3 py-2.5">
            <h3 className="text-sm font-semibold">{night.label}</h3>
          </div>
          <div>
            <table className="w-full text-sm">
              <caption className="sr-only">{night.label} cooking dishes and scores</caption>
              <thead className="text-[11px] text-muted-foreground">
                <tr>
                  <th scope="col" className="px-3 py-2 text-left font-medium">Country</th>
                  <th scope="col" className="px-3 py-2 text-left font-medium">Chosen dish</th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">Score</th>
                </tr>
              </thead>
              <tbody>
                {nightCountries.map((country) => {
                  const score = night.points?.[country]
                  return (
                    <tr key={country} className="border-t">
                      <th scope="row" className="px-3 py-1.5"><MatchTeam country={country} align="left" compact /></th>
                      <td className="px-3 py-1.5 text-muted-foreground">{night.chosenDishes?.[country] ?? "Undecided"}</td>
                      <td className="px-3 py-1.5 text-right font-semibold tabular-nums">{score == null ? <span aria-label="Not recorded">—</span> : `${score}%`}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {night.judges?.length ? (
            <details className="group border-t bg-muted/10" aria-label={`${night.label} judging panel`}>
              <summary className="flex min-h-9 cursor-pointer list-none items-center gap-2 px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-muted/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                <span>Judging panel</span>
                <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] tabular-nums">{night.judges.length}</span>
                <ChevronDown aria-hidden="true" className="ml-auto size-3.5 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="grid gap-0.5 border-t p-1.5 sm:grid-cols-2">
                {night.judges.map((judgeId) => {
                  const profile = BAPE_PROFILES.find((person) => person.bapeID === judgeId)
                  if (!profile) return null
                  return (
                    <li key={judgeId}>
                      <EntityTrigger type="person" id={String(judgeId)} className="flex min-h-9 w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-xs font-medium transition hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        {getBapeProfileAvatar(profile) === DEFAULT_BAPE_PROFILE_AVATAR ? (
                          <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-violet-500/10 text-[9px] font-semibold text-violet-700 dark:text-violet-300">
                            {profile.firstName[0]}{profile.lastName[0]}
                          </span>
                        ) : (
                          <DirectImage src={getBapeProfileThumbnail(profile)} alt="" width={24} height={24} className="portrait-shadow size-6 shrink-0 rounded-full object-cover" />
                        )}
                        <span className="break-words">{profile.firstName} {profile.lastName}</span>
                      </EntityTrigger>
                    </li>
                  )
                })}
              </ul>
            </details>
          ) : null}
        </section>
        )
      })}
      <section className="grid gap-3" aria-label="Total cooking score ranking">
        <h3 className="text-sm font-semibold">Overall standings</h3>
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <caption className="sr-only">Cooking standings based on scores recorded so far</caption>
            <thead className="text-[11px] text-muted-foreground">
              <tr>
                <th scope="col" className="w-16 px-3 py-2 text-center font-medium">Rank</th>
                <th scope="col" className="px-3 py-2 text-left font-medium">Country</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">Total score</th>
              </tr>
            </thead>
            <tbody>
              {rankedTotals.map(({ country, total, rank }) => (
                <tr key={country} className="border-t">
                  <td className="px-3 py-1.5 text-center font-semibold tabular-nums">{rank ?? <span aria-label="Unranked">—</span>}</td>
                  <th scope="row" className="px-3 py-1.5"><MatchTeam country={country} align="left" compact /></th>
                  <td className="px-3 py-1.5 text-right font-semibold tabular-nums">{total == null ? <span aria-label="Not recorded">—</span> : `${total}%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function BowlingScores({ scores }: { scores: NonNullable<OlympicEvent["bowlingScores"]> }) {
  const teams = Object.entries(scores)
    .map(([country, members]) => ({
      country,
      members,
      total: Object.values(members).reduce((sum, score) => sum + score, 0),
    }))
    .sort((a, b) => b.total - a.total)

  return (
    <section className="mt-6 grid gap-3" aria-label="Bowling standings">
      <h3 className="text-sm font-semibold">Bowling scores</h3>
      {teams.map(({ country, members, total }, index) => (
        <section key={country} className="overflow-hidden rounded-xl border" aria-label={country}>
          <div className="flex items-center gap-3 bg-muted/40 px-4 py-3">
            <span className="text-sm font-semibold tabular-nums text-muted-foreground" aria-label={`Place ${index + 1}`}>{index + 1}</span>
            <MatchTeam country={country} align="left" />
            <span className="font-semibold tabular-nums"><span className="sr-only">Team total </span>{total}</span>
          </div>
          <table className="w-full text-sm">
            <caption className="sr-only">{country} bowling scores by player</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Player</th>
                <th scope="col">Score</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(members).map(([name, score]) => (
                <tr key={name} className="border-t">
                  <th scope="row" className="px-4 py-2 text-left font-medium">{name}</th>
                  <td className="px-4 py-2 text-right font-semibold tabular-nums">{score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </section>
  )
}

function DrinkingDetails({ rosters, event }: {
  rosters: DrinkingTeamRoster[]
  event: OlympicEvent
}) {
  const teams = getDrinkingStandings(rosters, event.drinkingContributions, event.drinkingTeamScores)

  return (
    <section className="mt-6 grid gap-4" aria-label="Drinking team standings">
      <div>
        <h3 className="text-sm font-semibold">Team scores</h3>
        {event.drinkingScoresUpdatedAt && (
          <p className="text-xs text-muted-foreground">Updated {event.drinkingScoresUpdatedAt}</p>
        )}
      </div>
      {teams.map(({ team, score, members }) => (
        <section key={team} className="overflow-hidden rounded-xl border" aria-label={`${team} drinking contributions`}>
          <div className="flex items-center gap-3 bg-muted/40 px-4 py-3">
            <MatchTeam country={team} align="left" />
            <div className="shrink-0 text-right">
              <p className="text-xs text-muted-foreground">Total team score</p>
              <p className="text-base font-semibold tabular-nums">{(score ?? 0).toFixed(1)}</p>
            </div>
          </div>
          <table className="w-full text-sm">
            <caption className="sr-only">{team} members ranked by drinking contribution</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Member</th>
                <th scope="col">Contribution</th>
              </tr>
            </thead>
            <tbody>
              {members.map(({ name, score: contribution }) => {
                const profile = BAPE_PROFILES.find((person) => `${person.firstName} ${person.lastName}` === name)
                return (
                  <tr key={name} className="border-t">
                    <th scope="row" className="px-4 py-2 text-left font-semibold">
                      {profile ? (
                        <EntityTrigger type="person" id={String(profile.bapeID)} className="flex min-h-10 w-full items-center gap-2 text-sm font-semibold">
                          <DirectImage src={getBapeProfileThumbnail(profile)} alt="" width={32} height={32} className="portrait-shadow hidden size-8 shrink-0 rounded-full object-cover sm:block" />
                          <span className="break-words">{name}</span>
                        </EntityTrigger>
                      ) : name}
                    </th>
                    <td className="px-4 py-2 text-right font-semibold tabular-nums">{contribution ?? <span className="sr-only">Not recorded</span>}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      ))}
    </section>
  )
}

function TriviaDetails({ event }: { event: OlympicEvent }) {
  const teams = Object.entries(event.masterminds ?? {})

  return (
    <div className="mt-6 grid gap-6">
      <p className="text-sm text-muted-foreground">Organised by Andrew Turnbull.</p>
      <section className="grid gap-3" aria-label="Mastermind topics">
        <h3 className="text-sm font-semibold">Mastermind topics</h3>
        <ul className="grid gap-2">
          {teams.map(([country, mastermind]) => (
            <li key={country} className="flex items-center gap-3 rounded-xl border bg-muted/20 px-4 py-2">
              <MatchTeam country={country} align="left" />
              <span className="shrink-0 text-sm text-muted-foreground">{mastermind ?? "Undecided"}</span>
            </li>
          ))}
        </ul>
      </section>
      {(event.status !== "completed" || Object.values(event.points ?? {}).some((points) => points != null)) && (
        <section className="grid gap-3" aria-label="Trivia points">
          <h3 className="text-sm font-semibold">Points</h3>
          <ul className="grid gap-2">
            {teams.map(([country]) => (
              <li key={country} className="flex items-center gap-3 rounded-xl border bg-muted/20 px-4 py-2">
                <MatchTeam country={country} align="left" />
                <span
                  aria-label={`${country} points: ${event.points?.[country] ?? "not recorded"}`}
                  className="flex min-h-10 w-14 shrink-0 items-center justify-center rounded-md border bg-background text-sm font-semibold tabular-nums"
                >
                  {event.points?.[country] ?? <span aria-hidden="true">—</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function SprintRunners({ runners }: { runners: string[] }) {
  return (
    <div className="mt-6 grid gap-6">
      <section className="grid gap-3" aria-label="Current confirmed runners">
        <h3 className="text-sm font-semibold">Current confirmed runners</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {runners.map((name) => {
            const profile = BAPE_PROFILES.find((person) => `${person.firstName} ${person.lastName}` === name)
            return (
              <li key={name} className="rounded-xl border bg-muted/20 px-4 py-2">
                {profile ? (
                  <EntityTrigger type="person" id={String(profile.bapeID)} className="flex min-h-10 w-full items-center gap-3 text-sm font-semibold">
                    <DirectImage
                      src={getBapeProfileThumbnail(profile)}
                      alt=""
                      width={40}
                      height={40}
                      className="portrait-shadow size-10 shrink-0 rounded-full object-cover"
                    />
                    <span>{name}</span>
                  </EntityTrigger>
                ) : <span className="flex min-h-10 items-center text-sm font-semibold">{name}</span>}
              </li>
            )
          })}
        </ul>
      </section>
      <EventPodium />
    </div>
  )
}

function EventPodium({ event }: { event?: OlympicEvent }) {
  return (
      <section className="grid gap-3" aria-label="Podium">
        <h3 className="text-sm font-semibold">Podium</h3>
        <div className="grid grid-cols-3 items-end gap-2">
          {[
            { medal: "silver" as const, label: "Silver", emoji: "🥈", height: "h-24", tone: "bg-slate-400/10 border-slate-400/30" },
            { medal: "gold" as const, label: "Gold", emoji: "🥇", height: "h-32", tone: "bg-yellow-400/10 border-yellow-400/30" },
            { medal: "bronze" as const, label: "Bronze", emoji: "🥉", height: "h-20", tone: "bg-orange-400/10 border-orange-400/30" },
          ].map(({ medal, label, emoji, height, tone }) => (
            <div key={label} className="grid gap-3 text-center">
              <span className="text-xs text-muted-foreground">{event?.[medal]?.join(", ") || (medal === "gold" ? event?.winner : undefined) || (event ? "—" : "To be confirmed")}</span>
              <div className={`flex flex-col items-center justify-center gap-2 rounded-t-xl border ${height} ${tone}`}>
                <span aria-hidden="true" className="text-2xl">{emoji}</span>
                <span className="text-sm font-semibold">{label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
  )
}

function ScoreMedals({ order, results, scoreLabel }: {
  order: string[]
  results?: Record<string, number | null>
  scoreLabel: string
}) {
  const scores = order.map((country) => ({
    country,
    score: results?.[country],
  }))
  const complete = scores.length >= 3 && scores.every(({ score }) =>
    typeof score === "number" && Number.isInteger(score) && score >= 0,
  )
  const ranked = [...scores].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
  const tied = complete && ranked.some((score, index) =>
    index > 0 && score.score === ranked[index - 1].score,
  )

  return (
    <section className="mt-2 grid gap-3" aria-label="Medal standings">
      <h3 className="text-sm font-semibold">Medals</h3>
      <p className="text-xs text-muted-foreground">
        {tied
          ? `${scoreLabel} are tied. Medal places await a tiebreak result.`
          : `Most ${scoreLabel.toLowerCase()} wins gold, followed by silver and bronze. Medals are confirmed once all ${scoreLabel.toLowerCase()} are recorded.`}
      </p>
      {["🥇 Gold", "🥈 Silver", "🥉 Bronze"].map((medal, index) => (
        <div key={medal} className="flex min-h-12 items-center gap-3 rounded-xl border px-4 py-2">
          <span className="shrink-0 text-sm font-medium">{medal}</span>
          {complete && !tied ? (
            <MatchTeam country={ranked[index].country} />
          ) : (
            <span className="ml-auto text-xs text-muted-foreground">To be confirmed</span>
          )}
        </div>
      ))}
    </section>
  )
}

function GameSlot({ label, teams, players, winner }: {
  label: string
  teams?: [string, string]
  players?: Record<string, [string, string?]>
  winner?: string | null
}) {
  return (
    <div className="grid min-h-20 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-xl border border-dashed bg-muted/20 px-4 py-3" role="group" aria-label={label}>
      {!teams ? <span className="sr-only">{label}: teams to be confirmed</span> : null}
      <MatchLineup country={teams?.[0]} players={players} />
      <span aria-hidden={teams ? undefined : true} className="text-xs font-medium text-muted-foreground">vs</span>
      <MatchLineup country={teams?.[1]} players={players} />
      {winner && <p className="col-span-full text-center text-xs font-medium">{winner} won</p>}
    </div>
  )
}

function MatchLineup({ country, players }: {
  country?: string
  players?: Record<string, [string, string?]>
}) {
  const members = country ? players?.[country] : undefined
  if (!members) return <MatchTeam country={country} />

  return (
    <div className="min-w-0">
      <MatchTeam country={country} />
      <ul className="mt-1 grid gap-1 text-center text-xs leading-5 text-muted-foreground">
        {members.filter(Boolean).map((name) => (
          <li key={name} className="break-words">{name}</li>
        ))}
      </ul>
    </div>
  )
}

function MatchTeam({ country, align = "center", compact = false }: { country?: string; align?: "left" | "center"; compact?: boolean }) {
  const team = country ? getOlympicCountry(country) : undefined

  return country ? (
    <EntityTrigger
      type="country"
      id={team?.name ?? country}
      className={`flex ${compact ? "min-h-8" : "min-h-10"} min-w-0 w-full items-center gap-2 py-1 text-sm font-semibold ${align === "left" ? "justify-start text-left" : "justify-center text-center"}`}
    >
      {team?.flag ? <span aria-hidden="true" className="shrink-0 text-lg">{team.flag}</span> : null}
      <span className="min-w-0 break-words">{team?.name ?? country}</span>
    </EntityTrigger>
  ) : (
    <span aria-hidden="true" className="min-h-8 min-w-0 flex-1 rounded-md border bg-background" />
  )
}
