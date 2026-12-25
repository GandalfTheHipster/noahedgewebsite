import type { gamedays2027, ShotOutcome } from "@/lib/data/beerpong/gameday-2027"

type Fixture = Pick<(typeof gamedays2027)[number]["fixtures"][number], "game" | "teamA" | "teamB" | "scoreA" | "scoreB" | "statsA" | "statsB">
type Team = { name: string }

function getShotTotals(stats: Fixture["statsA"]) {
  if (!stats?.shotSequence) return stats

  return {
    shotsMade: stats.shotSequence.filter((shot) => shot === "made" || shot === "redemption-made").length,
    shotsAttempted: stats.shotSequence.length,
  }
}

function formatShotPercentage(totals: ReturnType<typeof getShotTotals>) {
  if (!totals?.shotsAttempted) return undefined
  return `${Math.round((totals.shotsMade / totals.shotsAttempted) * 100)}%`
}

const shotMarkers: Record<ShotOutcome, { label: string; className: string }> = {
  made: { label: "Made", className: "rounded-full bg-foreground" },
  missed: { label: "Missed", className: "rounded-full border border-muted-foreground" },
  "redemption-made": { label: "Redemption made", className: "scale-75 rotate-45 rounded-sm bg-foreground" },
  "redemption-missed": { label: "Redemption missed", className: "scale-75 rotate-45 rounded-sm border border-muted-foreground" },
}

export function ShotSequence({ name, shots }: { name: string; shots?: readonly ShotOutcome[] }) {
  if (!shots?.length) return null

  return (
    <span role="list" aria-label={`${name} shots in order`} className="flex max-w-36 flex-wrap justify-center gap-1">
      {shots.map((shot, index) => {
        const marker = shotMarkers[shot]
        const label = `Shot ${index + 1}: ${marker.label}`
        return (
          <span role="listitem" key={index} title={label} className="size-2.5">
            <span className="sr-only">{label}</span>
            <span aria-hidden="true" className={`block size-full ${marker.className}`} />
          </span>
        )
      })}
    </span>
  )
}

export function FixtureStats({ fixture, teams }: { fixture: Fixture; teams: [Team | undefined, Team | undefined] }) {
  const { game, teamA, teamB, scoreA, scoreB, statsA, statsB } = fixture
  const shotsA = getShotTotals(statsA)
  const shotsB = getShotTotals(statsB)
  const rows = [
    ["Cups remaining", scoreA, scoreB],
    ["Cups sunk", statsA?.cupsSunk, statsB?.cupsSunk],
    ["Shots made", shotsA?.shotsMade, shotsB?.shotsMade],
    ["Shots attempted", shotsA?.shotsAttempted, shotsB?.shotsAttempted],
    ["Shooting percentage", formatShotPercentage(shotsA), formatShotPercentage(shotsB)],
  ] as const

  return (
    <table className="w-full table-fixed text-sm">
      <caption className="sr-only">Game {game} stats</caption>
      <thead>
        <tr className="border-b">
          <th scope="col" className="px-1 py-2 text-center font-semibold">
            <span className="sr-only">{teams[0]?.name ?? teamA}</span><span aria-hidden="true">{teamA}</span>
          </th>
          <th scope="col" className="w-1/2 px-2 py-2 text-center font-semibold">Stat</th>
          <th scope="col" className="px-1 py-2 text-center font-semibold">
            <span className="sr-only">{teams[1]?.name ?? teamB}</span><span aria-hidden="true">{teamB}</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y">
        {rows.map(([label, valueA, valueB]) => (
          <tr key={label}>
            <td className="px-1 py-2 text-center tabular-nums">{valueA ?? "—"}</td>
            <th scope="row" className="px-2 py-2 text-center font-medium">{label}</th>
            <td className="px-1 py-2 text-center tabular-nums">{valueB ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
