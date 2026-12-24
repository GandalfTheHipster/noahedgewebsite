"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"

import type { PublicGameScore } from "@/lib/data/beerpong/live-scoring"

const ScoreboardContext = createContext<{
  scores: Record<number, PublicGameScore>
  publish: (game: number, score: PublicGameScore) => void
}>({ scores: {}, publish: () => {} })

export function useScoreboard(game: number) {
  const { scores, publish } = useContext(ScoreboardContext)
  return { publicScore: scores[game], publish }
}

export function Scoreboard({ round, children }: { round: string; children: ReactNode }) {
  const [scores, setScores] = useState<Record<number, PublicGameScore>>({})

  const publish = useCallback((game: number, score: PublicGameScore) => {
    setScores((current) => score.revision >= (current[game]?.revision ?? 0) ? { ...current, [game]: score } : current)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let timer: number
    let delay = 10_000

    async function refresh() {
      try {
        if (document.visibilityState !== "visible") return
        const response = await fetch(`/api/beerpong/scoreboard?round=${round}`, { signal: controller.signal })
        if (!response.ok) throw new Error("Scoreboard unavailable")
        const updates: Record<number, PublicGameScore> = await response.json()
        setScores((current) => {
          const next = { ...current }
          for (const [game, score] of Object.entries(updates)) {
            if (score.revision >= (current[Number(game)]?.revision ?? 0)) next[Number(game)] = score
          }
          return next
        })
        delay = 10_000
      } catch {
        delay = Math.min(delay * 2, 60_000)
      } finally {
        if (!controller.signal.aborted) timer = window.setTimeout(refresh, delay)
      }
    }

    void refresh()
    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [round])

  return <ScoreboardContext.Provider value={{ scores, publish }}>{children}</ScoreboardContext.Provider>
}

export function PublicScore({ game, children }: { game: number; children: ReactNode }) {
  const { publicScore } = useScoreboard(game)
  if (!publicScore || publicScore.status === "upcoming") return children

  return (
    <span className="flex flex-col items-center justify-center gap-1">
      <span className="text-lg font-bold tabular-nums">{publicScore.cups.join("–")}</span>
      <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${publicScore.status === "live" ? "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300" : "bg-muted text-muted-foreground"}`}>
        {publicScore.status === "live" && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
        {publicScore.status}
      </span>
    </span>
  )
}
