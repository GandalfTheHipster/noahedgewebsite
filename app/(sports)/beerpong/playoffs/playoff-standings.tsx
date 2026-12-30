"use client"

import { BeerPongLeagueTable } from "@/components/bape/BeerPongLeagueTable"
import { BeerPongPlayoffBracket } from "@/components/bape/BeerPongPlayoffBracket"
import { BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"
import { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import type { BeerPongBracketMatch } from "@/lib/data/beerpong/playoffs"
import { get2027LivePlayoffBracket, get2027PlayoffBracket, getPlayoffFixture, playoffs2027, playoffStarter } from "@/lib/data/beerpong/playoffs-2027"
import { GameMatchup, LiveTracker } from "../gameday/[gameday]/live-tracker"
import { PublicScore, useScoreboardScores } from "../gameday/[gameday]/scoreboard"
import { useSeasonStandings } from "../season-standings"

const teams = new Map(BEERPONG_2027_TEAMS.map((team) => [team.code, team]))
const seasonGameCount = gamedays2027.reduce((count, { fixtures }) => count + fixtures.length, 0)

export function PlayoffStandings() {
  const standings = useSeasonStandings()
  const { scores } = useScoreboardScores()
  const isPreview = standings.every(({ mp }) => mp === 0)
  const seasonComplete = standings.reduce((played, { mp }) => played + mp, 0) === seasonGameCount * 2
  const seeds = isPreview
    ? standings.map((team, index) => ({ ...team, rank: index + 1 }))
    : standings
  const matches = seasonComplete ? get2027LivePlayoffBracket(seeds, scores) : get2027PlayoffBracket(seeds)

  function trackMatch(match: BeerPongBracketMatch) {
    if (!seasonComplete) return
    const fixture = getPlayoffFixture(match)
    if (!fixture) return
    const teamA = teams.get(fixture.teamA)
    const teamB = teams.get(fixture.teamB)
    if (!teamA || !teamB) return

    return {
      score: scores[fixture.key],
      details: (
        <LiveTracker
          fixture={fixture.key}
          game={fixture.game}
          scoreKey={fixture.key}
          teams={[teamA, teamB]}
          starter={playoffStarter}
          matchup={
            <GameMatchup
              teams={[teamA, teamB]}
              score={<PublicScore game={fixture.key} inDialog><span className="text-xs text-muted-foreground">vs</span></PublicScore>}
            />
          }
        />
      ),
    }
  }

  return (
    <>
      <section aria-labelledby="playoff-bracket" className="sm:space-y-4">
        <h2 id="playoff-bracket" className="text-2xl font-bold tracking-tight max-sm:sr-only">Playoff bracket</h2>
        <BeerPongPlayoffBracket matches={matches} standings={seeds} scheduleDate={playoffs2027.date} trackMatch={trackMatch} />
      </section>

      <section aria-labelledby="playoff-standings" className="space-y-3">
        <h2 id="playoff-standings" className="text-2xl font-bold tracking-tight max-sm:text-center">Current standings</h2>
        <BeerPongLeagueTable standings={standings} />
      </section>
    </>
  )
}
