"use client"

import { BeerPongLeagueTable } from "@/components/bape/BeerPongLeagueTable"
import { BeerPongPlayoffBracket } from "@/components/bape/BeerPongPlayoffBracket"
import { get2027PlayoffBracket, playoffs2027 } from "@/lib/data/beerpong/playoffs-2027"
import { useSeasonStandings } from "../season-standings"

export function PlayoffStandings() {
  const standings = useSeasonStandings()
  const isPreview = standings.every(({ mp }) => mp === 0)
  const seeds = isPreview
    ? standings.map((team, index) => ({ ...team, rank: index + 1 }))
    : standings
  const matches = get2027PlayoffBracket(seeds, isPreview ? {} : undefined)

  return (
    <>
      <section aria-labelledby="playoff-bracket" className="space-y-3">
        <h2 id="playoff-bracket" className="text-2xl font-bold tracking-tight">Playoff bracket</h2>
        <BeerPongPlayoffBracket matches={matches} standings={seeds} scheduleDate={playoffs2027.date} />
      </section>

      <section aria-labelledby="playoff-standings" className="space-y-3">
        <h2 id="playoff-standings" className="text-2xl font-bold tracking-tight">Current standings</h2>
        <BeerPongLeagueTable standings={standings} />
      </section>
    </>
  )
}
