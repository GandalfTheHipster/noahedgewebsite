"use client"

import { Check, ChevronDown, Crosshair, Maximize, Minimize, Undo2, X } from "lucide-react"
import DirectImage from "@/components/ui/DirectImage"
import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"

import { BAPE_PROFILES, DEFAULT_BAPE_PROFILE_AVATAR, getBapeProfileThumbnail } from "@/lib/data/BapeProfiles"
import { BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"
import { cupRows, getLiveState, lastShotTeam, publicGameScore, shuffleOptions, shuffleRows, shuffledCupPositions, type CupShuffle, type LiveScore, type Shot } from "@/lib/data/beerpong/live-scoring"

import { useScoringLayout } from "@/components/bape/BeerPongFixtureDialog"
import { FixtureStats, ShotSequence } from "./fixture-stats"
import { useScoreboard } from "./scoreboard"

type Team = { code: string; name: string; logo?: string; color?: string }
type ScoringAction =
  | { action: "unlock" | "undo" }
  | { action: "shot"; shot: Shot; cup?: number }
  | { action: "shooter"; shooter: number }

const profiles = new Map(BAPE_PROFILES.map((profile) => [profile.bapeID, profile]))
const rosters = new Map(BEERPONG_2027_TEAMS.map(({ code, players }) => [
  code,
  players.map((id) => {
    const profile = profiles.get(id)
    return {
      id,
      name: profile ? `${profile.firstName} ${profile.lastName}`.trim() : `Player ${id}`,
      portrait: profile ? getBapeProfileThumbnail(profile) : DEFAULT_BAPE_PROFILE_AVATAR,
    }
  }),
]))

const shuffleLabels: Record<CupShuffle, string> = {
  forward: "Forward triangle",
  backward: "Backward triangle",
  "traffic-lights": "Traffic lights",
}

const button = "min-h-12 rounded-xl border px-4 py-2 font-semibold transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
const primary = "border-transparent bg-primary text-primary-foreground hover:bg-primary/90"
const field = "min-h-12 w-full rounded-xl border bg-background px-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"

const AdminScoreContext = createContext<(() => void) | null>(null)

export function MatchupShots({ game, side, name, shots }: { game: number; side: 0 | 1; name: string; shots?: readonly Shot[] }) {
  const { fullScreen } = useScoringLayout()
  const { publicScore } = useScoreboard(game)
  if (fullScreen) return null

  return <ShotSequence name={name} shots={publicScore?.stats?.[side].shotSequence ?? shots} />
}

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

export function LiveTracker({ fixture, game, scoreKey = game, teams, starter, matchup }: {
  fixture: string
  game: number
  scoreKey?: string | number
  teams: [Team, Team]
  starter: 0 | 1
  matchup: ReactNode
}) {
  const { fullScreen, setFullScreen } = useScoringLayout()
  const [expanded, setExpanded] = useState(false)
  const [team, setTeam] = useState("")
  const [passcode, setPasscode] = useState("")
  const [token, setToken] = useState<string | null>(null)
  const verified = token !== null
  const [pending, setPending] = useState(false)
  const [score, setScore] = useState<LiveScore>({ shots: [], revision: 0 })
  const [error, setError] = useState("")
  const [resetRevision, setResetRevision] = useState<number | null>(null)
  const resetOpen = resetRevision !== null
  const [adminPasscode, setAdminPasscode] = useState("")
  const [notice, setNotice] = useState("")
  const [syncPaused, setSyncPaused] = useState(false)
  const [cupSelectionRevision, setCupSelectionRevision] = useState<number | null>(null)
  const [shuffleChoice, setShuffleChoice] = useState<{ revision: number; formation: CupShuffle } | null>(null)
  const rackRef = useRef<HTMLDivElement>(null)
  const state = getLiveState(score.shots, starter, score.cupPositions, score.shuffles)
  const { publicScore, publish } = useScoreboard(scoreKey)
  const shootingTeam = teams[state.turn]
  const catchingUp = (publicScore?.revision ?? 0) > score.revision
  const canShoot = verified && team === shootingTeam.code && !state.finished && !pending && !resetOpen && !syncPaused && !catchingUp
  const opponentIndex = team === teams[0].code ? 1 : 0
  const opponentCups = state.cups[opponentIndex]
  const shuffleAvailable = state.shuffleAvailable[opponentIndex]
  const selectedShuffle = shuffleAvailable && shuffleChoice?.revision === score.revision ? shuffleChoice.formation : null
  const formation = selectedShuffle ?? state.formations[opponentIndex]
  const opponentRack = selectedShuffle ? new Set(shuffledCupPositions(selectedShuffle, opponentCups)) : state.racks[opponentIndex]
  const rows = formation
    ? shuffleRows[formation].filter((row) => row.some((position) => opponentRack.has(position)))
    : cupRows
  const rackColumns = Math.max(1, ...rows.map((row) => row.length))
  const cupWidth = `min(100cqh, calc((100cqw + 0.5rem) / ${rackColumns} - 0.5rem))`
  const hasUnknownPositions = opponentRack.size > opponentCups
  const choosingCup = cupSelectionRevision === score.revision
    && !catchingUp
    && team === shootingTeam.code && !state.finished && !resetOpen
  const canChooseShuffle = shuffleAvailable && canShoot && !choosingCup
  const lastTeam = lastShotTeam(score.shots, starter)
  const canUndo = lastTeam !== null && team === teams[lastTeam].code
  const shotButtonSize = fullScreen ? "min-h-[clamp(4.5rem,10dvh,6.5rem)] text-lg" : "min-h-14 text-sm"
  const statsScore = publicScore && publicScore.revision >= score.revision
    ? publicScore
    : publicGameScore(score, starter)
  const currentTurn = statsScore.turn
  const currentTeam = currentTurn === undefined ? undefined : teams[currentTurn]
  const roster = currentTeam ? rosters.get(currentTeam.code) ?? [] : []
  const selectedShooter = currentTurn === undefined ? null : statsScore.shooters?.[currentTurn]
  const currentShooter = roster.find(({ id }) => id === selectedShooter) ?? roster[0]
  const showShooter = currentShooter && (verified || statsScore.status === "live" || selectedShooter != null)
  const liveFixture = {
    game,
    teamA: teams[0].code,
    teamB: teams[1].code,
    scoreA: statsScore.cups[0],
    scoreB: statsScore.cups[1],
    statsA: statsScore.stats?.[0],
    statsB: statsScore.stats?.[1],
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
          setFullScreen(false)
          setError("Unlock scoring for this team again.")
          return
        }
        if (!response.ok) {
          failures++
          setSyncPaused(true)
          return
        }
        const data: LiveScore = await response.json()
        setScore((current) => data.revision >= current.revision ? data : current)
        publish(scoreKey, publicGameScore(data, starter))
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
  }, [expanded, fixture, publish, scoreKey, setFullScreen, starter, team, token])

  useEffect(() => {
    if (choosingCup && canShoot) rackRef.current?.querySelector<HTMLButtonElement>("button:enabled")?.focus()
  }, [choosingCup, canShoot])

  async function submit(input: ScoringAction) {
    const { action } = input
    setPending(true)
    setError("")
    setNotice("")
    try {
      const response = await fetch("/api/beerpong/live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action === "unlock"
          ? { action, fixture, team, passcode }
          : { ...input, fixture, team, token, shuffle: action === "shot" ? selectedShuffle ?? undefined : undefined, revision: score.revision }),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error)
        if (response.status === 401) {
          setToken(null)
          setFullScreen(false)
        }
        return
      }
      setScore((current) => data.revision >= current.revision ? data : current)
      setSyncPaused(false)
      publish(scoreKey, publicGameScore(data, starter))
      setCupSelectionRevision(null)
      setShuffleChoice(action === "shooter" && selectedShuffle
        ? { revision: data.revision, formation: selectedShuffle }
        : null)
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
    void submit({ action: "unlock" })
  }

  function openAdmin() {
    if (pending || resetOpen) return
    setError("")
    setNotice("")
    setCupSelectionRevision(null)
    setShuffleChoice(null)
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
      publish(scoreKey, publicGameScore(data, starter))
      setToken(null)
      setFullScreen(false)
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
    <div className={fullScreen ? "mx-auto flex w-full max-w-2xl flex-1 flex-col" : undefined}>
      <AdminScoreContext.Provider value={openAdmin}>
        {matchup}
      </AdminScoreContext.Provider>
      {!fullScreen && (
        <div className="border-t bg-muted/20 px-4 py-3 sm:px-6">
          <FixtureStats fixture={liveFixture} teams={teams} />
        </div>
      )}
      <section aria-label="Game controls" className={`flex flex-col gap-3 border-t px-4 pt-3 sm:px-6 ${fullScreen ? "flex-1" : ""} ${verified ? "" : "pb-4"}`}>
        {(verified || showShooter) && (
          <div className="flex min-h-14 items-center gap-3 rounded-xl bg-muted/40 px-3 py-1.5">
            {showShooter && (
              <DirectImage src={currentShooter.portrait} alt="" width={40} height={40} className="size-10 shrink-0 rounded-full border bg-muted object-cover" />
            )}
            <div className="min-w-0 flex-1">
              <p role="status" className="text-sm font-medium">
                {!verified ? `${currentTeam?.name} shooting`
                  : state.winner !== null ? `Final · ${teams[state.winner].name} wins`
                  : syncPaused ? "Reconnecting live score…"
                  : catchingUp ? "Updating live score…"
                  : pending ? "Saving update…"
                  : choosingCup ? "Tap the cup you made"
                  : team !== shootingTeam.code ? `Waiting for ${shootingTeam.name}`
                  : state.redemption ? "Your redemption shot"
                  : "Your turn"}
              </p>
              {showShooter && (
                verified && team === currentTeam?.code && roster.length > 1 ? (
                  <div className="relative inline-flex max-w-full items-center">
                    <select
                      aria-label="Current shooter"
                      className="min-h-9 max-w-full appearance-none rounded-md border bg-background py-1 pl-2 pr-7 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-70"
                      value={currentShooter.id}
                      disabled={!canShoot || choosingCup}
                      onChange={(event) => void submit({ action: "shooter", shooter: Number(event.target.value) })}
                    >
                      {roster.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                    </select>
                    <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2 size-4 text-muted-foreground" />
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">{currentShooter.name}</p>
                )
              )}
            </div>
            {verified && (
              <button
                type="button"
                className="grid size-11 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                aria-label={fullScreen ? "Exit full screen" : "Full screen scoring"}
                title={fullScreen ? "Exit full screen" : "Full screen scoring"}
                onClick={(event) => {
                  const toggle = event.currentTarget
                  setFullScreen(!fullScreen)
                  window.requestAnimationFrame(() => toggle.scrollIntoView({ block: "nearest" }))
                }}
              >
                {fullScreen ? <Minimize aria-hidden="true" className="size-5" /> : <Maximize aria-hidden="true" className="size-5" />}
              </button>
            )}
          </div>
        )}
        {!verified && !resetOpen && (
          <form onSubmit={unlock} className="grid">
            <div
              inert={!expanded}
              className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="grid gap-3 pb-3">
                  <fieldset aria-label="Scoring team" disabled={pending} className="min-w-0">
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
                            {logo && <DirectImage src={logo} alt="" width={40} height={40} className="size-10 object-contain" />}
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
                  <label className="grid gap-1.5 text-sm font-medium">
                    Team passcode
                    <input type="password" required disabled={!team || pending} inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={passcode} onChange={(event) => setPasscode(event.target.value)} className={`${field} disabled:opacity-50`} />
                  </label>
                </div>
              </div>
            </div>
            <button
              type={expanded ? "submit" : "button"}
              aria-expanded={expanded ? undefined : false}
              className={`${button} ${expanded ? primary : "flex w-full items-center justify-center gap-2 bg-muted/30 text-sm text-foreground"}`}
              disabled={expanded && (pending || !team || passcode.length !== 6)}
              onClick={expanded ? undefined : () => setExpanded(true)}
            >
              {!expanded && <Crosshair aria-hidden="true" className="size-4 text-muted-foreground" />}
              {pending ? "Unlocking…" : "Unlock scoring"}
            </button>
          </form>
        )}
        {verified && !state.finished && (
          <div ref={rackRef} role="group" aria-label={`${teams[opponentIndex].name} cup rack`} className={`py-2 text-center ${fullScreen ? "flex flex-1 flex-col gap-2" : "space-y-2"}`}>
            {hasUnknownPositions && (
              <p className="mt-1 text-xs text-muted-foreground">Some earlier makes have no recorded cup position.</p>
            )}
            <div className={`grid gap-2 ${fullScreen ? "auto-rows-fr flex-1" : ""}`}>
              {rows.map((row) => (
                <div key={row[0]} className={`flex items-center justify-center gap-2 ${fullScreen ? "min-h-12 [container-type:size]" : ""}`}>
                  {row.map((position) => {
                    const available = opponentRack.has(position)
                    return (
                      <button
                        key={position}
                        type="button"
                        aria-label={available ? `Cup ${position}` : `Cup ${position}, sunk`}
                        disabled={!available || !choosingCup || !canShoot}
                        className={`aspect-square shrink-0 ${fullScreen ? "scroll-mb-56" : "size-12 scroll-mb-44"} ${formation && !available ? "invisible" : ""} scroll-mt-24 rounded-full border-2 transition-colors enabled:cursor-pointer enabled:hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${available ? "border-muted-foreground/60 bg-muted/20 enabled:border-primary enabled:bg-primary/10" : "border-dashed border-muted-foreground/30"}`}
                        style={fullScreen ? { width: cupWidth } : undefined}
                        onClick={() => void submit({ action: "shot", shot: state.redemption ? "redemption-made" : "made", cup: position })}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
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
        {verified && (
          <div className="sticky bottom-0 z-10 -mx-4 mt-auto space-y-3 border-t bg-card px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:-mx-6 sm:px-6">
            {!state.finished && (fullScreen || canChooseShuffle) && (
              <div role="group" aria-label="Three-cup shuffle" className="grid grid-cols-3 gap-2">
                {shuffleOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selectedShuffle === option}
                    disabled={!canChooseShuffle}
                    className={`${button} flex flex-col items-center justify-center gap-1.5 px-1 text-xs leading-tight aria-pressed:border-primary aria-pressed:bg-muted aria-pressed:ring-1 aria-pressed:ring-primary`}
                    onClick={() => setShuffleChoice(selectedShuffle === option ? null : { revision: score.revision, formation: option })}
                  >
                    <span aria-hidden="true" className="flex h-6 flex-col items-center justify-center gap-0.5">
                      {shuffleRows[option].map((row) => (
                        <span key={row[0]} className="flex gap-0.5">
                          {row.map((cup) => <span key={cup} className="size-1.5 rounded-full border border-current" />)}
                        </span>
                      ))}
                    </span>
                    {shuffleLabels[option]}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg text-sm font-medium text-muted-foreground enabled:hover:bg-muted enabled:hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50"
              disabled={!canUndo || pending || resetOpen || syncPaused || catchingUp}
              onClick={() => void submit({ action: "undo" })}
            >
              <Undo2 aria-hidden="true" className="size-4" />Undo last shot
            </button>
            {!state.finished && (
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className={`${button} flex items-center justify-center gap-2 px-2 ${shotButtonSize}`} disabled={!canShoot || choosingCup} onClick={() => void submit({ action: "shot", shot: state.redemption ? "redemption-missed" : "missed" })}>
                  <X aria-hidden="true" className="size-5 shrink-0" />
                  {state.redemption && team === shootingTeam.code ? "Redemption miss" : "Miss"}
                </button>
                <button type="button" className={`${button} ${choosingCup ? "" : primary} flex items-center justify-center gap-2 px-2 ${shotButtonSize}`} disabled={!canShoot} onClick={() => setCupSelectionRevision(choosingCup ? null : score.revision)}>
                  {choosingCup
                    ? <X aria-hidden="true" className="size-5 shrink-0" />
                    : <Check aria-hidden="true" className="size-5 shrink-0" />}
                  {choosingCup ? "Cancel" : state.redemption && team === shootingTeam.code ? "Redemption make" : "Make"}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
