"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

import { BeerPongLeagueTable } from "@/components/bape/BeerPongLeagueTable"
import { BEERPONG_2027_STANDINGS } from "@/lib/data/beerpong/standings-2027"

const StandingsContext = createContext(BEERPONG_2027_STANDINGS)

export function useSeasonStandings() {
  return useContext(StandingsContext)
}

export function SeasonStandingsProvider({ children }: { children: ReactNode }) {
  const [standings, setStandings] = useState(BEERPONG_2027_STANDINGS)

  useEffect(() => {
    const controller = new AbortController()

    async function refresh() {
      try {
        const response = await fetch("/api/beerpong/standings", { signal: controller.signal })
        if (response.ok) setStandings(await response.json())
      } catch {
        // Keep the last standings while scoring is unreachable.
      }
    }

    void refresh()
    return () => controller.abort()
  }, [])

  return <StandingsContext.Provider value={standings}>{children}</StandingsContext.Provider>
}

export function SeasonStandingsTable() {
  return <BeerPongLeagueTable standings={useSeasonStandings()} />
}

export function SeasonTeamRecord({ code }: { code: string }) {
  const record = useSeasonStandings().find((team) => team.code === code)
  return record && <span className="text-xs tabular-nums text-muted-foreground">{record.w} W · {record.l} L</span>
}
