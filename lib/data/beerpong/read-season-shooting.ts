import { get2027LivePlayoffBracket, getPlayoffFixture } from "./playoffs-2027"
import { readPlayoffScores } from "./read-playoff-scores"
import { readSeasonGames } from "./read-season-fixtures"
import { summarizeShooting, type ShootingGame } from "./shooting-stats"
import { get2027Standings } from "./standings-2027"

export async function readSeasonShooting() {
  const [regularGames, playoffScores] = await Promise.all([readSeasonGames(), readPlayoffScores()])
  const games: ShootingGame[] = []

  for (const { fixture, score } of regularGames) {
    const { teamA, teamB, status, scoreA, scoreB } = fixture
    if (status !== "completed" && !score?.shotLog?.length) continue
    const winner = status === "completed" && scoreA !== null && scoreB !== null && scoreA !== scoreB
      ? scoreA > scoreB ? 0 : 1
      : undefined
    games.push({ teams: [teamA, teamB], shots: score?.shotLog ?? [], winner })
  }

  const fixtures = regularGames.map(({ fixture }) => fixture)
  if (fixtures.every(({ status }) => status === "completed")) {
    for (const match of get2027LivePlayoffBracket(get2027Standings(fixtures), playoffScores)) {
      const fixture = getPlayoffFixture(match)
      if (!fixture) continue
      const { key, teamA, teamB } = fixture
      const score = playoffScores[key]
      if (!score?.shotLog?.length) continue
      const winner = match.winner === teamA ? 0 : match.winner === teamB ? 1 : undefined
      games.push({ teams: [teamA, teamB], shots: score.shotLog, winner })
    }
  }

  return { gameCount: games.length, ...summarizeShooting(games) }
}
