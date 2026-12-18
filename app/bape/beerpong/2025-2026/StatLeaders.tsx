"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import type { TeamStats } from "./SeasonStats"

const groups = [
  { title: "Match Leaders", categories: [
    ["wins", "Match wins", "W"],
    ["winRate", "Win percentage", "WIN%"],
    ["closeWins", "One-cup wins", "1C W"],
  ] },
  { title: "Cup Leaders", categories: [
    ["net", "Net cups", "+/−"],
    ["biggest", "Largest winning margin", "CUPS"],
    ["bigWins", "Wins by 3+ cups", "3+ W"],
  ] },
] as const

type Category = typeof groups[number]["categories"][number]

function Leaderboard({ teams, category }: { teams: TeamStats[]; category: Category }) {
  const [expanded, setExpanded] = useState(false)
  const [key, title, abbreviation] = category
  const sorted = [...teams].sort((a, b) => b[key] - a[key] || a.name.localeCompare(b.name))

  return (
    <div className="border-t">
      <div className="flex justify-between border-b px-2 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <h4>{title}</h4>
        <span>{abbreviation}</span>
      </div>
      <ol aria-label={title}>
        {sorted.slice(0, expanded ? sorted.length : 5).map(team => (
          <li key={team.code} className="flex items-center gap-2 border-b px-2 py-2 text-sm tabular-nums even:bg-muted/40">
            <span className="w-4 text-muted-foreground">{sorted.findIndex(row => row[key] === team[key]) + 1}</span>
            <Link href={`/bape/beerpong/teams/${team.code.toLowerCase()}`} className="flex flex-1 items-center gap-3 hover:underline">
              <Image src={team.logo} alt="" width={32} height={32} className="size-8 shrink-0 object-contain" />
              {team.name}
            </Link>
            <span className="font-medium">
              {key === "winRate" ? team[key].toFixed(1) + "%" : key === "net" && team[key] > 0 ? "+" + team[key] : team[key]}
            </span>
          </li>
        ))}
      </ol>
      {teams.length > 5 && (
        <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="w-full py-3 text-sm font-semibold hover:bg-muted">
          {expanded ? "Show top five" : "Complete leaders"}
          <span className="sr-only"> for {title}</span>
        </button>
      )}
    </div>
  )
}

export function StatLeaders({ regular, playoffs }: { regular: TeamStats[]; playoffs: TeamStats[] }) {
  const [phase, setPhase] = useState("Regular Season")
  const teams = phase === "Regular Season" ? regular : playoffs

  return (
    <section className="rounded-2xl border bg-card p-3 sm:p-6">
      <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">BBPL Stat Leaders 2025/26</h2>
      <div className="my-6 grid grid-cols-2 border-b">
        {["Regular Season", "Playoffs"].map(label => (
          <button
            key={label}
            aria-pressed={phase === label}
            onClick={() => setPhase(label)}
            className="border-b-2 border-transparent py-3 text-sm font-semibold text-muted-foreground hover:bg-muted aria-pressed:border-red-600 aria-pressed:text-foreground"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {groups.map(group => (
          <section key={group.title} className="space-y-4">
            <h3 className="text-xl font-semibold">{group.title}</h3>
            {group.categories.map(category => (
              <Leaderboard key={phase + category[0]} teams={teams} category={category} />
            ))}
          </section>
        ))}
      </div>
      <p className="mt-5 text-xs text-muted-foreground">
        {phase === "Regular Season"
          ? "Wins, win percentage and net cups come from the standings. Margin statistics use recorded game scores."
          : "Playoff statistics use recorded game scores."}
      </p>
    </section>
  )
}
