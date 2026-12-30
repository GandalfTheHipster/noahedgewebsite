"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"

import { cupRows, mergePublicGameScore, shuffleRows, type CupLayout, type PublicGameScore } from "@/lib/data/beerpong/live-scoring"

const ScoreboardContext = createContext<{
  scores: Record<string, PublicGameScore>
  publish: (game: string | number, score: PublicGameScore) => void
}>({ scores: {}, publish: () => {} })

export function useScoreboardScores() {
  return useContext(ScoreboardContext)
}

export function useScoreboard(game: string | number) {
  const { scores, publish } = useScoreboardScores()
  return { publicScore: scores[game], publish }
}

type ScoreboardProps = { children: ReactNode } & (
  | { round: string; previewScores?: never }
  | { round?: never; previewScores: Record<number, PublicGameScore> }
)

export function Scoreboard({ round, previewScores, children }: ScoreboardProps) {
  const [scores, setScores] = useState<Record<string, PublicGameScore>>(previewScores ?? {})

  const publish = useCallback((game: string | number, score: PublicGameScore) => {
    setScores((current) => {
      const next = mergePublicGameScore(current[game], score)
      return next === current[game] ? current : { ...current, [game]: next }
    })
  }, [])

  useEffect(() => {
    if (!round) return
    const controller = new AbortController()
    let timer: number
    let delay = 10_000

    async function refresh() {
      try {
        if (document.visibilityState !== "visible") return
        const response = await fetch(`/api/beerpong/scoreboard?round=${round}`, { signal: controller.signal })
        if (!response.ok) throw new Error("Scoreboard unavailable")
        const updates: Record<string, PublicGameScore> = await response.json()
        setScores((current) => {
          const next = { ...current }
          for (const [game, score] of Object.entries(updates)) {
            next[game] = mergePublicGameScore(current[game], score)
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

function MiniCupRack({ layout, count }: { layout: CupLayout | null | undefined; count: number }) {
  if (!layout && count < 6) {
    return (
      <span
        role="img"
        aria-label={`${count} cups remaining, exact rack layout unavailable`}
        title="Exact rack layout unavailable"
        className="grid h-4 w-5 shrink-0 grid-cols-3 place-content-center justify-items-center gap-0.5 rounded-sm border border-dashed border-muted-foreground/70 px-0.5 text-muted-foreground"
      >
        {Array.from({ length: count }, (_, index) => (
          <span key={index} aria-hidden="true" className="size-[3px] rounded-full bg-current" />
        ))}
      </span>
    )
  }

  const rows = layout?.formation ? shuffleRows[layout.formation] : cupRows

  return (
    <span aria-hidden="true" className="flex w-5 shrink-0 flex-col items-center justify-center gap-0.5 text-muted-foreground">
      {rows.map((row) => (
        <span key={row[0]} className="flex gap-0.5">
          {row.map((position) => (
            <span key={position} className={`size-1 rounded-full border border-current ${(!layout || layout.positions.includes(position)) ? "bg-current" : "opacity-20"}`} />
          ))}
        </span>
      ))}
    </span>
  )
}

export function PublicScore({ game, children, inDialog = false }: { game: string | number; children: ReactNode; inDialog?: boolean }) {
  const { publicScore } = useScoreboard(game)
  if (!publicScore || publicScore.status === "upcoming") return children
  const live = publicScore.status === "live"

  return (
    <span className="flex min-h-14 flex-col items-center justify-center gap-1">
      <span className={`flex items-center gap-1 font-bold tabular-nums ${inDialog ? "text-2xl sm:text-3xl" : "text-lg"}`}>
        {live && <MiniCupRack layout={publicScore.layouts?.[0]} count={publicScore.cups[0]} />}
        <span>{publicScore.cups.join("–")}</span>
        {live && <MiniCupRack layout={publicScore.layouts?.[1]} count={publicScore.cups[1]} />}
      </span>
      <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${live ? "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300" : "bg-muted text-muted-foreground"}`}>
        {live && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
        {publicScore.status}
      </span>
    </span>
  )
}
