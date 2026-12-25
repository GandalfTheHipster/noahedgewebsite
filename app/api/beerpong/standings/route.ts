import { readSeasonFixtures } from "@/lib/data/beerpong/read-season-fixtures"
import { get2027Standings } from "@/lib/data/beerpong/standings-2027"

export async function GET() {
  const headers = { "Cache-Control": "no-store" }

  try {
    return Response.json(get2027Standings(await readSeasonFixtures()), { headers })
  } catch {
    return Response.json({ error: "Standings unavailable." }, { status: 503, headers })
  }
}
