"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

type Checkpoint = {
  id: string
  name: string
  tick?: string
  caption: string
}

type TeamSeries = {
  team: string
  color: string
  dashed?: boolean
  legend: ReactNode
  totals: number[]
}

export function TeamPointsChart({
  checkpoints,
  series,
  label,
  finalCaption = "Final scores",
  dense = false,
}: {
  checkpoints: Checkpoint[]
  series: TeamSeries[]
  label: string
  finalCaption?: string
  dense?: boolean
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function resetOutside(event: PointerEvent) {
      if (event.target instanceof Node && !chartRef.current?.contains(event.target)) {
        setSelected(null)
      }
    }

    document.addEventListener("pointerdown", resetOutside)
    return () => document.removeEventListener("pointerdown", resetOutside)
  }, [])

  if (!checkpoints.length) return null

  const max = Math.max(5, Math.ceil(Math.max(...series.flatMap(({ totals }) => totals)) / 5) * 5)
  const width = dense ? 960 : 760
  const rightPadding = dense ? 38 : 20
  const x = (index: number) => 45 + (index * (width - 45 - rightPadding)) / checkpoints.length
  const y = (points: number) => 220 - (points * 195) / max
  const checkpoint = selected === null ? undefined : checkpoints[selected]

  return (
    <section className="min-w-0 space-y-3" aria-label={label}>
      <div
        ref={chartRef}
        className="overflow-x-auto rounded-xl border px-2"
        onPointerLeave={(pointer) => {
          if (pointer.pointerType === "mouse") setSelected(null)
        }}
        onBlur={(focus) => {
          if (!focus.currentTarget.contains(focus.relatedTarget)) setSelected(null)
        }}
      >
        <svg
          viewBox={`0 0 ${width} 254`}
          className={dense ? "mx-auto w-full min-w-[960px] max-w-[1080px]" : "mx-auto w-full min-w-[480px] max-w-[900px]"}
          aria-label={label}
        >
          <text x="45" y="17" className="fill-muted-foreground text-xs">Total points</text>
          {Array.from({ length: max / 5 + 1 }, (_, index) => index * 5).map((points) => (
            <g key={points}>
              <line x1={x(0)} x2={x(checkpoints.length)} y1={y(points)} y2={y(points)} className="stroke-border" />
              <text x="35" y={y(points)} textAnchor="end" dominantBaseline="middle" className="fill-muted-foreground text-xs">{points}</text>
            </g>
          ))}
          {checkpoints.map(({ id, name, tick }, index) => (
            <text key={id} x={x(index + 1)} y="244" textAnchor="middle" className={dense ? "fill-muted-foreground text-sm" : "text-xl"}>
              <title>{name}</title>
              {tick}
            </text>
          ))}
          {selected !== null && (
            <line x1={x(selected + 1)} x2={x(selected + 1)} y1="25" y2="220" className="stroke-muted-foreground" strokeDasharray="4 4" />
          )}
          {series.map(({ team, color, dashed, totals }) => (
            <g key={team}>
              <polyline fill="none" stroke={color} strokeWidth="2.5" strokeDasharray={dashed ? "6 4" : undefined} points={totals.map((points, index) => `${x(index)},${y(points)}`).join(" ")} />
              {totals.map((points, index) => (
                <circle key={index} cx={x(index)} cy={y(points)} r="3" fill={color}>
                  <title>{team} · {checkpoints[index - 1]?.name ?? "Start"} · {points} points</title>
                </circle>
              ))}
            </g>
          ))}
          {checkpoints.map(({ id, name }, index) => {
            const targetWidth = x(1) - x(0)
            return (
              <rect
                key={id}
                x={x(index + 1) - targetWidth / 2}
                y="20"
                width={Math.min(targetWidth, width - x(index + 1) + targetWidth / 2)}
                height="234"
                fill="transparent"
                className="cursor-pointer focus-visible:fill-muted/20"
                role="button"
                tabIndex={0}
                aria-label={`${name}. ${series.map(({ team, totals }) => `${team} ${totals[index + 1]} points`).join(", ")}`}
                onPointerEnter={(pointer) => {
                  if (pointer.pointerType === "mouse") setSelected(index)
                }}
                onClick={() => setSelected(index)}
                onFocus={() => setSelected(index)}
                onKeyDown={(key) => {
                  if (key.key === "Enter" || key.key === " ") {
                    key.preventDefault()
                    setSelected(index)
                  }
                }}
              />
            )
          })}
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-sm font-medium">{checkpoint?.caption ?? finalCaption}</span>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {series.map(({ team, legend, color, totals }) => (
            <li key={team} title={team} className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
              {legend}
              <span className="tabular-nums">{totals[selected === null ? checkpoints.length : selected + 1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
