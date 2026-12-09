"use client"

import { useEffect, useRef, useState } from "react"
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
    return { team, ...teamStyle[team], totals: [0, ...totals] }
  })
  const max = Math.max(5, Math.ceil(Math.max(...series.flatMap(({ totals }) => totals)) / 5) * 5)
  const x = (index: number) => 45 + (index * 695) / events.length
  const y = (points: number) => 220 - (points * 195) / max

  const event = selected === null ? undefined : events[selected]

  return (
    <section className="min-w-0 space-y-3" aria-label="Cumulative team points">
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
        <svg viewBox="0 0 760 254" className="mx-auto w-full min-w-[480px] max-w-[900px]" aria-label="Cumulative team points by event">
          <text x="45" y="17" className="fill-muted-foreground text-xs">Total points</text>
          {Array.from({ length: max / 5 + 1 }, (_, index) => index * 5).map((points) => (
            <g key={points}>
              <line x1={x(0)} x2={x(events.length)} y1={y(points)} y2={y(points)} className="stroke-border" />
              <text x="35" y={y(points)} textAnchor="end" dominantBaseline="middle" className="fill-muted-foreground text-xs">{points}</text>
            </g>
          ))}
          {events.map(({ id, name, emoji }, index) => (
            <text key={id} x={x(index + 1)} y="244" textAnchor="middle" className="text-xl">
              <title>{name}</title>
              {emoji}
            </text>
          ))}
          {selected !== null && (
            <line x1={x(selected + 1)} x2={x(selected + 1)} y1="25" y2="220" className="stroke-muted-foreground" strokeDasharray="4 4" />
          )}
          {series.map(({ team, color, totals }) => (
            <g key={team}>
              <polyline fill="none" stroke={color} strokeWidth="2.5" points={totals.map((points, index) => `${x(index)},${y(points)}`).join(" ")} />
              {totals.map((points, index) => (
                <circle key={index} cx={x(index)} cy={y(points)} r="3" fill={color}>
                  <title>{team} · {events[index - 1]?.name ?? "Start"} · {points} points</title>
                </circle>
              ))}
            </g>
          ))}
          {events.map(({ id, name }, index) => {
            const width = x(1) - x(0)
            return (
              <rect
                key={id}
                x={x(index + 1) - width / 2}
                y="20"
                width={Math.min(width, 760 - x(index + 1) + width / 2)}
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
        <span className="text-sm font-medium">{event ? `${event.emoji} ${event.name}` : "Final scores"}</span>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {series.map(({ team, flag, color, totals }) => (
            <li key={team} title={team} className="flex items-center gap-2">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
              <span role="img" aria-label={team}>{flag}</span>
              <span className="tabular-nums">{totals[selected === null ? events.length : selected + 1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
