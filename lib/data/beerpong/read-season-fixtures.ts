import { gamedays2027 } from "./gameday-2027"
import { readScoreboard } from "./read-scoreboard"

export async function readSeasonGames() {
  const rounds = await Promise.all(gamedays2027.map(async ({ fixtures, slug }) => {
    const scores = await readScoreboard(Number(slug.split("-")[1]), fixtures)
    return fixtures.map((fixture) => {
      const score = scores[fixture.game]
      if (fixture.status === "completed" || score?.status !== "final") return { fixture, score }
      const [scoreA, scoreB] = score.cups
      return { fixture: { ...fixture, status: "completed" as const, scoreA, scoreB }, score }
    })
  }))

  return rounds.flat()
}

export async function readSeasonFixtures() {
  return (await readSeasonGames()).map(({ fixture }) => fixture)
}
