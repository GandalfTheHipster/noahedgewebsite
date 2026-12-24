import { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { readScoreboard } from "@/lib/data/beerpong/read-scoreboard"
import { get2027Standings } from "@/lib/data/beerpong/standings-2027"

export async function GET() {
  const headers = { "Cache-Control": "no-store" }

  try {
    const rounds = await Promise.all(gamedays2027.map(async ({ fixtures, slug }) => {
      const scores = await readScoreboard(Number(slug.split("-")[1]), fixtures)
      return fixtures.map((fixture) => {
        const score = scores[fixture.game]
        if (fixture.status === "completed" || score?.status !== "final") return fixture
        const [scoreA, scoreB] = score.cups
        return { ...fixture, status: "completed" as const, scoreA, scoreB }
      })
    }))

    return Response.json(get2027Standings(rounds.flat()), { headers })
  } catch {
    return Response.json({ error: "Standings unavailable." }, { status: 503, headers })
  }
}
