"use client"

import { Check, ChevronDown, Maximize, Minimize, Undo2, X } from "lucide-react"
import DirectImage from "@/components/ui/DirectImage"
import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react"
import { createPortal } from "react-dom"

import { BAPE_PROFILES, DEFAULT_BAPE_PROFILE_AVATAR, getBapeProfileThumbnail } from "@/lib/data/BapeProfiles"
import { BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"
import { cupRows, getLiveState, lastShotTeam, publicGameScore, shuffleLabels, shuffleOptions, shuffleRows, shuffledCupPositions, type CupShuffle, type LiveScore, type Shot } from "@/lib/data/beerpong/live-scoring"

import { beerPongTeamAccent, teamAccent } from "@/components/bape/beer-pong-team-accent"
import { useScoringLayout } from "@/components/bape/BeerPongFixtureDialog"
import { TeamLink } from "@/components/entity/TeamLink"
import { cn } from "@/lib/utils"
import { FixtureDetails } from "./fixture-stats"
import { useScoreboard } from "./scoreboard"
import { TeamPasscodeDialog } from "./team-passcode-dialog"
import { getTeamScoringSession, setTeamScoringSession, useTeamScoringSession } from "./team-scoring-session"

type Team = { code: string; name: string }
type RosterPlayer = { id: number; name: string; portrait: string }
type ScoringAction =
  | { action: "undo" }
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

function getShooter(roster: RosterPlayer[], selected: number | null | undefined, attempts: number | undefined) {
  const player = roster.find(({ id }) => id === selected)
  return player ?? (attempts === 0 || roster.length === 1 ? roster[0] : undefined)
}

const button = "min-h-12 rounded-xl border px-4 py-2 font-semibold transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
const primary = "border-transparent bg-primary text-primary-foreground hover:bg-primary/90"
const field = "min-h-12 w-full rounded-xl border bg-background px-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
const AdminScoreContext = createContext<{ open: (trigger: HTMLButtonElement) => void; disabled: boolean } | null>(null)
const ScoringTeamContext = createContext<{
  selectedTeam: string
  disabled: boolean
  selectTeam: (team: string, trigger: HTMLButtonElement) => void
} | null>(null)

function HoldButton({ children, label, duration, onHold, className, style, disabled = false, pressed }: {
  children: ReactNode
  label?: string
  duration: number
  onHold: (trigger: HTMLButtonElement) => void
  className: string
  style?: CSSProperties
  disabled?: boolean
  pressed?: boolean
}) {
  const timer = useRef<number | undefined>(undefined)
  const action = useRef(onHold)
  const cancelHold = useCallback(() => {
    window.clearTimeout(timer.current)
    timer.current = undefined
  }, [])

  useEffect(() => {
    action.current = onHold
  }, [onHold])

  useEffect(() => {
    window.addEventListener("blur", cancelHold)
    return () => {
      cancelHold()
      window.removeEventListener("blur", cancelHold)
    }
  }, [cancelHold, disabled])

  function startHold(trigger: HTMLButtonElement) {
    if (disabled) return
    cancelHold()
    timer.current = window.setTimeout(() => {
      timer.current = undefined
      action.current(trigger)
    }, duration)
  }

  return (
    <button
      type="button"
      className={`touch-manipulation select-none [-webkit-touch-callout:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring ${className}`}
      style={style}
      aria-label={label}
      aria-pressed={pressed}
      aria-disabled={disabled || undefined}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return
        startHold(event.currentTarget)
      }}
      onPointerMove={(event) => {
        if (timer.current === undefined || !event.isPrimary) return
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) cancelHold()
      }}
      onPointerUp={cancelHold}
      onPointerCancel={cancelHold}
      onPointerLeave={cancelHold}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter") return
        event.preventDefault()
        if (!event.repeat) startHold(event.currentTarget)
      }}
      onKeyUp={(event) => {
        if (event.key === " " || event.key === "Enter") cancelHold()
      }}
      onBlur={cancelHold}
      onContextMenu={(event) => event.preventDefault()}
    >
      {children}
    </button>
  )
}

