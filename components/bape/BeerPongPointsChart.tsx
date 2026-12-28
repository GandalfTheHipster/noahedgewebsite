import DirectImage from "@/components/ui/DirectImage"

import { TeamPointsChart } from "@/components/bape/TeamPointsChart"
import { getCompletedBeerPongRounds, type BeerPongFixture } from "@/lib/data/beerpong/BeerPongFixture"
import { BEERPONG_2025_26_STANDINGS } from "@/lib/data/beerpong/beerpong"

const POINTS_PER_WIN = 3

export function BeerPongPointsChart({ fixtures }: { fixtures: BeerPongFixture[] }) {
  const games = getCompletedBeerPongRounds(fixtures).flatMap(({ matches }) => matches)
  const series = BEERPONG_2025_26_STANDINGS.map(({ code, name, shortName, logo, color }, index, teams) => {
    let points = 0
    const totals = games.map(({ teamA, teamB, scoreA, scoreB }) => {
      const won = (teamA === code && scoreA > scoreB) || (teamB === code && scoreB > scoreA)
      if (won) points += POINTS_PER_WIN
      return points
    })

    return {
      team: name,
      color,
      dashed: index > 0 && teams[index - 1].pts === points,
      totals: [0, ...totals],
      legend: (
        <>
          <DirectImage src={logo} alt="" width={20} height={20} className="size-5 object-contain" />
          <span>{shortName}</span>
        </>
      ),
    }
  })

  return (
    <TeamPointsChart
      dense
      label="Cumulative team points by game"
      finalCaption="Final points"
      checkpoints={games.map(({ round, game }, index) => {
        const name = `Round ${round}, game ${game}`
        return {
          id: `${round}-${game}`,
          name,
          tick: game === 1 || game % 5 === 0 || games[index + 1]?.round !== round
            ? `R${round} G${game}`
            : undefined,
          caption: name,
        }
      })}
      series={series}
    />
  )
}
