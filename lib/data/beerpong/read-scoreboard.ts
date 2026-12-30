import type { BeerPongFixture } from "./BeerPongFixture"
import { getGamedayFixtureKey, regularSeasonStarter } from "./gameday-2027"
import { publicGameScore, type PublicGameScore } from "./live-scoring"
import { scoringScoreboard } from "./supabase-live-storage"

export async function readScoreboard(round: number, fixtures: readonly BeerPongFixture[]) {
  const recordedGames = await scoringScoreboard(round)
  const games = new Map(recordedGames.map((game) => [game.fixture, game]))
  const scores: Record<number, PublicGameScore> = {}
  for (const fixture of fixtures) {
    const recorded = games.get(getGamedayFixtureKey(fixture))
    if (!recorded) continue
    const score = publicGameScore(recorded, regularSeasonStarter)
    if (fixture.status === "completed" &&
        (score.status !== "final" || score.cups[0] !== fixture.scoreA || score.cups[1] !== fixture.scoreB)) continue
    scores[fixture.game] = score
  }
  return scores
}
