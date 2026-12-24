import { ScoringStorageError } from "@/lib/data/beerpong/supabase-live-storage"
import { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { readScoreboard } from "@/lib/data/beerpong/read-scoreboard"

export async function GET(request: Request) {
  const round = new URL(request.url).searchParams.get("round")
  const day = gamedays2027.find(({ slug }) => slug === `2027-${round}`)
  if (!day) return Response.json({ error: "Gameday not found." }, { status: 404 })

  try {
    const scores = await readScoreboard(Number(round), day.fixtures)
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
