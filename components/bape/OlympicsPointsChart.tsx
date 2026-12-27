import { TeamPointsChart } from "@/components/bape/TeamPointsChart"
import { getOlympicCountry } from "@/lib/data/olympics/countries"
import type { OlympicPageData } from "@/lib/data/olympics/olympics-template"
import { expandDivisionResults } from "@/lib/data/olympics/division-results"

const eventOrder = [
  "trivia", "wii-tennis", "mario-kart", "pickleball", "sprint", "cricket",
  "cooking", "wii-bowling", "beer-pong", "two-square", "basketball", "futsal", "drinking",
]
const chartColors: Partial<Record<string, string>> = {
  Estonia: "#0ea5e9",
  "South Korea": "#2563eb",
}
const medalPoints = { gold: 3, silver: 2, bronze: 1 } as const

export function OlympicsPointsChart({ data, teams }: {
  data: OlympicPageData
  teams: { team: string; members: string[] }[]
}) {
  const completedEvents = data.events.filter((event) => event.status === "completed")
  const events = data.date === "2026"
    ? eventOrder.flatMap((id) => completedEvents.filter((event) => event.id === id))
    : completedEvents
  if (!events.length) return null

  const teamByRecipient = new Map(teams.flatMap(({ team, members }) =>
    [team, ...members].map((name) => [name, team] as const),
  ))
  const awards = events.map((event) => expandDivisionResults(event).flatMap((result) =>
    (["gold", "silver", "bronze"] as const).flatMap((medal) =>
      [...new Set(result[medal]?.map((name) => teamByRecipient.get(name)))].map(
        (team) => ({ team, points: medalPoints[medal] }),
      ),
    ),
  ))
  const series = teams.map(({ team }) => {
    let total = 0
    const totals = awards.map((eventAwards) => {
      total += eventAwards.reduce((sum, award) => sum + (award.team === team ? award.points : 0), 0)
      return total
    })
    const country = getOlympicCountry(team)
    return {
      team,
      color: chartColors[team] ?? country?.color ?? "#64748b",
      legend: country ? <span role="img" aria-label={team}>{country.flag}</span> : team,
      totals: [0, ...totals],
    }
  })

  return (
    <TeamPointsChart
      label="Cumulative team points by event"
      checkpoints={events.map(({ id, name, emoji }) => ({
        id,
        name,
        tick: emoji,
        caption: `${emoji} ${name}`,
      }))}
      series={series}
    />
  )
}
