import DirectImage from "@/components/ui/DirectImage"

import { UpcomingOlympicsEvent } from "@/components/bape/UpcomingOlympicsEvent"
import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { BAPE_PROFILES, getBapeProfileThumbnail } from "@/lib/data/BapeProfiles"
import { getOlympicCountry } from "@/lib/data/olympics/countries"
import type { OlympicEvent } from "@/lib/data/olympics/olympics-template"
import type { DrinkingTeamRoster } from "@/lib/olympics-drinking"
import { cn } from "@/lib/utils"

const medals = [
  { key: "gold", label: "Gold", color: "border-[#b47a00]/35 bg-gradient-to-br from-[#edbd55] to-[#d5a23b] text-neutral-950" },
  { key: "silver", label: "Silver", color: "border-black/10 bg-gradient-to-br from-[#d7dbe0] to-[#b8c0c9] text-neutral-950" },
  { key: "bronze", label: "Bronze", color: "border-[#8a4f18]/30 bg-gradient-to-br from-[#d4a875] to-[#b98752] text-neutral-950" },
] as const

export function OlympicsEventResultsList({
  events,
  year,
  category,
  teamRosters,
}: {
  events: OlympicEvent[]
  year: string
  category: string
  teamRosters: DrinkingTeamRoster[]
}) {
  return (
    <div aria-label={`${category} results, ${year}`} className="grid min-w-0 divide-y divide-border/40 rounded-2xl border border-border/60 bg-background px-3 sm:px-4">
      {events.map((event) => (
        <div key={event.id} id={`event-${event.id}`} className="grid min-w-0 scroll-mt-24 target:bg-muted/50 grid-cols-2 items-center gap-2 py-2.5 sm:gap-4">
          <h3 className="min-w-0">
            <UpcomingOlympicsEvent event={event} teamRosters={teamRosters} result />
          </h3>
          <div className="grid w-full min-w-0 max-w-64 grid-cols-3 items-stretch justify-self-end gap-1.5 sm:gap-2">
          {medals.map((medal) => {
            const names = getMedalRecipients(event[medal.key] ?? [], year, Boolean(event.divisions?.length))
            const isPair = names.length === 2
            return (
            <div key={medal.key} className={cn("flex min-w-0 flex-col rounded-lg border border-border/60 bg-background", medal.color)}>
              <span className="sr-only">{medal.label}</span>
              <div className={cn("flex flex-1 justify-center", isPair ? "items-center" : "flex-col")}>
              {names.length ? names.map((name) => (
                <Medalist key={name} name={name} year={year} teamRosters={teamRosters} compact={isPair} />
              )) : (
                <span className="flex min-h-10 items-center justify-center text-xs text-muted-foreground" aria-label="No result recorded">—</span>
              )}
              </div>
            </div>
            )
          })}
          </div>
        </div>
      ))}
    </div>
  )
}

function getMedalRecipients(names: string[], year: string, showIndividuals: boolean) {
  if (showIndividuals || names.length < 2) return names

  const firstProfile = BAPE_PROFILES.find(
    (profile) => `${profile.firstName} ${profile.lastName}` === names[0],
  )
  if (!firstProfile) return names

  const flag = year === "2023"
    ? firstProfile.country[1] ?? firstProfile.country[0]
    : firstProfile.country[0]
  const country = getOlympicCountry(flag)
  if (!country) return names

  const roster = BAPE_PROFILES.filter((profile) => profile.country.includes(flag))
  const recipients = new Set(names)
  const isWholeTeam = roster.length === recipients.size && roster.every(
    (profile) => recipients.has(`${profile.firstName} ${profile.lastName}`),
  )

  return isWholeTeam ? [country.name] : names
}

function Medalist({ name, year, teamRosters, compact }: { name: string; year: string; teamRosters: DrinkingTeamRoster[]; compact: boolean }) {
  const country = getOlympicCountry(name)
  const profile = BAPE_PROFILES.find(
    (profile) => `${profile.firstName} ${profile.lastName}` === name,
  )
  const rosterTeam = year === "2026"
    ? teamRosters.find((roster) => roster.members.includes(name))?.team
    : undefined
  const profileFlag = profile
    ? year === "2023" ? profile.country[1] ?? profile.country[0] : profile.country[0]
    : undefined
  const team = getOlympicCountry(rosterTeam ?? profileFlag ?? "")
  const teamFlag = rosterTeam ? team?.flag ?? profileFlag : profileFlag
  const className = "flex min-h-11 w-full min-w-0 items-center justify-center rounded-lg bg-transparent p-1 text-center text-[10px] font-medium leading-tight [overflow-wrap:anywhere] hover:bg-transparent hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

  if (country) {
    return (
      <EntityTrigger type="country" id={country.name} className={className}>
        <span aria-hidden="true" className="text-lg leading-none sm:text-xl">{country.flag}</span>
        <span className="sr-only">{country.name}</span>
      </EntityTrigger>
    )
  }

  return profile ? (
    <EntityTrigger type="person" id={String(profile.bapeID)} className={cn(className, compact && "w-1/2 px-0.5")}>
      <span className={cn("relative", compact ? "w-full max-w-9" : "shrink-0")}>
        <DirectImage
          src={getBapeProfileThumbnail(profile, year)}
          alt={team ? `${name}, ${team.name}` : name}
          width={36}
          height={36}
          className={cn("rounded-md object-cover", compact ? "aspect-square h-auto w-full" : "size-8 sm:size-9")}
        />
        {teamFlag ? (
          <span aria-hidden="true" className={cn("absolute -bottom-0.5 text-[10px] leading-none", compact ? "right-0" : "-right-1")}>
            {teamFlag}
          </span>
        ) : null}
      </span>
    </EntityTrigger>
  ) : <span className={className}>{name}</span>
}
