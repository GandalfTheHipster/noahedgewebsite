import { BEERPONG_2025_26_TEAMS } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_COMPLETED_FIXTURES } from "@/lib/data/beerpong/BeerPongFixture"
import { BEERPONG_2025_26_PLAYOFFS } from "@/lib/data/beerpong/playoffs"
import { StatLeaders } from "./StatLeaders"

type Match = { teamA: string; teamB: string; scoreA: number | null; scoreB: number | null }

function summarize(matches: Match[], phase: "regular" | "playoffs") {
  return BEERPONG_2025_26_TEAMS.map(({ code, name, logo, w, mp, netCups }) => {
    const margins = matches.flatMap(({ teamA, teamB, scoreA, scoreB }) => {
      if (scoreA === null || scoreB === null) return []
      if (teamA === code) return [scoreA - scoreB]
      if (teamB === code) return [scoreB - scoreA]
      return []
    })
    const played = phase === "regular" ? mp : margins.length
    const wins = phase === "regular" ? w : margins.filter(margin => margin > 0).length
    return {
      code, name, logo, wins,
      winRate: Math.round(1000 * wins / played) / 10,
      closeWins: margins.filter(margin => margin === 1).length,
      net: phase === "regular" ? netCups : margins.reduce((sum, margin) => sum + margin, 0),
      biggest: Math.max(0, ...margins),
      bigWins: margins.filter(margin => margin >= 3).length,
      played,
    }
  }).filter(team => team.played > 0)
}

export type TeamStats = ReturnType<typeof summarize>[number]

export function SeasonStats() {
  return (
    <StatLeaders
      regular={summarize(BEERPONG_COMPLETED_FIXTURES, "regular")}
      playoffs={summarize(BEERPONG_2025_26_PLAYOFFS, "playoffs")}
    />
  )
}
