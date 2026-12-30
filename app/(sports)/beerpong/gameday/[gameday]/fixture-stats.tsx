"use client"

import { Tabs } from "radix-ui"
import { useRef } from "react"

import { beerPongTeamAccent, teamAccent } from "@/components/bape/beer-pong-team-accent"
import { BeerPongCupHeatMap } from "@/components/bape/BeerPongCupHeatMap"
import { BeerPongPlayerPortrait } from "@/components/bape/BeerPongPlayerPortrait"
import { BeerPongShotTimeline } from "@/components/bape/BeerPongShotLog"
import { ShuffleBreakdown } from "@/components/bape/BeerPongShootingStats"
import { BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"
import type { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import type { GameShot, PublicGameScore } from "@/lib/data/beerpong/live-scoring"
import { shootingPlayerName } from "@/lib/data/beerpong/shooting-player-names"
import { createShootingTotals, recordAttempt, summarizeShooting } from "@/lib/data/beerpong/shooting-stats"
import { cn } from "@/lib/utils"
import { useScoreboard } from "./scoreboard"

type Fixture = Pick<(typeof gamedays2027)[number]["fixtures"][number], "game" | "teamA" | "teamB" | "statsA" | "statsB">
type Team = { name: string }
type GameStatus = PublicGameScore["status"]
const rosters = new Map(BEERPONG_2027_TEAMS.map(({ code, players }) => [code, players]))

function getShotTotals(stats: Fixture["statsA"]) {
  if (!stats?.shotSequence) return stats

  return {
    shotsMade: stats.shotSequence.filter((shot) => shot === "made" || shot === "redemption-made").length,
    shotsAttempted: stats.shotSequence.length,
  }
}

function formatShotPercentage(totals: ReturnType<typeof getShotTotals>) {
  if (!totals?.shotsAttempted) return undefined
  return `${Math.round((totals.shotsMade / totals.shotsAttempted) * 100)}%`
}

function FixtureStats({ fixture, teams, shots, status }: {
  fixture: Fixture
  teams: [Team | undefined, Team | undefined]
  shots?: readonly GameShot[]
  status: GameStatus
}) {
  const { game, teamA, teamB, statsA, statsB } = fixture
  const totals = [createShootingTotals(), createShootingTotals()]
  for (const shot of shots ?? []) {
    const team = totals[shot.side]
    recordAttempt(team, shot)
    if (shot.shuffle) team.shuffles[shot.shuffle]++
  }
  const hasAttempts = Boolean(shots?.length)
  const shotTotals = [statsA, statsB].map((stats, side) =>
    hasAttempts
      ? { shotsMade: totals[side].made, shotsAttempted: totals[side].attempts }
      : getShotTotals(stats),
  )
  const [shotsA, shotsB] = status === "upcoming" ? [] : shotTotals
  if (status === "final" && !hasAttempts && !shotsA?.shotsAttempted && !shotsB?.shotsAttempted) {
    return <p className="py-5 text-center text-sm text-muted-foreground">No shooting stats recorded.</p>
  }

  const redemptions = totals.map(({ redemptionMade, redemptionAttempts }) =>
    redemptionAttempts ? `${redemptionMade} / ${redemptionAttempts}` : "—",
  )
  const rows = [
    ["Shooting percentage", formatShotPercentage(shotsA), formatShotPercentage(shotsB)],
    ["Shots made", shotsA?.shotsMade, shotsB?.shotsMade],
    ["Shots attempted", shotsA?.shotsAttempted, shotsB?.shotsAttempted],
    ...(status !== "final" || hasAttempts ? [
      ["Shots missed", shotsA && shotsA.shotsAttempted - shotsA.shotsMade, shotsB && shotsB.shotsAttempted - shotsB.shotsMade],
      ["Redemption", redemptions[0], redemptions[1]],
      ["Shuffles called", <ShuffleBreakdown key={teamA} totals={totals[0]} />, <ShuffleBreakdown key={teamB} totals={totals[1]} />],
    ] as const : []),
  ] as const

  const accents = [beerPongTeamAccent(teamA), beerPongTeamAccent(teamB)]

  return (
    <table className="w-full table-fixed text-sm">
      <caption className="sr-only">Game {game} stats</caption>
      <thead>
        <tr className="border-b">
          <th scope="col" style={accents[0].style} className={cn("rounded-t-lg border-b py-2 text-center font-bold", teamAccent)}>
            <span className="sr-only">{teams[0]?.name ?? teamA}</span><span aria-hidden="true">{teamA}</span>
          </th>
          <th scope="col" className="w-2/5 px-2 py-2 text-center font-semibold">Stat</th>
          <th scope="col" style={accents[1].style} className={cn("rounded-t-lg border-b py-2 text-center font-bold", teamAccent)}>
            <span className="sr-only">{teams[1]?.name ?? teamB}</span><span aria-hidden="true">{teamB}</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y">
        {rows.map(([label, valueA, valueB], index) => (
          <tr key={label} className={index === 0 ? "bg-muted/25 font-semibold" : undefined}>
            <td className="px-1 py-2.5 text-center tabular-nums [overflow-wrap:anywhere] [&_li]:whitespace-normal">{valueA ?? "—"}</td>
            <th scope="row" className="px-2 py-2.5 text-center font-medium text-muted-foreground">{label}</th>
            <td className="px-1 py-2.5 text-center tabular-nums [overflow-wrap:anywhere] [&_li]:whitespace-normal">{valueB ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

type GameShots = {
  shots?: readonly GameShot[]
  teams: [string, string]
  status: GameStatus
}

function GameShotStats({ shots, teams, status }: GameShots) {
  if (status === "final" && !shots?.length) {
    return <p className="py-5 text-center text-sm text-muted-foreground">No player stats recorded.</p>
  }

  return (
    <section aria-label="Player stats" className="grid grid-cols-2 items-start gap-2 sm:gap-3">
      {teams.map((code, side) => {
        const { name, style } = beerPongTeamAccent(code)
        const { players, unattributed } = summarizeShooting([{ teams, shots: shots?.filter((shot) => shot.side === side) ?? [] }])
        const ids = new Set([...(rosters.get(code) ?? []), ...players.keys()])
        const rows = Array.from(ids, (id) => ({
          id, totals: players.get(id), name: shootingPlayerName(id),
        })).sort((a, b) => a.name.localeCompare(b.name))

        return (
          <section key={side} aria-label={name} style={style} className={cn("min-w-0 rounded-lg border border-t-2 text-xs [overflow-wrap:anywhere]", teamAccent)}>
            <h3 className="border-b px-2 py-2 font-bold sm:px-3">{name}</h3>
            <ul role="list" className="divide-y">
              {rows.map(({ id, name: playerName, totals }) => (
                <li key={id} className="space-y-1.5 px-2 py-2 sm:px-3">
                  <div className="flex items-center gap-1.5">
                    <BeerPongPlayerPortrait playerId={id} />
                    <p className="min-w-0 font-semibold">{playerName}</p>
                  </div>
                  <dl className="grid grid-cols-2 gap-x-2 gap-y-1.5 tabular-nums">
                    <div>
                      <dt className="text-muted-foreground">Made / Att.</dt>
                      <dd className="font-medium">{totals ? `${totals.made} / ${totals.attempts}` : "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Shot %</dt>
                      <dd className="font-medium">
                        {(totals && formatShotPercentage({ shotsMade: totals.made, shotsAttempted: totals.attempts })) ?? "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Misses</dt>
                      <dd className="font-medium">{totals ? totals.attempts - totals.made : "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Redemption</dt>
                      <dd className="font-medium">{totals?.redemptionAttempts ? `${totals.redemptionMade} / ${totals.redemptionAttempts}` : "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Shuffles called</dt>
                      <dd className="font-medium [&_li]:whitespace-normal">{totals ? <ShuffleBreakdown totals={totals} /> : "—"}</dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-muted-foreground">Cups hit</dt>
                      <dd className="h-4 font-medium">
                        {totals ? <BeerPongCupHeatMap name={playerName} totals={totals} /> : "—"}
                      </dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
            {rows.length === 0 && <p className="px-2 py-2 text-muted-foreground sm:px-3">No player stats recorded.</p>}
            {unattributed.attempts > 0 && (
              <p className="border-t px-2 py-2 text-muted-foreground sm:px-3">
                {unattributed.attempts} {unattributed.attempts === 1 ? "attempt has" : "attempts have"} no recorded shooter.
              </p>
            )}
          </section>
        )
      })}
    </section>
  )
}

const tabs = [
  { value: "teams", label: "Team stats" },
  { value: "shots", label: "Game log" },
  { value: "players", label: "Player stats" },
]

export function FixtureDetails({ fixture, teams, shots, status }: {
  fixture: Fixture
  teams: [Team | undefined, Team | undefined]
  shots?: readonly GameShot[]
  status: GameStatus
}) {
  const details = useRef<HTMLDivElement>(null)
  const tabList = useRef<HTMLDivElement>(null)
  const teamCodes: [string, string] = [fixture.teamA, fixture.teamB]
  const panelClass = "px-4 pb-5 pt-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-6"

  return (
    <Tabs.Root
      ref={details}
      defaultValue="teams"
      onValueChange={() => {
        if (details.current && tabList.current && details.current.getBoundingClientRect().top < tabList.current.getBoundingClientRect().top) {
          details.current.scrollIntoView({ block: "start" })
        }
      }}
    >
      <Tabs.List ref={tabList} aria-label="Game details" className="sticky top-0 z-10 grid grid-cols-3 border-y bg-card px-3 sm:px-5">
        {tabs.map(({ value, label }) => (
          <Tabs.Trigger
            key={value}
            value={value}
            className="min-h-11 border-b-2 border-transparent px-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-[state=active]:border-foreground data-[state=active]:text-foreground sm:text-sm"
          >
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <Tabs.Content value="teams" className={panelClass}>
        <FixtureStats fixture={fixture} teams={teams} shots={shots} status={status} />
      </Tabs.Content>
      <Tabs.Content value="shots" className={panelClass}>
        <BeerPongShotTimeline shots={shots ?? (status === "upcoming" ? [] : undefined)} teams={teamCodes} />
      </Tabs.Content>
      <Tabs.Content value="players" className={panelClass}>
        <GameShotStats shots={shots} teams={teamCodes} status={status} />
      </Tabs.Content>
    </Tabs.Root>
  )
}

export function ReadOnlyFixtureStats({ fixture, teams }: {
  fixture: Fixture & Pick<(typeof gamedays2027)[number]["fixtures"][number], "status">
  teams: [Team | undefined, Team | undefined]
}) {
  const { publicScore } = useScoreboard(fixture.game)
  return (
    <FixtureDetails
      fixture={{
        ...fixture,
        statsA: publicScore?.stats?.[0] ?? fixture.statsA,
        statsB: publicScore?.stats?.[1] ?? fixture.statsB,
      }}
      teams={teams}
      shots={publicScore?.shotLog}
      status={publicScore?.status ?? (fixture.status === "completed" ? "final" : "upcoming")}
    />
  )
}
