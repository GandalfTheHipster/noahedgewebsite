"use client"

import { Check, Crosshair, X } from "lucide-react"
import Image from "next/image"
import { useEffect, useState, type FormEvent, type ReactNode } from "react"

import { getLiveState, type Shot } from "@/lib/data/beerpong/live-scoring"

import { FixtureShots, FixtureStats } from "./fixture-stats"
import { useScoreboard } from "./scoreboard"

type Team = { code: string; name: string; logo?: string }
type Score = { shots: Shot[]; revision: number }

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
  const state = getLiveState(score.shots, starter)
  const { publicScore, publish } = useScoreboard(game)
  const shootingTeam = teams[state.turn]
  const canShoot = verified && team === shootingTeam.code && !state.finished && !pending && !resetOpen && !syncPaused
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
    if (!expanded || !token || state.finished) return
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
  }, [expanded, fixture, game, publish, starter, state.finished, team, token])

  async function submit(shot?: Shot) {
    setPending(true)
    setError("")
    try {
      const response = await fetch("/api/beerpong/live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(shot
          ? { action: "shot", fixture, team, token, shot, revision: score.revision }
          : { action: "unlock", fixture, team, passcode }),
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
      if (!shot) {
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
    void submit()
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
      {showLive ? (
        <>
          {matchup}
          <div className="space-y-3 border-t bg-muted/20 px-4 py-4 sm:px-6">
            <FixtureShots fixture={liveFixture} teams={teams} />
            <FixtureStats fixture={liveFixture} teams={teams} />
          </div>
        </>
      ) : children}
      <section aria-label="Game controls" className="space-y-4 border-t p-4 sm:p-6">
        {verified && !state.finished && (
          <div className="flex justify-end">
            <button
              type="button"
              className="min-h-11 rounded-sm text-sm font-medium text-muted-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50"
              disabled={pending}
              onClick={() => { setToken(null); setTeam(""); setPasscode(""); setError("") }}
            >
              Switch team
            </button>
          </div>
        )}
        {verified && state.winner !== null && (
          <p role="status" className="text-sm font-semibold">Final · {teams[state.winner].name} wins</p>
        )}
        {expanded && !verified && (
          <form onSubmit={unlock} className="grid gap-3">
            <fieldset disabled={pending} className="min-w-0">
              <legend className="mb-2 text-sm font-semibold">Which team are you scoring for?</legend>
              <div className="grid grid-cols-2 gap-2.5">
                {teams.map(({ code, name, logo }) => (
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
                    <span className="flex h-full min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border bg-background p-2.5 text-center transition-colors hover:bg-muted peer-checked:border-primary peer-checked:bg-primary/5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring peer-disabled:cursor-default peer-disabled:opacity-50">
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
            <p role="status" className="text-sm text-muted-foreground">
              {syncPaused
                ? "Waiting for the live score to reconnect"
                : team === shootingTeam.code
                  ? (state.redemption ? "Record your redemption shot" : "Record your shot")
                  : `Waiting for ${shootingTeam.name}`}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button type="button" className={`${button} min-h-16 px-2`} disabled={!canShoot} onClick={() => void submit(state.redemption ? "redemption-missed" : "missed")}>
                <X aria-hidden="true" className="mx-auto mb-1 size-5" />
                {state.redemption && team === shootingTeam.code ? "Redemption miss" : "Miss"}
              </button>
              <button type="button" className={`${button} ${primary} min-h-16 px-2`} disabled={!canShoot} onClick={() => void submit(state.redemption ? "redemption-made" : "made")}>
                <Check aria-hidden="true" className="mx-auto mb-1 size-5" />
                {state.redemption && team === shootingTeam.code ? "Redemption make" : "Make"}
              </button>
            </div>
          </>
        )}
        {(!expanded || !resetOpen) && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!expanded && (
              <button type="button" className={`${button} ${primary}`} onClick={() => setExpanded(true)}>
                <Crosshair aria-hidden="true" className="mr-2 inline size-4" />Track stats
              </button>
            )}
            {!resetOpen && (
              <button type="button" className="min-h-11 text-sm underline" disabled={pending} onClick={() => setResetRevision(Math.max(score.revision, publicScore?.revision ?? 0))}>
                Admin reset game
              </button>
            )}
          </div>
        )}
        {resetOpen && (
          <form onSubmit={reset} className="grid gap-2 border-t pt-3">
            <label className="grid gap-1 text-sm font-medium">
              Admin passcode
              <input type="password" required maxLength={128} value={adminPasscode} onChange={(event) => setAdminPasscode(event.target.value)} className={field} />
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
