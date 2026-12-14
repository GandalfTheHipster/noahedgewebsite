import { TeamPointsChart } from "@/components/bape/TeamPointsChart"
import type { OlympicPageData } from "@/lib/data/olympics/olympics-template"
import { expandDivisionResults } from "@/lib/data/olympics/division-results"

const eventOrder = [
  "trivia", "wii-tennis", "mario-kart", "pickleball", "sprint", "cricket",
  "cooking", "wii-bowling", "beer-pong", "two-square", "basketball", "futsal", "drinking",
]
const teamStyle: Record<string, { flag: string; color: string }> = {
  Scotland: { flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", color: "#2563eb" },
  Mongolia: { flag: "🇲🇳", color: "#dc2626" },
  Estonia: { flag: "🇪🇪", color: "#0ea5e9" },
  "South Africa": { flag: "🇿🇦", color: "#16a34a" },
}
const medalPoints = { gold: 3, silver: 2, bronze: 1 } as const

export function OlympicsPointsChart({ data, teams }: {
  data: OlympicPageData
  teams: { team: string; members: string[] }[]
}) {
  const events = eventOrder.flatMap((id) =>
    data.events.filter((event) => event.id === id && event.status === "completed"),
  )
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
    const { flag, color } = teamStyle[team]
    return {
      team,
      color,
      legend: <span role="img" aria-label={team}>{flag}</span>,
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
