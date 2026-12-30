import { ChevronRight } from "lucide-react"
import DirectImage from "@/components/ui/DirectImage"
import type { ReactNode } from "react"

import { FixtureDialog } from "@/components/bape/BeerPongFixtureDialog"
import { BEERPONG_2025_26_STANDINGS } from "@/lib/data/beerpong/beerpong"
import type { PublicGameScore } from "@/lib/data/beerpong/live-scoring"
import { TeamProfileButton } from "@/components/entity/TeamProfileButton"
import {
  BEERPONG_2025_26_PLAYOFFS,
  type BeerPongBracketMatch,
} from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

type SeededTeam = { seed: number; logo: string; name: string }
type BracketStanding = { code: string; logo: string; name: string; rank?: number }
type MatchTracking = (match: BeerPongBracketMatch) => { score?: PublicGameScore; details: ReactNode } | undefined

const matchDate = new Intl.DateTimeFormat("en-AU", { dateStyle: "long", timeZone: "UTC" })

function PlayoffTeamRow({
  code,
  team,
  placeholder,
  score,
  winner,
  champion,
  featured,
  spacious,
  linkTeam = true,
}: {
  code: string | null
  team?: SeededTeam
  placeholder?: string
  score: number | null
  winner: boolean
  champion?: boolean
  featured?: boolean
  spacious?: boolean
  linkTeam?: boolean
}) {
  return (
    <span
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-2 py-1 xl:gap-3 xl:rounded-xl xl:border xl:px-2.5 xl:py-2",
        spacious && "min-h-14 px-3 py-2 xl:min-h-16 xl:px-3 xl:py-2.5",
        featured && "xl:grid-cols-[minmax(0,1fr)_4rem] xl:gap-4 xl:px-4 xl:py-3",
        champion
          ? "border-foreground/30 bg-muted text-foreground"
          : winner
          ? "border-foreground/30 bg-muted text-foreground"
          : "bg-background text-foreground",
      )}
    >
      <span className="flex min-w-0 items-center gap-1.5 xl:gap-2.5">
        {code && team ? (
          <>
            <span className="w-5 shrink-0 text-center text-xs font-semibold tabular-nums text-muted-foreground">
              <span className="sr-only">Seed </span>{team.seed}
            </span>
            {linkTeam ? <span className="min-w-0 flex-1 xl:flex-initial">
              <TeamProfileButton
                logo={team.logo}
                code={code}
                compact
                showMeta={false}
                labelMode="full"
                className={cn(
                  "min-h-8 w-full text-sm max-xl:[&_img]:size-6",
                  spacious && "min-h-9 max-xl:[&_img]:size-9",
                  featured && "xl:justify-center xl:[&_img]:size-20 xl:[&>span]:hidden",
                  winner && "text-foreground [&_span]:text-foreground",
                )}
              />
            </span> : (
              <span className="flex min-h-8 min-w-0 items-center gap-2 text-sm font-semibold">
                <DirectImage src={team.logo} alt="" width={spacious ? 36 : 28} height={spacious ? 36 : 28} className={cn("shrink-0 object-contain", spacious ? "size-9" : "size-7")} />
                <span>{team.name}</span>
              </span>
            )}
          </>
        ) : (
          <span className={cn("flex min-h-8 items-center px-2 text-sm font-medium text-muted-foreground", featured && "xl:min-h-20")}>
            {code ?? placeholder ?? "TBD"}
          </span>
        )}
      </span>
      <span className="flex items-center gap-2 xl:contents">
        {winner && (
          <span className={"text-xs font-semibold text-foreground xl:hidden"}>
            {champion ? "Champion" : "Winner"}
          </span>
        )}
        <span className={cn("min-w-5 pr-1 text-base font-bold tabular-nums xl:pr-0 xl:text-xl", featured && "xl:text-center xl:text-4xl xl:leading-none")}>{score}</span>
      </span>
    </span>
  )
}

