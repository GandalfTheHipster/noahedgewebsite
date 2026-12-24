import { BEERPONG_2025_26_STANDINGS } from "@/lib/data/beerpong/beerpong"
import { driveScoreboard } from "@/lib/data/beerpong/drive-live-storage"
import { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { getLiveState, type PublicGameScore } from "@/lib/data/beerpong/live-scoring"

const seeds = BEERPONG_2025_26_STANDINGS.map(({ code }) => code)

export async function GET(request: Request) {
  const round = new URL(request.url).searchParams.get("round")
  const day = gamedays2027.find(({ slug }) => slug === `2027-${round}`)
  if (!day) return Response.json({ error: "Gameday not found." }, { status: 404 })

  try {
    const result = await driveScoreboard(Number(round))
    if (result.status !== 200) throw new Error("Drive unavailable")
    const games = new Map(result.games.map((game) => [game.fixture, game]))
    const scores: Record<number, PublicGameScore> = {}
    for (const fixture of day.fixtures) {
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
    return Response.json(scores, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=8, stale-while-revalidate=4" },
    })
  } catch {
    return Response.json({ error: "Scoreboard unavailable." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    })
  }
}
