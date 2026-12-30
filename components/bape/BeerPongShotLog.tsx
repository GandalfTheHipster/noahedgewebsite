import { ChevronDown, Shuffle } from "lucide-react"

import { BeerPongPlayerPortrait } from "@/components/bape/BeerPongPlayerPortrait"
import { beerPongTeamAccent, teamAccent } from "@/components/bape/beer-pong-team-accent"
import { shuffleLabels, type CupShuffle, type GameShot, type Shot } from "@/lib/data/beerpong/live-scoring"
import { shootingPlayerName } from "@/lib/data/beerpong/shooting-player-names"
import { cn } from "@/lib/utils"

const shotMarkers: Record<Shot, { label: string; className: string }> = {
  made: { label: "Made", className: "rounded-full bg-foreground" },
  missed: { label: "Missed", className: "rounded-full border border-muted-foreground" },
  "redemption-made": { label: "Redemption made", className: "scale-75 rotate-45 rounded-sm bg-foreground" },
  "redemption-missed": { label: "Redemption missed", className: "scale-75 rotate-45 rounded-sm border border-muted-foreground" },
}

const lanes = [
  { column: "col-start-1", branch: "right-1/2" },
  { column: "col-start-3", branch: "left-1/2" },
] as const

const timelineColumns = "grid grid-cols-[minmax(0,1fr)_1.75rem_minmax(0,1fr)]"

type ShotRun = {
  kind: "run"
  side: GameShot["side"]
  number: number
  shooter: GameShot["shooter"]
  changed: boolean
  attempts: { shot: GameShot; number: number }[]
}

type ShuffleEvent = {
  kind: "shuffle"
  side: GameShot["side"]
  number: number
  formation: CupShuffle
  caller: number | null
}

function getTimelineEvents(shots: readonly GameShot[]) {
  const events: (ShotRun | ShuffleEvent)[] = []
  const previousRuns: [ShotRun?, ShotRun?] = []

  for (const [index, shot] of shots.entries()) {
    const { side, shooter, shuffle, shuffleChooser } = shot
    const number = index + 1
    const previous = previousRuns[side]
    const attempt = { shot, number }

    if (shuffle) events.push({ kind: "shuffle", side, number, formation: shuffle, caller: shuffleChooser })

    // A run continues on the team's next turn. Unattributed shots cannot establish a run.
    if (shooter !== null && previous?.shooter === shooter) {
      previous.attempts.push(attempt)
      continue
    }

    const run: ShotRun = {
      kind: "run", side, number, shooter, changed: previous?.shooter != null && shooter !== null, attempts: [attempt],
    }
    events.push(run)
    previousRuns[side] = run
  }

  return events
}

function ShotResult({ shot, number }: { shot: GameShot; number: number }) {
  const marker = shotMarkers[shot.outcome]

  return (
    <div className="space-y-1">
      <p className="flex items-center gap-1.5 font-semibold">
        <span aria-hidden="true" className={cn("size-2.5 shrink-0", marker.className)} />
        <span className="tabular-nums text-muted-foreground">#{number}</span>
        {marker.label}
      </p>
      {shot.cup !== null && (
        <p className="text-muted-foreground">Cup {shot.cup} · {shot.formation ? shuffleLabels[shot.formation] : "Opening rack"}</p>
      )}
      {shot.cup === null && shot.outcome.endsWith("made") && (
        <p className="text-muted-foreground">Cup position unknown</p>
      )}
    </div>
  )
}

function RunResults({ attempts }: { attempts: ShotRun["attempts"] }) {
  if (attempts.length === 1) return <ShotResult {...attempts[0]} />

  const totals: Record<Shot, number> = { made: 0, missed: 0, "redemption-made": 0, "redemption-missed": 0 }
  for (const { shot } of attempts) totals[shot.outcome]++

  return (
    <details className="group/run">
      <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-1 rounded-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap gap-x-2 gap-y-1">
          {(Object.keys(totals) as Shot[]).filter((outcome) => totals[outcome] > 0).map((outcome) => (
            <span key={outcome} className="flex items-center gap-1">
              <span aria-hidden="true" className={cn("size-2 shrink-0", shotMarkers[outcome].className)} />
              {totals[outcome]} {shotMarkers[outcome].label.toLowerCase()}
            </span>
          ))}
        </span>
        <span className="sr-only">Show shot details</span>
        <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 group-open/run:rotate-180" />
      </summary>
      <ol role="list" aria-label="Shots in this run" className="mt-1 divide-y divide-current/20 border-t border-current/20">
        {attempts.map((attempt) => (
          <li key={attempt.number} className="py-1.5">
            <ShotResult {...attempt} />
          </li>
        ))}
      </ol>
    </details>
  )
}

