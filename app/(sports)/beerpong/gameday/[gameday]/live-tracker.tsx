"use client"

import { Check, Crosshair, Undo2, X } from "lucide-react"
import Image from "next/image"
import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"

import { cupRows, getLiveState, lastShotTeam, type Shot } from "@/lib/data/beerpong/live-scoring"

import { FixtureShots, FixtureStats } from "./fixture-stats"
import { useScoreboard } from "./scoreboard"

type Team = { code: string; name: string; logo?: string; color?: string }
type Score = { shots: Shot[]; revision: number; cupPositions?: (number | null)[] }

function publicResult(score: Score, starter: 0 | 1) {
  const state = getLiveState(score.shots, starter)
  return {
    revision: score.revision,
    cups: [state.cups[0], state.cups[1]],
    status: state.finished ? "final" : score.shots.length ? "live" : "upcoming",
  } satisfies import("@/lib/data/beerpong/live-scoring").PublicGameScore
}
const button = "min-h-12 rounded-xl border px-4 py-2 font-semibold transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
const primary = "border-transparent bg-primary text-primary-foreground hover:bg-primary/90"
const field = "min-h-12 w-full rounded-xl border bg-background px-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"

const AdminScoreContext = createContext<(() => void) | null>(null)

export function AdminScoreTrigger({ children }: { children: ReactNode }) {
  const open = useContext(AdminScoreContext)
  const holdTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(holdTimer.current), [])

  function cancelHold() {
    window.clearTimeout(holdTimer.current)
  }

  if (!open) return children

  const startHold = () => {
    cancelHold()
    holdTimer.current = window.setTimeout(open, 5000)
  }

  return (
    <button
      type="button"
      className="flex min-h-14 min-w-14 cursor-default touch-manipulation select-none items-center justify-center rounded-lg px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return
        startHold()
      }}
      onPointerUp={cancelHold}
      onPointerCancel={cancelHold}
      onPointerLeave={cancelHold}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter") return
        event.preventDefault()
        if (!event.repeat) startHold()
      }}
      onKeyUp={(event) => {
        if (event.key === " " || event.key === "Enter") cancelHold()
      }}
      onBlur={cancelHold}
      onContextMenu={(event) => event.preventDefault()}
    >
      {children}
      <span className="sr-only">Hold for five seconds to open admin scoring controls</span>
    </button>
  )
}

