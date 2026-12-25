import { publicGameScore } from "./live-scoring"
import { playoffRound, playoffStarter } from "./playoffs-2027"
import { scoringScoreboard } from "./supabase-live-storage"

export async function readPlayoffScores() {
  const games = await scoringScoreboard(playoffRound)
  return Object.fromEntries(games.map((game) => [game.fixture, publicGameScore(game, playoffStarter)]))
}
