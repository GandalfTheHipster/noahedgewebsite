import type { CSSProperties } from "react"

import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"

const leagueTeams = new Map(BEERPONG_TEAMS.map((team) => [team.code, team]))

export const teamAccent = "border-[color:var(--team-color)] [background-color:color-mix(in_srgb,var(--team-color)_14%,hsl(var(--card)))]"

export function beerPongTeamAccent(code: string) {
  const team = leagueTeams.get(code)
  return {
    name: team?.name ?? code,
    style: { "--team-color": team?.color ?? "hsl(var(--muted-foreground))" } as CSSProperties,
  }
}
