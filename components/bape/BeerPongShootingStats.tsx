import { shuffleLabels, shuffleOptions } from "@/lib/data/beerpong/live-scoring"
import { countShuffles, type ShootingTotals } from "@/lib/data/beerpong/shooting-stats"

export function ShuffleBreakdown({ totals }: { totals: ShootingTotals }) {
  if (countShuffles(totals) === 0) return <span aria-label="No shuffles">—</span>
  return (
    <ul>
      {shuffleOptions.filter((option) => totals.shuffles[option] > 0).map((option) => (
        <li key={option} className="whitespace-nowrap">{shuffleLabels[option]} × {totals.shuffles[option]}</li>
      ))}
    </ul>
  )
}

function CupHitBreakdown({ totals }: { totals: ShootingTotals }) {
  if (totals.made === 0) return <span aria-label="No cups hit">—</span>
  return (
    <ul className="space-y-1">
      {(["opening", ...shuffleOptions] as const).map((formation) => {
        const hits = Array.from({ length: formation === "opening" ? 6 : 3 }, (_, index) => {
          const cup = index + 1
          const count = totals.cupHits.get(`${formation}:${cup}`) ?? 0
          return count ? `#${cup} × ${count}` : null
        }).filter((hit) => hit !== null)
        if (hits.length === 0) return null
        return <li key={formation}>{formation === "opening" ? "Opening rack" : shuffleLabels[formation]} · {hits.join(", ")}</li>
      })}
      {totals.unknownCups > 0 && <li>Unknown position × {totals.unknownCups}</li>}
    </ul>
  )
}

type StatsRow = {
  id: string | number
  name: string
  team?: string
  games?: number
  record?: string
  totals: ShootingTotals
}

export function ShootingStatsTable({ title, rows, season = false, teamRecords = false }: {
  title: string
  rows: StatsRow[]
  season?: boolean
  teamRecords?: boolean
}) {
  if (rows.length === 0) return null
  const cell = "px-2 py-2 text-left align-top"
  const number = "px-2 py-2 text-right align-top tabular-nums whitespace-nowrap"
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <caption className="sr-only">{title}</caption>
        <thead className="border-b">
          <tr>
            <th scope="col" className={cell}>{teamRecords ? "Team" : "Player"}</th>
            {season && <th scope="col" className={number}>Games</th>}
            {teamRecords && <th scope="col" className={number}>W–L</th>}
            <th scope="col" className={number}>Made / Att.</th>
            <th scope="col" className={number}>Misses</th>
            <th scope="col" className={number}>Shot %</th>
            <th scope="col" className={number}>Redemption</th>
            <th scope="col" className={cell}>Shuffles called</th>
            {season && <th scope="col" className={cell}>Cups hit</th>}
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map(({ id, name, team, games, record, totals }) => (
            <tr key={id}>
              <th scope="row" className={`${cell} min-w-28 font-semibold`}>
                {name}
                {team && <span className="block text-xs font-normal text-muted-foreground">{team}</span>}
              </th>
              {season && <td className={number}>{games ?? "—"}</td>}
              {teamRecords && <td className={number}>{record}</td>}
              <td className={number}>{totals.made} / {totals.attempts}</td>
              <td className={number}>{totals.attempts - totals.made}</td>
              <td className={number}>{totals.attempts ? `${Math.round(100 * totals.made / totals.attempts)}%` : "—"}</td>
              <td className={number}>{totals.redemptionAttempts ? `${totals.redemptionMade} / ${totals.redemptionAttempts}` : "—"}</td>
              <td className={cell}><ShuffleBreakdown totals={totals} /></td>
              {season && <td className={`${cell} min-w-36`}><CupHitBreakdown totals={totals} /></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
