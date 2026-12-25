import { BEERPONG_2025_26_STANDINGS } from "./beerpong"
import type { BeerPongFixture } from "./BeerPongFixture"
import { publicGameScore, type PublicGameScore } from "./live-scoring"
import { scoringScoreboard } from "./supabase-live-storage"

const seeds = BEERPONG_2025_26_STANDINGS.map(({ code }) => code)

export async function readScoreboard(round: number, fixtures: readonly BeerPongFixture[]) {
  const recordedGames = await scoringScoreboard(round)
  const games = new Map(recordedGames.map((game) => [game.fixture, game]))
  const scores: Record<number, PublicGameScore> = {}
  for (const fixture of fixtures) {
    if (fixture.status === "completed") continue
    const recorded = games.get(`${fixture.round}-${fixture.game}`)
    if (!recorded) continue
    const seedA = seeds.indexOf(fixture.teamA)
    const seedB = seeds.indexOf(fixture.teamB)
    const starter = (seedA === -1 ? Infinity : seedA) < (seedB === -1 ? Infinity : seedB) ? 0 : 1
    scores[fixture.game] = publicGameScore(recorded, starter)
  }
  return scores
}