function ShooterCard({ shooter, changed, attempts }: ShotRun) {
  const name = shooter === null ? "Unknown shooter" : shootingPlayerName(shooter)

  return (
    <>
      <div className="mb-1.5 flex flex-wrap items-center gap-1.5 border-b border-[color:color-mix(in_srgb,var(--team-color)_35%,transparent)] pb-2">
        <BeerPongPlayerPortrait playerId={shooter} />
        <div className="min-w-0 flex-[1_1_4.25rem]">
          {changed && <p className="text-[11px] font-medium">Shooter change</p>}
          <p className="font-bold">{name}</p>
          {attempts.length > 1 && <p className="mt-0.5 font-semibold tabular-nums">{attempts.length} shots in a row</p>}
        </div>
      </div>
      <RunResults attempts={attempts} />
    </>
  )
}

type ShotLogProps = { shots?: readonly GameShot[]; teams: [string, string] }

export function BeerPongShotTimeline({ shots, teams }: ShotLogProps) {
  if (!shots) {
    return <p className="py-5 text-center text-sm text-muted-foreground">No shot history available for this game.</p>
  }

  const events = getTimelineEvents(shots)
  const accents = teams.map(beerPongTeamAccent)

  return (
    <div>
      <div aria-hidden="true" className={timelineColumns}>
        {teams.map((team, side) => (
          <p key={side} style={accents[side].style} className={cn("rounded-md border px-2 py-1 text-center text-xs font-bold [overflow-wrap:anywhere]", lanes[side].column, teamAccent)}>
            {team}
          </p>
        ))}
      </div>
      {events.length === 0 ? (
        <p className="mt-2 rounded-lg border border-dashed px-3 py-5 text-center text-sm text-muted-foreground">
          Shots and shuffles will appear here as they’re recorded.
        </p>
      ) : (
        <ol role="list" aria-label="Shot timeline" className="relative space-y-2 pt-2 before:absolute before:inset-y-0 before:left-1/2 before:w-px before:-translate-x-1/2 before:bg-border">
          {events.map((event) => {
            const { side, number } = event
            const lane = lanes[side]

            return (
              <li key={`${event.kind}-${number}`} style={accents[side].style} className={cn(timelineColumns, "relative items-start")}>
                <span className="sr-only">{teams[side]}.</span>
                <span aria-hidden="true" className="relative col-start-2 row-start-1 mt-2 grid h-8 place-items-center">
                  <span className={cn("absolute top-1/2 h-px w-1/2 bg-[var(--team-color)]", lane.branch)} />
                  <span className={cn("relative size-2.5 bg-[var(--team-color)] ring-2 ring-card", event.kind === "shuffle" ? "rotate-45 rounded-sm" : "rounded-full")} />
                </span>
                <div className={cn("row-start-1 min-w-0 rounded-lg border p-2 text-xs leading-snug [overflow-wrap:anywhere]", lane.column, teamAccent)}>
                  {event.kind === "shuffle" ? (
                    <div className="space-y-1">
                      <p className="flex items-center gap-1.5 font-bold">
                        <Shuffle aria-hidden="true" className="size-3.5 shrink-0" /> Shuffle called
                      </p>
                      <p className="font-semibold">{shuffleLabels[event.formation]} for {teams[1 - side]}</p>
                      <p className="text-muted-foreground">
                        {event.caller === null ? "Unknown caller" : shootingPlayerName(event.caller)} · Before shot #{number}
                      </p>
                    </div>
                  ) : <ShooterCard {...event} />}
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