type MatchupTeam = Team & { logo?: string }

function MatchupTeamTile({ team, side }: { team: MatchupTeam; side: number }) {
  const scoring = useContext(ScoringTeamContext)
  const { code, name, logo } = team
  const { style } = beerPongTeamAccent(code)
  const className = cn(
    "row-start-1 flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border-t-2 px-1.5 py-2 text-center",
    side === 0 ? "col-start-1" : "col-start-3",
    teamAccent,
  )
  const nameClass = "text-balance text-xs font-semibold leading-tight sm:text-sm"
  const mark = logo
    ? <DirectImage src={logo} alt="" width={40} height={40} draggable={false} className="pointer-events-none size-10 object-contain" />
    : <span aria-hidden="true" className="grid size-10 place-items-center text-sm font-bold">{code}</span>

  if (!scoring) {
    return (
      <div style={style} className={className}>
        {mark}
        {logo ? <TeamLink code={code} className={nameClass}>{name}</TeamLink> : <span className={nameClass}>{name}</span>}
      </div>
    )
  }

  return (
    <HoldButton
      label={`Hold for 3 seconds to score for ${name}`}
      pressed={scoring.selectedTeam === code}
      disabled={scoring.disabled}
      duration={3000}
      onHold={(trigger) => scoring.selectTeam(code, trigger)}
      style={style}
      className={cn(className, "cursor-pointer transition-shadow aria-disabled:cursor-default aria-pressed:ring-2 aria-pressed:ring-inset aria-pressed:ring-[var(--team-color)] active:shadow-inner")}
    >
      {mark}
      <span className={nameClass}>{name}</span>
    </HoldButton>
  )
}

function AdminScoreTrigger({ children }: { children: ReactNode }) {
  const admin = useContext(AdminScoreContext)
  if (!admin) return children

  return (
    <HoldButton
      onHold={admin.open}
      disabled={admin.disabled}
      duration={5000}
      className="flex h-full min-h-14 min-w-14 cursor-pointer items-center justify-center rounded-lg px-1 hover:bg-muted/40 aria-disabled:cursor-default"
    >
      {children}
      <span className="sr-only">Hold for 5 seconds to open admin reset</span>
    </HoldButton>
  )
}

