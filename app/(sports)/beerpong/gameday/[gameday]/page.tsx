import { ChevronDown, Clock3 } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BeerPongScheduleBanner } from "@/components/bape/BeerPongScheduleBanner"
import { BeerPongScheduleNav } from "@/components/bape/BeerPongScheduleNav"
import { TeamLink } from "@/components/entity/TeamLink"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { formatGamedayTime, gamedayHours, gamedays2027 } from "@/lib/data/beerpong/gameday-2027"

import { FixtureList } from "./fixture-list"

type GamedayPageProps = { params: Promise<{ gameday: string }> }

export function generateStaticParams() {
  return gamedays2027.map(({ slug }) => ({ gameday: slug }))
}

function getGameday(slug: string) {
  return gamedays2027.find((day) => day.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: GamedayPageProps): Promise<Metadata> {
  const { label } = getGameday((await params).gameday)
  return {
    title: `${label} · 2027 | Bape Beer Pong League`,
    description: `${label} fixtures, scores and game stats for the 2027 Bape Beer Pong League.`,
  }
}

const teams = new Map(BEERPONG_TEAMS.map((team) => [team.code, team]))

function FixtureTeam({ code }: { code: string }) {
  const team = teams.get(code)
  if (!team) return <span className="text-center text-sm font-semibold">{code}</span>

  return (
    <TeamLink code={code} className="flex min-w-0 flex-col items-center gap-2.5 text-center">
      <Image src={team.logo} alt="" width={56} height={56} className="size-14 object-contain" />
      <span className="text-balance text-sm font-semibold leading-tight">{team.name}</span>
    </TeamLink>
  )
}

function formatShotPercentage(stats: { shotsMade: number; shotsAttempted: number } | undefined) {
  if (!stats?.shotsAttempted) return "—"
  return `${Math.round((stats.shotsMade / stats.shotsAttempted) * 100)}%`
}

export default async function BeerPongGamedayPage({ params }: GamedayPageProps) {
  const gameday = getGameday((await params).gameday)
  const fixtureTeamCodes = new Set(gameday.fixtures.flatMap(({ teamA, teamB }) => [teamA, teamB]))
  const teamFilters = [...fixtureTeamCodes]
    .map((code) => {
      const team = teams.get(code)
      return { code, name: team?.name ?? code, logo: team?.logo, color: team?.color }
    })
    .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <BapePageShell>
      <div className="space-y-6 sm:space-y-8">
        <BeerPongPageHeader titleAs="p" />

        <BeerPongScheduleBanner title={gameday.label} date={gameday.date}>
          <span className="flex items-center gap-2">
            <Clock3 aria-hidden="true" className="size-4 shrink-0" />
            <span><time dateTime={gamedayHours.start}>{formatGamedayTime(gamedayHours.start)}</time>{"–"}<time dateTime={gamedayHours.end}>{formatGamedayTime(gamedayHours.end)}</time></span>
          </span>
        </BeerPongScheduleBanner>

        <BeerPongScheduleNav currentHref={gameday.href} />

        <section aria-labelledby="gameday-fixtures" className="space-y-4">
          <h2 id="gameday-fixtures" className="text-2xl font-bold tracking-tight">Fixtures</h2>
          <FixtureList
            teams={teamFilters}
            fixtures={gameday.fixtures.map(({ game, teamA, teamB, time, table, scoreA, scoreB, status, statsA, statsB }) => {
              const nameA = teams.get(teamA)?.name ?? teamA
              const nameB = teams.get(teamB)?.name ?? teamB
              const final = status === "completed" && scoreA !== null && scoreB !== null
              const statRows = [
                ...(final ? [["Score", scoreA, scoreB]] : []),
                ["Cups sunk", statsA?.cupsSunk, statsB?.cupsSunk],
                ["Shots made", statsA?.shotsMade, statsB?.shotsMade],
                ["Shots attempted", statsA?.shotsAttempted, statsB?.shotsAttempted],
                ["Shooting percentage", formatShotPercentage(statsA), formatShotPercentage(statsB)],
              ]

              return {
                game,
                teamA,
                teamB,
                card: (
                  <article aria-label={`Game ${game}`} className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex items-center justify-between gap-3 border-b bg-muted/30 px-4 py-2.5 text-xs">
                      <span className="font-semibold">Game {game}{final ? " · Final" : ""}</span>
                      <span className="font-medium text-muted-foreground">
                        <time dateTime={time}>{formatGamedayTime(time)}</time> · Table {table}
                      </span>
                    </div>
                    <div className="grid min-h-32 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 px-3 py-4 sm:px-4">
                      <FixtureTeam code={teamA} />
                      <div className="flex h-14 items-center justify-center gap-1.5">
                        {final && <span className="sr-only">{nameA} {scoreA}, {nameB} {scoreB}</span>}
                        <span aria-hidden="true" className="min-w-6 text-center text-lg font-bold tabular-nums">
                          {final ? scoreA : null}
                        </span>
                        <span aria-hidden={final} className="text-xs font-medium text-muted-foreground">{final ? "–" : "vs"}</span>
                        <span aria-hidden="true" className="min-w-6 text-center text-lg font-bold tabular-nums">
                          {final ? scoreB : null}
                        </span>
                      </div>
                      <FixtureTeam code={teamB} />
                    </div>
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 border-t px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-muted/50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring group-open:bg-muted/40 [&::-webkit-details-marker]:hidden">
                        <span>Game stats</span>
                        <ChevronDown aria-hidden="true" className="size-4 text-muted-foreground motion-safe:transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="space-y-2 border-t bg-muted/20 px-4 pb-3 pt-4">
                        {status === "upcoming" && (
                          <p className="text-sm text-muted-foreground">Scores and stats will be available after the game.</p>
                        )}
                        <table className="w-full table-fixed text-xs">
                          <caption className="sr-only">Game {game} stats</caption>
                          <thead>
                            <tr className="border-b">
                              <th scope="col" className="w-2/5 py-2 pr-2 text-left font-semibold">Stat</th>
                              <th scope="col" className="px-1 py-2 text-center font-semibold">
                                <span className="sr-only">{nameA}</span><span aria-hidden="true">{teamA}</span>
                              </th>
                              <th scope="col" className="px-1 py-2 text-center font-semibold">
                                <span className="sr-only">{nameB}</span><span aria-hidden="true">{teamB}</span>
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {statRows.map(([label, valueA, valueB]) => (
                              <tr key={label}>
                                <th scope="row" className="py-2 pr-2 text-left font-medium">{label}</th>
                                <td className="px-1 py-2 text-center tabular-nums">{valueA ?? "—"}</td>
                                <td className="px-1 py-2 text-center tabular-nums">{valueB ?? "—"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </details>
                  </article>
                ),
              }
            })}
          />
        </section>
      </div>
    </BapePageShell>
  )
}
