import type { BeerPongFixture } from "./BeerPongFixture"
import { BEERPONG_2027_TEAMS, compareLeagueStandings } from "./beerpong"
import { gamedays2027 } from "./gameday-2027"

export function get2027Standings(fixtures: readonly BeerPongFixture[]) {
  const teams = new Map(BEERPONG_2027_TEAMS.map(({ code, logo, name }) => [
    code, { code, logo, name, mp: 0, w: 0, l: 0, netCups: 0, pts: 0 },
  ]))

  for (const { teamA, teamB, scoreA, scoreB, status } of fixtures) {
    if (status !== "completed" || scoreA === null || scoreB === null || scoreA === scoreB) continue

    const a = teams.get(teamA)
    const b = teams.get(teamB)
    if (!a || !b) continue

    const [winner, loser] = scoreA > scoreB ? [a, b] : [b, a]
    const margin = Math.abs(scoreA - scoreB)
    winner.mp++
    winner.w++
    winner.pts += 3
    winner.netCups += margin
    loser.mp++
    loser.l++
    loser.netCups -= margin
  }

  const sorted = [...teams.values()].sort((a, b) => compareLeagueStandings(a, b) || a.name.localeCompare(b.name))
  let rank = 1
  return sorted.map((team, index) => {
    if (index > 0 && compareLeagueStandings(sorted[index - 1], team) !== 0) rank = index + 1
    return { ...team, rank }
  })
}

export const BEERPONG_2027_STANDINGS = get2027Standings(gamedays2027.flatMap(({ fixtures }) => fixtures))
