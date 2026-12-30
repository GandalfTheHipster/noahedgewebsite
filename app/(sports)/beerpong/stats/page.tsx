import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { ShootingStatsTable } from "@/components/bape/BeerPongShootingStats"
import { BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"
import { readSeasonShooting } from "@/lib/data/beerpong/read-season-shooting"
import { shootingPlayerName } from "@/lib/data/beerpong/shooting-player-names"

export const metadata: Metadata = {
  title: "2027 Shooting Stats | Bape Beer Pong League",
  description: "Team and player shooting stats, cup hits and shuffle choices across the 2027 season.",
}

const teamNames = new Map(BEERPONG_2027_TEAMS.map(({ code, name }) => [code, name]))

async function SeasonStats() {
  await connection()
  const stats = await readSeasonShooting().catch(() => null)
  const teamRows = stats ? Array.from(stats.teams, ([code, totals]) => ({
    id: code, name: teamNames.get(code) ?? code, games: totals.games, record: `${totals.wins}–${totals.losses}`, totals,
  })).sort((a, b) => b.totals.wins - a.totals.wins || b.totals.made - a.totals.made || a.name.localeCompare(b.name)) : []
  const playerRows = stats ? Array.from(stats.players, ([id, totals]) => ({
    id, name: shootingPlayerName(id), team: Array.from(totals.teams).join(", "), games: totals.games, totals,
  })).sort((a, b) => b.totals.made - a.totals.made || a.name.localeCompare(b.name)) : []

  if (!stats) return <p role="status">Season stats are temporarily unavailable.</p>
  if (stats.gameCount === 0) return <p>No games have been recorded this season.</p>

  return (
    <>
      <section className="space-y-3 rounded-xl border bg-card p-3 sm:p-5">
        <h2 className="text-xl font-bold">Teams</h2>
        <ShootingStatsTable title="Season shooting by team" rows={teamRows} season teamRecords />
      </section>
      <section className="space-y-3 rounded-xl border bg-card p-3 sm:p-5">
        <h2 className="text-xl font-bold">Players</h2>
        {playerRows.length > 0 ? (
          <ShootingStatsTable title="Season shooting by player" rows={playerRows} season />
        ) : (
          <p className="text-sm text-muted-foreground">No player shooting stats have been recorded.</p>
        )}
        {stats.unattributed.attempts > 0 && (
          <p className="text-sm text-muted-foreground">
            Shots with an unknown shooter count toward team totals ({stats.unattributed.attempts}).
          </p>
        )}
        {stats.unknownShuffleCallers > 0 && (
          <p className="text-sm text-muted-foreground">
            Shuffles with an unknown caller count toward team totals ({stats.unknownShuffleCallers}).
          </p>
        )}
      </section>
    </>
  )
}

export default function BeerPongSeasonStatsPage() {
  return (
    <BapePageShell>
      <div className="space-y-6 sm:space-y-8">
        <BeerPongPageHeader titleAs="p" />
        <header className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">2027 shooting stats</h1>
          <p className="text-sm text-muted-foreground">Regular season and playoffs, including games in progress. Wins and losses count finished games.</p>
        </header>
        <Suspense fallback={<p role="status">Loading season stats…</p>}>
          <SeasonStats />
        </Suspense>
      </div>
    </BapePageShell>
  )
}