function MatchCard({ match, teams, scheduleDate, tracking }: {
  match: BeerPongBracketMatch
  teams: Map<string, SeededTeam>
  scheduleDate?: string
  tracking?: ReturnType<MatchTracking>
}) {
  const isFinal = match.round === "grand-final"
  const wonA = match.winner !== null && match.winner === match.teamA
  const wonB = match.winner !== null && match.winner === match.teamB

  function renderTeams(linkTeam: boolean, featured = false) {
    return (
      <span className={cn("grid divide-y xl:gap-2 xl:divide-y-0", featured && "xl:flex-1 xl:grid-rows-2")}>
        <PlayoffTeamRow
          code={match.teamA}
          team={match.teamA === null ? undefined : teams.get(match.teamA)}
          placeholder={match.placeholderA}
          score={tracking?.score?.status === "live" ? tracking.score.cups[0] : match.scoreA}
          winner={wonA}
          featured={featured}
          spacious={Boolean(scheduleDate)}
          champion={isFinal && wonA}
          linkTeam={linkTeam}
        />
        <PlayoffTeamRow
          code={match.teamB}
          team={match.teamB === null ? undefined : teams.get(match.teamB)}
          placeholder={match.placeholderB}
          score={tracking?.score?.status === "live" ? tracking.score.cups[1] : match.scoreB}
          winner={wonB}
          featured={featured}
          spacious={Boolean(scheduleDate)}
          champion={isFinal && wonB}
          linkTeam={linkTeam}
        />
      </span>
    )
  }

  if (scheduleDate) {
    return (
      <FixtureDialog
        title={match.label}
        description={<time dateTime={scheduleDate}>{matchDate.format(new Date(scheduleDate))}</time>}
        card={
          <>
            <span className="flex items-center justify-between gap-3 border-b bg-muted/30 px-4 py-3 text-sm font-semibold">
              {match.label}
              <span className="flex items-center gap-2 text-muted-foreground">
                {tracking?.score?.status === "live" && <span className="text-red-600 dark:text-red-400">Live</span>}
                {match.winner && <span>Final</span>}
                <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
              </span>
            </span>
            <span className="block xl:p-2">{renderTeams(false)}</span>
          </>
        }
      >
        {tracking?.details ?? (
          <div className="p-4 sm:px-6">
            {renderTeams(true)}
          </div>
        )}
      </FixtureDialog>
    )
  }

  return (
    <article
      aria-label={match.label}
      className={cn(
        "overflow-hidden rounded-lg border bg-card xl:rounded-2xl xl:p-3 xl:shadow-sm",
        isFinal && "border-foreground/25 bg-muted/40 xl:flex xl:flex-col",
      )}
    >
      {renderTeams(true, isFinal)}
    </article>
  )
}

function RoundColumn({
  title,
  matches,
  teams,
  scheduleDate,
  trackMatch,
  className,
}: {
  title: string
  matches: BeerPongBracketMatch[]
  teams: Map<string, SeededTeam>
  scheduleDate?: string
  trackMatch?: MatchTracking
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5 xl:gap-3", className)}>
      <p className={cn("px-1 text-sm font-semibold tracking-tight text-muted-foreground", scheduleDate && "max-sm:text-center")}>
        {title}
      </p>
      <div className="grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1 xl:gap-3">
        {matches.map((match) => <MatchCard key={`${match.id}-${match.teamA}-${match.teamB}`} match={match} teams={teams} scheduleDate={scheduleDate} tracking={trackMatch?.(match)} />)}
      </div>
    </div>
  )
}

export function BeerPongPlayoffBracket({
  matches = BEERPONG_2025_26_PLAYOFFS,
  standings = BEERPONG_2025_26_STANDINGS,
  scheduleDate,
  trackMatch,
}: {
  matches?: BeerPongBracketMatch[]
  standings?: BracketStanding[]
  scheduleDate?: string
  trackMatch?: MatchTracking
}) {
  const teams = new Map(standings.map((team, index) => [team.code, { seed: team.rank ?? index + 1, logo: team.logo, name: team.name }]))
  const quarterFinals = matches.filter(
    (match) => match.round === "quarter-final",
  )
  const semiFinals = matches.filter(
    (match) => match.round === "semi-final",
  )
  const grandFinal = matches.filter(
    (match) => match.round === "grand-final",
  )

  return (
    <section className="min-w-0 xl:overflow-hidden xl:rounded-[1.5rem] xl:border xl:bg-card xl:p-5 xl:shadow-sm">
      <div className="grid items-start gap-3 xl:grid-cols-3 xl:gap-5">
        <RoundColumn title="Quarter Finals" matches={quarterFinals} teams={teams} scheduleDate={scheduleDate} trackMatch={trackMatch} />
        <RoundColumn title="Semi Finals" matches={semiFinals} teams={teams} scheduleDate={scheduleDate} trackMatch={trackMatch} />
        <RoundColumn title="Grand Final" matches={grandFinal} teams={teams} scheduleDate={scheduleDate} trackMatch={trackMatch} className="sm:max-xl:[&>div]:grid-cols-1 xl:self-stretch xl:[&>div]:flex-1" />
      </div>
    </section>
  )
}
