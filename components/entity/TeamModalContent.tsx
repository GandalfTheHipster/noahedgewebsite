import Image from "next/image"
import Link from "next/link"
import { Dialog } from "radix-ui"
import { ArrowRight } from "lucide-react"

import { PersonProfileButton } from "@/components/entity/PersonProfileButton"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE, getBeerPongPlayoffFinish } from "@/lib/data/beerpong/playoffs"

type TeamModalContentProps = {
  teamCode: string
}

export function TeamModalContent({ teamCode }: TeamModalContentProps) {
  const team = BEERPONG_TEAMS.find((team) => team.code === teamCode)

  if (!team) {
    return (
      <div className="pr-10">
        <h2 className="text-xl font-semibold">Team not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          No team exists for code: {teamCode}
        </p>
      </div>
    )
  }

  const lastSeasonFinish = getBeerPongPlayoffFinish(team.code)

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4 pr-10">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border bg-muted/35 p-3">
          <Image
            src={team.logo}
            alt={team.name}
            width={80}
            height={80}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="min-w-0 pt-1">
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            {team.name}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Off-season
          </p>
        </div>
      </div>

      <div className="rounded-2xl border bg-muted/30 p-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Players
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {team.players.map((playerId) => (
            <PersonProfileButton
              key={playerId}
              bapeID={String(playerId)}
            />
          ))}
        </div>
      </div>

      {lastSeasonFinish !== "No playoff result" && (
        <div className="rounded-2xl border bg-muted/30 p-4">
          <h3 className="text-sm font-semibold text-muted-foreground">
            Last season · {BEERPONG_2025_26_ARCHIVE.season}
          </h3>
          <p className="mt-1 text-sm font-semibold">{lastSeasonFinish}</p>
        </div>
      )}
      <Dialog.Close asChild>
        <Link
          href={`/bape/beerpong/teams/${team.code.toLowerCase()}`}
          className="flex items-center justify-between rounded-xl border bg-muted/40 px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-muted"
        >
          View team page
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </Dialog.Close>
    </div>
  )
}
