import { ScoringStorageError } from "@/lib/data/beerpong/supabase-live-storage"
import { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { readScoreboard } from "@/lib/data/beerpong/read-scoreboard"
import { playoffRound } from "@/lib/data/beerpong/playoffs-2027"
import { readPlayoffScores } from "@/lib/data/beerpong/read-playoff-scores"

export async function GET(request: Request) {
  const round = new URL(request.url).searchParams.get("round")
  const day = gamedays2027.find(({ slug }) => slug === `2027-${round}`)
  const playoffs = round === String(playoffRound)
  if (!day && !playoffs) return Response.json({ error: "Gameday not found." }, { status: 404 })

  try {
    const scores = day ? await readScoreboard(Number(round), day.fixtures) : await readPlayoffScores()
    return Response.json(scores, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=8, stale-while-revalidate=4" },
    })
  } catch (error) {
    const reason = error instanceof ScoringStorageError ? error.reason : "connection"
    return Response.json({ error: "Scoreboard unavailable.", reason }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    })
  }
}
