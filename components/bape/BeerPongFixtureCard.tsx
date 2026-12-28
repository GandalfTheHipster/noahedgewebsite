import DirectImage from "@/components/ui/DirectImage"
import type { ReactNode } from "react"

import { BapePanel } from "@/components/bape/BapePageChrome"
import { TeamLink } from "@/components/entity/TeamLink"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { BEERPONG_FIXTURES } from "@/lib/data/beerpong/BeerPongFixture"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"

function TeamBadge({ code }: { code: string }) {
  const team = BEERPONG_TEAMS.find((team) => team.code === code)

  if (!team) {
    return (
      <span className="flex w-full items-center justify-center text-sm font-semibold">
        {code}
      </span>
    )
  }

  return (
    <TeamLink
      code={code}
      className="flex w-full min-w-0 items-center justify-center gap-2 hover:underline"
    >
      <DirectImage
        src={team.logo}
        alt={team.name}
        width={36}
        height={36}
        className="size-9 shrink-0 object-contain"
      />
      <span className="shrink-0 text-sm font-semibold tracking-wide">
        {team.code}
      </span>
    </TeamLink>
  )
}

function getFixtureNumber(fixture: (typeof BEERPONG_FIXTURES)[number]) {
  return (
    BEERPONG_FIXTURES.findIndex(
      (item) =>
        item.round === fixture.round &&
        item.game === fixture.game &&
        item.teamA === fixture.teamA &&
        item.teamB === fixture.teamB,
    ) + 1
  )
}

export function BeerPongFixtureCard({
  fixture,
  scheduleLabel,
}: {
  fixture: (typeof BEERPONG_FIXTURES)[number]
  scheduleLabel?: ReactNode
}) {
  const isCompleted = fixture.status === "completed"
  const teamAWon =
    isCompleted && fixture.scoreA !== null && fixture.scoreB !== null
      ? fixture.scoreA > fixture.scoreB
      : false
  const teamBWon =
    isCompleted && fixture.scoreA !== null && fixture.scoreB !== null
      ? fixture.scoreB > fixture.scoreA
      : false
  const fixtureNumber = scheduleLabel ? 0 : getFixtureNumber(fixture)

  return (
    <BapePanel className="p-4 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{scheduleLabel ?? "Regular season"}</span>
          {fixtureNumber > 0 ? (
            <>
              <span>/</span>
              <span>Match {fixtureNumber}</span>
            </>
          ) : null}
        </div>

        <Badge variant={isCompleted ? "secondary" : "outline"}>
          {isCompleted ? "Final" : "Upcoming"}
        </Badge>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
        <div
          className={cn(
            "rounded-xl border bg-background px-2 py-2",
            teamAWon &&
              "border-foreground/30 bg-muted text-foreground",
          )}
        >
          <TeamBadge code={fixture.teamA} />
        </div>

        <div className="rounded-xl border bg-muted px-3 py-2 text-center text-sm font-semibold tabular-nums">
          {isCompleted ? `${fixture.scoreA} - ${fixture.scoreB}` : "VS"}
        </div>

        <div
          className={cn(
            "rounded-xl border bg-background px-2 py-2",
            teamBWon &&
              "border-foreground/30 bg-muted text-foreground",
          )}
        >
          <TeamBadge code={fixture.teamB} />
        </div>
      </div>
    </BapePanel>
  )
}
