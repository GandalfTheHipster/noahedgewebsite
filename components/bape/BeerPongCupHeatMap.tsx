import { cupRows, shuffleLabels, shuffleOptions, shuffleRows } from "@/lib/data/beerpong/live-scoring"
import type { ShootingTotals } from "@/lib/data/beerpong/shooting-stats"
import { cn } from "@/lib/utils"

const formations = ["opening", ...shuffleOptions] as const

export function BeerPongCupHeatMap({ name, totals }: { name: string; totals: ShootingTotals }) {
  const racks = formations.map((formation) => {
    const layout = formation === "opening" ? cupRows : shuffleRows[formation]
    const rows = layout.map((row) => row.map((cup) => ({
      cup,
      hits: totals.cupHits.get(`${formation}:${cup}`) ?? 0,
    })))
    return {
      formation,
      label: formation === "opening" ? "Opening rack" : shuffleLabels[formation],
      rows,
    }
  })
  const displayedRacks = racks.filter(({ formation, rows }) =>
    formation === "opening" || rows.some((row) => row.some(({ hits }) => hits > 0)),
  )

  return (
    <figure aria-label={`${name} cups made by position`} className="flex h-full items-center gap-1 overflow-x-auto [scrollbar-width:none]">
      {displayedRacks.map(({ formation, label, rows }) => (
        <div key={formation} role="group" aria-label={label} className="flex shrink-0 flex-col items-center gap-px">
          {rows.map((row) => (
            <div key={row[0].cup} className="flex gap-px">
              {row.map(({ cup, hits }) => {
                const description = `Cup ${cup}, ${hits} ${hits === 1 ? "hit" : "hits"}`
                return (
                  <span
                    key={cup}
                    title={`${label} · ${description}`}
                    className={cn("size-1 shrink-0 rounded-full border", hits > 0 ? "border-[color:var(--team-color)] bg-[var(--team-color)]" : "border-muted-foreground/60")}
                  >
                    <span className="sr-only">{description}</span>
                  </span>
                )
              })}
            </div>
          ))}
        </div>
      ))}
      {totals.unknownCups > 0 && (
        <span title={`Hits with an unknown cup position: ${totals.unknownCups}`} className="shrink-0 text-[10px] text-muted-foreground">
          <span aria-hidden="true">?×{totals.unknownCups}</span>
          <span className="sr-only">Hits with an unknown cup position: {totals.unknownCups}</span>
        </span>
      )}
    </figure>
  )
}
