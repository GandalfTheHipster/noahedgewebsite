import type { BeerPongFixture } from "./BeerPongFixture"
import { getGamedayFixtureKey, regularSeasonStarter } from "./gameday-2027"
import { publicGameScore, type PublicGameScore } from "./live-scoring"
import { scoringScoreboard } from "./supabase-live-storage"

export async function readScoreboard(round: number, fixtures: readonly BeerPongFixture[]) {
  const recordedGames = await scoringScoreboard(round)
  const games = new Map(recordedGames.map((game) => [game.fixture, game]))
  const scores: Record<number, PublicGameScore> = {}
  for (const fixture of fixtures) {
    if (fixture.status === "completed") continue
    const recorded = games.get(getGamedayFixtureKey(fixture))
    if (!recorded) continue
    scores[fixture.game] = publicGameScore(recorded, regularSeasonStarter)
  }
  return scores
}
