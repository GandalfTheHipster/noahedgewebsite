import { BEERPONG_2025_26_STANDINGS } from "./beerpong"
import type { BeerPongFixture } from "./BeerPongFixture"
import { getLiveState, type PublicGameScore } from "./live-scoring"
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
    const starter = seeds.indexOf(fixture.teamA) < seeds.indexOf(fixture.teamB) ? 0 : 1
    const state = getLiveState(recorded.shots, starter)
    scores[fixture.game] = {
      revision: recorded.revision,
      status: state.finished ? "final" : recorded.shots.length ? "live" : "upcoming",
      cups: [state.cups[0], state.cups[1]],
    }
  }
  return scores
}