export function GameMatchup({ teams, score }: {
  teams: [MatchupTeam, MatchupTeam]
  score: ReactNode
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2 px-4 py-4 sm:gap-4 sm:px-6">
      <MatchupTeamTile team={teams[0]} side={0} />
      <div className="col-start-2 row-start-1 grid min-w-12 place-items-center">
        <AdminScoreTrigger>{score}</AdminScoreTrigger>
      </div>
      <MatchupTeamTile team={teams[1]} side={1} />
    </div>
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
  const { fullScreen, setFullScreen, headerActions } = useScoringLayout()
  const login = useTeamScoringSession()
  const [gameSession, setGameSession] = useState<{ team: string; token: string; credential: string } | null>(null)
  const session = login?.credential === gameSession?.credential && login?.team === gameSession?.team ? gameSession : null
  const team = session?.team ?? ""
  const token = session?.token ?? null
  const teamCredential = session?.credential ?? ""
  const verified = token !== null
  const [request, setRequest] = useState<ScoringAction["action"] | "reset" | null>(null)
  const [openingTeam, setOpeningTeam] = useState<Team | null>(null)
  const [prompt, setPrompt] = useState<Team | null>(null)
  const [passcodeError, setPasscodeError] = useState("")
  const pending = request !== null || openingTeam !== null
  const promptTriggerRef = useRef<HTMLButtonElement>(null)
  const resetTriggerRef = useRef<HTMLButtonElement>(null)
  const unlockRequestRef = useRef<AbortController | null>(null)
  const openWindowRef = useRef<HTMLButtonElement>(null)
  const returnToGameRef = useRef<HTMLButtonElement>(null)
  const [score, setScore] = useState<LiveScore>({ shots: [], revision: 0 })
  const [error, setError] = useState("")
  const [resetRevision, setResetRevision] = useState<number | null>(null)
  const resetOpen = resetRevision !== null
  const [adminPasscode, setAdminPasscode] = useState("")
  const [notice, setNotice] = useState("")
  const [syncPaused, setSyncPaused] = useState(false)
  const [cupSelectionRevision, setCupSelectionRevision] = useState<number | null>(null)
  const [shuffleChoice, setShuffleChoice] = useState<{ revision: number; formation: CupShuffle; chooser?: number } | null>(null)
  const rackRef = useRef<HTMLDivElement>(null)
  const state = getLiveState(score.shots, starter, score.cupPositions, score.shuffles)
  const { publicScore, publish } = useScoreboard(scoreKey)
  const shootingTeam = teams[state.turn]
  const catchingUp = (publicScore?.revision ?? 0) > score.revision
  const scoringRoster = rosters.get(shootingTeam.code) ?? []
  const shooter = getShooter(scoringRoster, score.shooters?.[state.turn], state.attempts[state.turn])
  const onTurn = verified && team === shootingTeam.code && !state.finished && !pending && !resetOpen && !syncPaused && !catchingUp
  const canShoot = onTurn && shooter !== undefined
  const opponentIndex = team === teams[0].code ? 1 : 0
  const opponentCups = state.cups[opponentIndex]
  const shuffleAvailable = state.shuffleAvailable[opponentIndex]
  const appliedShuffle = shuffleAvailable && shuffleChoice?.revision === score.revision ? shuffleChoice : null
  const selectedShuffle = appliedShuffle?.formation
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
  const shotButtonSize = "min-h-[clamp(4.5rem,10dvh,6.5rem)] text-lg"
  const statsScore = publicScore && publicScore.revision >= score.revision
    ? publicScore
    : publicGameScore(score, starter)
  const currentTurn = statsScore.turn
  const currentTeam = currentTurn === undefined ? undefined : teams[currentTurn]
  const scoringTeam = teams.find(({ code }) => code === login?.team)
  const roster = currentTeam ? rosters.get(currentTeam.code) ?? [] : []
  const ownTurn = verified && fullScreen && team === currentTeam?.code
  const currentShooter = ownTurn && !catchingUp ? shooter : currentTurn === undefined ? undefined : getShooter(
    roster, statsScore.shooters?.[currentTurn], statsScore.stats?.[currentTurn].shotSequence.length,
  )
  const showTurn = statsScore.status === "live"
  const showControls = scoringTeam || openingTeam || showTurn || resetOpen || error || notice
  const liveFixture = {
    game,
    teamA: teams[0].code,
    teamB: teams[1].code,
    statsA: statsScore.stats?.[0],
    statsB: statsScore.stats?.[1],
  }

  useEffect(() => {
    if (!token || !teamCredential || openingTeam) return
    const controller = new AbortController()
    let timer: number
    let failures = 0

    async function loadScore() {
      try {
        if (document.visibilityState !== "visible") return
        const response = await fetch(`/api/beerpong/live?fixture=${encodeURIComponent(fixture)}`, {
          signal: controller.signal,
          headers: { Authorization: `Bearer ${token}`, "X-Scoring-Team": team, "X-Scoring-Session": teamCredential },
        })
        if (controller.signal.aborted) return
        if (response.status === 401) {
          setGameSession(null)
          setFullScreen(false)
          setError("Scoring session ended. Hold your team's logo for 3 seconds to continue.")
          return
        }
        if (!response.ok) {
          failures++
          setSyncPaused(true)
          return
        }
        const data: LiveScore = await response.json()
        if (controller.signal.aborted) return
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
  }, [fixture, openingTeam, publish, scoreKey, setFullScreen, starter, team, teamCredential, token])

  useEffect(() => {
    if (choosingCup && canShoot) rackRef.current?.querySelector<HTMLButtonElement>("button:enabled")?.focus()
  }, [choosingCup, canShoot])

  useEffect(() => () => {
    const request = unlockRequestRef.current
    unlockRequestRef.current = null
    request?.abort()
  }, [])

  useEffect(() => {
    if (fullScreen && !verified) setFullScreen(false)
  }, [fullScreen, setFullScreen, verified])

  async function submit(input: ScoringAction) {
    if (!teamCredential || (input.action === "shot" && (!canShoot || !shooter))) return
    const { action } = input
    setRequest(action)
    setError("")
    setNotice("")
    try {
      const response = await fetch("/api/beerpong/live", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Scoring-Session": teamCredential },
        body: JSON.stringify({
          ...input, fixture, team, token, revision: score.revision,
          ...(action === "shot" && {
            shooter: shooter?.id,
            shuffle: selectedShuffle,
            shuffleChooser: selectedShuffle ? appliedShuffle?.chooser ?? shooter?.id : undefined,
          }),
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error)
        if (response.status === 401) {
          setGameSession(null)
          setFullScreen(false)
        }
        return
      }
      setScore((current) => data.revision >= current.revision ? data : current)
      setSyncPaused(false)
      publish(scoreKey, publicGameScore(data, starter))
      setCupSelectionRevision(null)
      setShuffleChoice(action === "shooter" && appliedShuffle ? { ...appliedShuffle, revision: data.revision } : null)
      if (action === "undo") setNotice("Last shot undone.")
    } catch {
      setError("Could not connect. Check the live score before retrying.")
    } finally {
      setRequest(null)
    }
  }

  function showScoringWindow() {
    setFullScreen(true)
    window.requestAnimationFrame(() => returnToGameRef.current?.focus())
  }

  async function unlockTeam(selected: Team, credentials: { passcode: string } | { savedSession: string }) {
    if (unlockRequestRef.current) return
    const passcode = "passcode" in credentials ? credentials.passcode : undefined
    const savedSession = "savedSession" in credentials ? credentials.savedSession : undefined
    const controller = new AbortController()
    unlockRequestRef.current = controller
    const timeout = window.setTimeout(() => controller.abort(), 12_000)
    setOpeningTeam(selected)
    setPasscodeError("")
    try {
      const response = await fetch("/api/beerpong/live", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(savedSession ? { "X-Scoring-Session": savedSession } : {}) },
        body: JSON.stringify({ action: "unlock", fixture, team: selected.code, passcode }),
        signal: controller.signal,
      })
      const data = await response.json()
      if (unlockRequestRef.current !== controller) return
      if (savedSession && getTeamScoringSession()?.credential !== savedSession) return
      if (!response.ok) {
        if (passcode) setPasscodeError(data.error)
        else if (response.status === 401) {
          setTeamScoringSession(null)
          setPrompt(selected)
        } else setError(data.error)
        return
      }
      const credential = data.teamSession ?? savedSession
      if (typeof credential !== "string" || typeof data.token !== "string") throw new Error("Missing scoring session")
      setScore((current) => data.revision >= current.revision ? data : current)
      setSyncPaused(false)
      publish(scoreKey, publicGameScore(data, starter))
      setCupSelectionRevision(null)
      setShuffleChoice(null)
      setGameSession({ team: selected.code, token: data.token, credential })
      if (passcode) setTeamScoringSession({ team: selected.code, credential })
      promptTriggerRef.current = null
      setPrompt(null)
      showScoringWindow()
    } catch {
      if (unlockRequestRef.current !== controller) return
      const message = "Could not connect to live scoring. Try again."
      if (passcode) setPasscodeError(message)
      else setError(message)
    } finally {
      window.clearTimeout(timeout)
      if (unlockRequestRef.current === controller) {
        unlockRequestRef.current = null
        setOpeningTeam(null)
      }
    }
  }

  function openScoringWindow() {
    if (!login || !scoringTeam || pending || resetOpen || prompt) return
    if (verified) {
      showScoringWindow()
      return
    }
    promptTriggerRef.current = openWindowRef.current
    setError("")
    setNotice("")
    void unlockTeam(scoringTeam, { savedSession: login.credential })
  }

  function selectTeam(code: string, trigger: HTMLButtonElement) {
    if (pending || resetOpen || prompt) return
    if (code === login?.team) {
      if (fullScreen) return
      openScoringWindow()
      return
    }
    const selected = teams.find((candidate) => candidate.code === code)
    if (!selected) return
    promptTriggerRef.current = trigger
    setError("")
    setNotice("")
    setPasscodeError("")
    setPrompt(selected)
  }

  function openAdmin(trigger: HTMLButtonElement) {
    if (pending || resetOpen || prompt) return
    resetTriggerRef.current = trigger
    setError("")
    setNotice("")
    setCupSelectionRevision(null)
    setShuffleChoice(null)
    setResetRevision(Math.max(score.revision, publicScore?.revision ?? 0))
  }

  function cancelReset() {
    setResetRevision(null)
    setAdminPasscode("")
    setError("")
    resetTriggerRef.current?.focus({ preventScroll: true })
  }

  async function reset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (resetRevision === null) return
    setRequest("reset")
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
      setGameSession(null)
      setFullScreen(false)
      setAdminPasscode("")
      setResetRevision(null)
      setNotice("Backup saved. Game reset.")
    } catch {
      setError("Could not confirm the reset. Check the live score before retrying.")
    } finally {
      setRequest(null)
    }
  }

  return (
    <div className={fullScreen ? "mx-auto flex w-full max-w-2xl flex-1 flex-col" : undefined}>
      {headerActions && scoringTeam && !fullScreen && createPortal(
        <button
          ref={openWindowRef}
          type="button"
          aria-label="Open scoring window"
          disabled={pending || resetOpen || prompt !== null}
          className={cn("flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50 sm:px-3 sm:text-sm", primary)}
          onClick={openScoringWindow}
        >
          <Maximize aria-hidden="true" className="size-4 shrink-0" />
          {openingTeam && !prompt ? "Opening…" : "Open scoring"}
        </button>,
        headerActions,
      )}
      <AdminScoreContext.Provider value={{ open: openAdmin, disabled: pending || resetOpen || prompt !== null }}>
        <ScoringTeamContext.Provider value={{
          selectedTeam: login?.team ?? "",
          disabled: pending || resetOpen || prompt !== null,
          selectTeam,
        }}>
          {matchup}
        </ScoringTeamContext.Provider>
      </AdminScoreContext.Provider>
      {prompt && (
        <TeamPasscodeDialog
          teamName={prompt.name}
          pending={openingTeam !== null}
          error={passcodeError}
          onSubmit={(passcode) => void unlockTeam(prompt, { passcode })}
          onClose={() => setPrompt(null)}
          restoreFocus={() => (promptTriggerRef.current ?? openWindowRef.current ?? returnToGameRef.current)?.focus({ preventScroll: true })}
        />
      )}
      <section aria-label="Game controls" className={showControls ? `flex flex-col gap-2 px-4 sm:px-6 ${fullScreen ? "flex-1" : "pb-4"}` : "hidden"}>
        {((verified && fullScreen) || showTurn) && (
          <div className="flex min-h-12 items-center gap-2 rounded-lg bg-muted/40 px-2.5 py-1.5">
            {currentShooter && (
              <DirectImage src={currentShooter.portrait} alt="" width={32} height={32} className="size-8 shrink-0 rounded-full border bg-muted object-cover" />
            )}
            <div className="min-w-0 flex-1">
              <p role="status" className="text-sm font-medium">
                {!fullScreen || !verified ? `${currentTeam?.name} shooting`
                  : state.winner !== null ? `Final · ${teams[state.winner].name} wins`
                  : syncPaused ? "Reconnecting live score…"
                  : catchingUp ? "Updating live score…"
                  : openingTeam ? "Switching scoring team…"
                  : pending ? "Saving update…"
                  : choosingCup ? "Tap the cup you made"
                  : team !== shootingTeam.code ? `Waiting for ${shootingTeam.name}`
                  : state.redemption ? "Your redemption shot"
                  : "Your turn"}
              </p>
              {ownTurn && roster.length > 1 ? (
                  <div className="relative inline-flex max-w-full items-center">
                    <select
                      aria-label="Current shooter"
                      className="min-h-9 max-w-full appearance-none rounded-md border bg-background py-1 pl-2 pr-7 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-70"
                      value={currentShooter?.id ?? ""}
                      disabled={!onTurn || choosingCup}
                      onChange={(event) => void submit({ action: "shooter", shooter: Number(event.target.value) })}
                    >
                      <option value="" disabled>Choose shooter</option>
                      {roster.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                    </select>
                    <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2 size-4 text-muted-foreground" />
                  </div>
                ) : currentShooter && (
                  <p className="text-sm text-muted-foreground">{currentShooter.name}</p>
              )}
            </div>
            {verified && fullScreen && (
              <button
                ref={returnToGameRef}
                type="button"
                className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                onClick={() => {
                  setFullScreen(false)
                  window.requestAnimationFrame(() => openWindowRef.current?.focus())
                }}
              >
                <Minimize aria-hidden="true" className="size-4" />
                Back to game
              </button>
            )}
          </div>
        )}
        {verified && fullScreen && !state.finished && (
          <div ref={rackRef} role="group" aria-label={`${teams[opponentIndex].name} cup rack`} className="flex flex-1 flex-col gap-2 py-2 text-center">
            {hasUnknownPositions && (
              <p className="mt-1 text-xs text-muted-foreground">Some earlier makes have no recorded cup position.</p>
            )}
            <div className="grid flex-1 auto-rows-fr gap-2">
              {rows.map((row) => (
                <div key={row[0]} className="flex min-h-12 items-center justify-center gap-2 [container-type:size]">
                  {row.map((position) => {
                    const available = opponentRack.has(position)
                    return (
                      <button
                        key={position}
                        type="button"
                        aria-label={available ? `Cup ${position}` : `Cup ${position}, sunk`}
                        disabled={!available || !choosingCup || !canShoot}
                        className={`aspect-square shrink-0 scroll-mb-56 ${formation && !available ? "invisible" : ""} scroll-mt-24 rounded-full border-2 transition-colors enabled:cursor-pointer enabled:hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${available ? "border-muted-foreground/60 bg-muted/20 enabled:border-primary enabled:bg-primary/10" : "border-dashed border-muted-foreground/30"}`}
                        style={{ width: cupWidth }}
                        onClick={() => void submit({ action: "shot", shot: state.redemption ? "redemption-made" : "made", cup: position })}
                      >
                        {available && <span aria-hidden="true" className="text-sm font-semibold text-muted-foreground">{position}</span>}
                      </button>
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
              <button type="button" className={button} disabled={pending} onClick={cancelReset}>Cancel</button>
            </div>
          </form>
        )}
        {notice && <p role="status" className="text-sm">{notice}</p>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {verified && fullScreen && (
          <div className="sticky bottom-0 z-10 -mx-4 mt-auto space-y-3 border-t bg-card px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:-mx-6 sm:px-6">
            {!state.finished && shuffleAvailable && (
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
            {selectedShuffle && shooter && (
              <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
                Shuffle called by
                <select
                  className="min-h-10 rounded-lg border bg-background px-2"
                  disabled={!onTurn || choosingCup}
                  value={appliedShuffle?.chooser ?? shooter.id}
                  onChange={(event) => setShuffleChoice({
                    revision: score.revision, formation: selectedShuffle, chooser: Number(event.target.value),
                  })}
                >
                  {scoringRoster.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
              </label>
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
      {!fullScreen && <FixtureDetails fixture={liveFixture} teams={teams} shots={statsScore.shotLog} status={statsScore.status} />}
    </div>
  )
}
