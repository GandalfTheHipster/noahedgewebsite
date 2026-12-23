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

const madeDot = "rounded-full bg-foreground"
const missedDot = "rounded-full border border-muted-foreground"
const redemptionShape = "scale-75 rotate-45 rounded-[2px]"
const shotMarkers: Record<ShotOutcome, { label: string; className: string }> = {
  made: { label: "Made", className: madeDot },
  missed: { label: "Missed", className: missedDot },
  "redemption-made": { label: "Redemption made", className: `${redemptionShape} bg-foreground` },
  "redemption-missed": { label: "Redemption missed", className: `${redemptionShape} border-2 border-foreground` },
}

function ShotGrid({ code, name, stats }: { code: string; name?: string; stats: Fixture["statsA"] }) {
  const totals = getShotTotals(stats)

  return (
    <div className="space-y-2 text-center">
      <p className="text-xs font-semibold">
        <span className="sr-only">{name ?? code}</span><span aria-hidden="true">{code}</span>
      </p>
      <p className="text-sm tabular-nums">
        {totals ? `${totals.shotsMade} of ${totals.shotsAttempted} made` : "—"}
      </p>
      {stats?.shotSequence && (
        <ol role="list" aria-label={`${name ?? code} shots in order`} className="mx-auto grid w-full max-w-40 grid-cols-10 gap-x-1 gap-y-2">
          {stats.shotSequence.map((shot, index) => {
            const marker = shotMarkers[shot]
            const label = `Shot ${index + 1}: ${marker.label}`

            return (
              <li key={index} title={label} className="aspect-square">
                <span className="sr-only">{label}</span>
                <span aria-hidden="true" className={`block size-full ${marker.className}`} />
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export function FixtureShots({ fixture, teams }: { fixture: Fixture; teams: [Team | undefined, Team | undefined] }) {
  const { teamA, teamB, statsA, statsB } = fixture
  if (!statsA?.shotSequence?.length && !statsB?.shotSequence?.length) return null

  return (
    <figure className="space-y-3 border-b pb-4">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span className="text-sm font-semibold">Shots in order</span>
        <span className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><span aria-hidden="true" className={`size-2.5 ${madeDot}`} />Made</span>
          <span className="flex items-center gap-1.5"><span aria-hidden="true" className={`size-2.5 ${missedDot}`} />Missed</span>
          <span className="flex items-center gap-1.5"><span aria-hidden="true" className={`size-2.5 ${shotMarkers["redemption-missed"].className}`} />Redemption</span>
        </span>
      </figcaption>
      <div className="grid grid-cols-2 gap-4">
        <ShotGrid code={teamA} name={teams[0]?.name} stats={statsA} />
        <ShotGrid code={teamB} name={teams[1]?.name} stats={statsB} />
      </div>
    </figure>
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