export function LiveTracker({ fixture, game, teams, starter, matchup, children }: {
  fixture: string
  game: number
  teams: [Team, Team]
  starter: 0 | 1
  matchup: ReactNode
  children: ReactNode
}) {
  const [expanded, setExpanded] = useState(false)
  const [team, setTeam] = useState("")
  const [passcode, setPasscode] = useState("")
  const [token, setToken] = useState<string | null>(null)
  const verified = token !== null
  const [pending, setPending] = useState(false)
  const [score, setScore] = useState<Score>({ shots: [], revision: 0 })
  const [error, setError] = useState("")
  const [resetRevision, setResetRevision] = useState<number | null>(null)
  const resetOpen = resetRevision !== null
  const [adminPasscode, setAdminPasscode] = useState("")
  const [notice, setNotice] = useState("")
  const [syncPaused, setSyncPaused] = useState(false)
  const [cupSelectionRevision, setCupSelectionRevision] = useState<number | null>(null)
  const rackRef = useRef<HTMLDivElement>(null)
  const state = getLiveState(score.shots, starter, score.cupPositions)
  const { publicScore, publish } = useScoreboard(game)
  const shootingTeam = teams[state.turn]
  const trackingTeam = teams.find(({ code }) => code === team)
  const canShoot = verified && team === shootingTeam.code && !state.finished && !pending && !resetOpen && !syncPaused
  const opponentIndex = team === teams[0].code ? 1 : 0
  const opponentCups = state.cups[opponentIndex]
  const opponentRack = state.racks[opponentIndex]
  const hasUnknownPositions = opponentRack.size > opponentCups
  const choosingCup = cupSelectionRevision === score.revision
    && (publicScore?.revision ?? 0) <= score.revision
    && team === shootingTeam.code && !state.finished && !resetOpen
  const lastTeam = lastShotTeam(score.shots, starter)
  const canUndo = lastTeam !== null && team === teams[lastTeam].code
  const showLive = verified
  const liveFixture = {
    game,
    teamA: teams[0].code,
    teamB: teams[1].code,
    scoreA: state.cups[0],
    scoreB: state.cups[1],
    statsA: { cupsSunk: state.makes[0], shotSequence: state.sequences[0] },
    statsB: { cupsSunk: state.makes[1], shotSequence: state.sequences[1] },
  }

  useEffect(() => {
    if (!expanded || !token) return
    const controller = new AbortController()
    let timer: number
    let failures = 0

    async function loadScore() {
      try {
        if (document.visibilityState !== "visible") return
        const response = await fetch(`/api/beerpong/live?fixture=${encodeURIComponent(fixture)}`, {
          signal: controller.signal,
          headers: { Authorization: `Bearer ${token}`, "X-Scoring-Team": team },
        })
        if (response.status === 401) {
          setToken(null)
          setError("Unlock scoring for this team again.")
          return
        }
        if (!response.ok) {
          failures++
          setSyncPaused(true)
          return
        }
        const data: Score = await response.json()
        setScore((current) => data.revision >= current.revision ? data : current)
        publish(game, publicResult(data, starter))
        failures = 0
        setSyncPaused(false)
      } catch {
        if (!controller.signal.aborted) {
          failures++
          setSyncPaused(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          timer = window.setTimeout(loadScore, Math.min(2000 * 2 ** failures, 30_000))
        }
      }
    }

    timer = window.setTimeout(loadScore, 2000)
    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [expanded, fixture, game, publish, starter, team, token])

  useEffect(() => {
    if (choosingCup && canShoot) rackRef.current?.querySelector<HTMLButtonElement>("button:enabled")?.focus()
  }, [choosingCup, canShoot])

  async function submit(action: "unlock" | "undo" | "shot", shot?: Shot, cup?: number) {
    setPending(true)
    setError("")
    setNotice("")
    try {
      const response = await fetch("/api/beerpong/live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action === "unlock"
          ? { action, fixture, team, passcode }
          : { action, fixture, team, token, shot, cup, revision: score.revision }),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error)
        if (response.status === 401) setToken(null)
        return
      }
      setScore((current) => data.revision >= current.revision ? data : current)
      setSyncPaused(false)
      publish(game, publicResult(data, starter))
      setCupSelectionRevision(null)
      if (action === "undo") setNotice("Last shot undone.")
      if (action === "unlock") {
        setToken(data.token)
        setPasscode("")
      }
    } catch {
      setError("Could not connect. Check the live score before retrying.")
    } finally {
      setPending(false)
    }
  }

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void submit("unlock")
  }

  function openAdmin() {
    if (pending || resetOpen) return
    setError("")
    setNotice("")
    setCupSelectionRevision(null)
    setResetRevision(Math.max(score.revision, publicScore?.revision ?? 0))
  }

  async function reset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (resetRevision === null) return
    setPending(true)
    setError("")
    setNotice("")
    try {
      const response = await fetch("/api/beerpong/live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset", fixture, passcode: adminPasscode, revision: resetRevision }),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error)
        return
      }
      setScore((current) => data.revision >= current.revision ? data : current)
      publish(game, { revision: data.revision, status: "upcoming", cups: [6, 6] })
      setToken(null)
      setAdminPasscode("")
      setResetRevision(null)
      setNotice("Backup saved. Game reset.")
    } catch {
      setError("Could not confirm the reset. Check the live score before retrying.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div>
      <AdminScoreContext.Provider value={openAdmin}>
        {matchup}
      </AdminScoreContext.Provider>
      {showLive ? (
        <div className="space-y-3 border-t bg-muted/20 px-4 py-4 sm:px-6">
          <FixtureShots fixture={liveFixture} teams={teams} />
          <FixtureStats fixture={liveFixture} teams={teams} />
        </div>
      ) : children}
      <section aria-label="Game controls" className="space-y-4 border-t p-4 sm:p-6">
        {verified && trackingTeam && (
          <div
            className="flex items-center gap-3 rounded-xl border border-s-4 bg-muted px-3 py-2.5"
            style={trackingTeam.color ? {
              borderInlineStartColor: trackingTeam.color,
              backgroundColor: `color-mix(in srgb, ${trackingTeam.color} 16%, hsl(var(--background)))`,
            } : undefined}
          >
            {trackingTeam.logo && (
              <Image src={trackingTeam.logo} alt="" width={44} height={44} className="size-11 shrink-0 object-contain" />
            )}
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground">Tracking stats for</p>
              <p className="font-semibold leading-tight">{trackingTeam.name}</p>
            </div>
          </div>
        )}
        {verified && state.winner !== null && (
          <p role="status" className="text-sm font-semibold">Final · {teams[state.winner].name} wins</p>
        )}
        {expanded && !verified && !resetOpen && (
          <form onSubmit={unlock} className="grid gap-3">
            <fieldset disabled={pending} className="min-w-0">
              <legend className="mb-2 text-sm font-semibold">Which team are you scoring for?</legend>
              <div className="grid grid-cols-2 gap-2.5">
                {teams.map(({ code, name, logo, color }) => (
                  <label key={code} className="relative min-w-0">
                    <input
                      type="radio"
                      name="scoring-team"
                      value={code}
                      checked={team === code}
                      required
                      className="peer sr-only"
                      onChange={() => { setTeam(code); setPasscode(""); setError("") }}
                    />
                    <span
                      className="flex h-full min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border bg-background p-2.5 text-center transition-colors hover:bg-muted peer-checked:border-primary peer-checked:bg-primary/5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring peer-disabled:cursor-default peer-disabled:opacity-50"
                      style={team === code && color ? {
                        borderColor: color,
                        backgroundColor: `color-mix(in srgb, ${color} 16%, hsl(var(--background)))`,
                      } : undefined}
                    >
                      {logo && <Image src={logo} alt="" width={40} height={40} className="size-10 object-contain" />}
                      <span className="text-balance text-xs font-semibold sm:text-sm">{name}</span>
                    </span>
                    {team === code && (
                      <span aria-hidden="true" className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" />
                      </span>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>
            {team && (
              <label className="grid gap-1.5 text-sm font-medium">
                Team passcode
                <input type="password" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={passcode} onChange={(event) => setPasscode(event.target.value)} className={field} />
              </label>
            )}
            <button type="submit" className={`${button} ${primary}`} disabled={pending || !team || passcode.length !== 6}>
              {pending ? "Unlocking…" : "Unlock scoring"}
            </button>
          </form>
        )}
        {verified && !state.finished && (
          <>
            {(syncPaused || team !== shootingTeam.code) && (
              <p role="status" className="text-sm text-muted-foreground">
                {syncPaused ? "Waiting for the live score to reconnect" : `Waiting for ${shootingTeam.name}`}
              </p>
            )}
            <div ref={rackRef} className="space-y-2 text-center">
              {choosingCup && <p role="status" className="mt-1 text-sm text-muted-foreground">Select the cup you sank</p>}
              {hasUnknownPositions && (
                <p className="mt-1 text-xs text-muted-foreground">Some earlier makes have no recorded cup position.</p>
              )}
              <div className="grid gap-1.5">
                {cupRows.map((row) => (
                  <div key={row[0]} className="flex justify-center gap-1.5">
                    {row.map((position) => {
                      const available = opponentRack.has(position)
                      return (
                        <button
                          key={position}
                          type="button"
                          aria-label={available ? `Cup ${position}` : `Cup ${position}, sunk`}
                          disabled={!available || !choosingCup || !canShoot}
                          className={`size-11 rounded-full border-[3px] transition-colors enabled:cursor-pointer enabled:hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${available ? "border-neutral-400 bg-black enabled:border-white" : "border-dashed border-muted-foreground/30"}`}
                          onClick={() => void submit("shot", state.redemption ? "redemption-made" : "made", position)}
                        />
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button type="button" className={`${button} min-h-16 px-2`} disabled={!canShoot || choosingCup} onClick={() => void submit("shot", state.redemption ? "redemption-missed" : "missed")}>
                <X aria-hidden="true" className="mx-auto mb-1 size-5" />
                {state.redemption && team === shootingTeam.code ? "Redemption miss" : "Miss"}
              </button>
              <button type="button" className={`${button} ${primary} min-h-16 px-2`} disabled={!canShoot} onClick={() => setCupSelectionRevision(choosingCup ? null : score.revision)}>
                {choosingCup
                  ? <X aria-hidden="true" className="mx-auto mb-1 size-5" />
                  : <Check aria-hidden="true" className="mx-auto mb-1 size-5" />}
                {choosingCup ? "Cancel" : state.redemption && team === shootingTeam.code ? "Redemption make" : "Make"}
              </button>
            </div>
          </>
        )}
        {verified && canUndo && (
          <button
            type="button"
            className={button}
            disabled={pending || resetOpen || syncPaused}
            onClick={() => void submit("undo")}
          >
            <Undo2 aria-hidden="true" className="mr-2 inline size-4" />Undo last shot
          </button>
        )}
        {!expanded && !resetOpen && (
          <button
            type="button"
            className={`${button} flex w-full items-center justify-center gap-2 bg-muted/30 text-sm text-foreground`}
            onClick={() => setExpanded(true)}
          >
            <Crosshair aria-hidden="true" className="size-4 text-muted-foreground" />
            Track stats
          </button>
        )}
        {resetOpen && (
          <form onSubmit={reset} className="grid gap-2 border-t pt-3">
            <label className="grid gap-1 text-sm font-medium">
              Admin passcode
              <input type="password" autoFocus required maxLength={128} value={adminPasscode} onChange={(event) => setAdminPasscode(event.target.value)} className={field} />
            </label>
            <div className="flex flex-wrap gap-2">
              <button type="submit" className={button} disabled={pending}>Back up and reset game</button>
              <button type="button" className={button} disabled={pending} onClick={() => { setResetRevision(null); setAdminPasscode(""); setError("") }}>Cancel</button>
            </div>
          </form>
        )}
        {notice && <p role="status" className="text-sm">{notice}</p>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      </section>
    </div>
  )
}
