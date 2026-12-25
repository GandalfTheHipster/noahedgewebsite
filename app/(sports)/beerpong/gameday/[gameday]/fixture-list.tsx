"use client"

import Image from "next/image"
import { useState, type CSSProperties, type ReactNode } from "react"

import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"

type FixtureListProps = {
  teams: { code: string; name: string; logo?: string; color?: string }[]
  fixtures: { game: number; teamA: string; teamB: string; card: ReactNode }[]
}

export function FixtureList({ teams, fixtures }: FixtureListProps) {
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null)
  const visibleFixtures = selectedTeam === null
    ? fixtures
    : fixtures.filter(({ teamA, teamB }) => teamA === selectedTeam || teamB === selectedTeam)

  return (
    <>
      <div role="group" aria-label="Filter fixtures by team" className="flex w-full min-w-0 items-center gap-1 overflow-x-auto overscroll-x-contain pb-1 max-sm:flex-wrap max-sm:justify-center sm:gap-2">
        <button
          type="button"
          aria-controls="gameday-fixture-list"
          aria-pressed={selectedTeam === null}
          onClick={() => setSelectedTeam(null)}
          className="min-h-12 shrink-0 whitespace-nowrap rounded-sm px-2 text-sm font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-pressed:text-foreground aria-pressed:underline"
        >
          All teams
        </button>
        {teams.map(({ code, name, logo, color }) => (
          <button
            key={code}
            type="button"
            title={name}
            aria-label={name}
            aria-controls="gameday-fixture-list"
            aria-pressed={selectedTeam === code}
            onClick={() => setSelectedTeam(code)}
            style={{ "--team-color": color ?? "hsl(var(--muted-foreground))" } as CSSProperties}
            className="relative grid size-12 shrink-0 place-items-center rounded-sm pb-1 text-xs font-bold after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[var(--team-color)] after:opacity-0 hover:after:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-pressed:after:opacity-100"
          >
            {logo && <Image src={logo} alt="" width={36} height={36} className={logo === BEERPONG_LEAGUE_LOGO ? "size-6 object-contain" : "size-9 object-contain"} />}
            {(!logo || logo === BEERPONG_LEAGUE_LOGO) && <span aria-hidden="true">{code}</span>}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {visibleFixtures.length} {visibleFixtures.length === 1 ? "fixture" : "fixtures"} shown
      </p>
      <ol id="gameday-fixture-list" className="grid items-start gap-4 max-sm:mt-4 sm:grid-cols-2">
        {visibleFixtures.map(({ game, card }) => (
          <li key={game}>{card}</li>
        ))}
      </ol>
    </>
  )
}
