import DirectImage from "@/components/ui/DirectImage"
import { Fragment } from "react"

import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { BAPE_PROFILES, getBapeProfileThumbnail } from "@/lib/data/BapeProfiles"
import { getOlympicCountry } from "@/lib/data/olympics/countries"

const profilesByName = new Map(BAPE_PROFILES.map(profile => [
  `${profile.firstName} ${profile.lastName}`,
  profile,
]))

export function OlympicIndividualWinner({ name, nation, year }: { name: string; nation?: string; year: number }) {
  const profile = profilesByName.get(name)
  const country = nation ? getOlympicCountry(nation) : undefined
  if (!profile) return <OlympicWinnerNames names={[name]} />

  return (
    <EntityTrigger type="person" id={String(profile.bapeID)} className="inline-flex max-w-full items-center gap-2 rounded-sm align-middle font-medium text-foreground">
      <span className="relative size-4 shrink-0">
        <DirectImage src={getBapeProfileThumbnail(profile, String(year))} alt="" width={16} height={16} className="size-full rounded-sm object-cover" />
        {country && (
          <span className="absolute -bottom-0.5 -right-0.5 text-[8px] leading-none" role="img" aria-label={country.name}>
            {country.flag}
          </span>
        )}
      </span>
      <span className="min-w-0">{name}</span>
    </EntityTrigger>
  )
}

export function OlympicWinnerNames({ names }: { names: string[] }) {
  return names.map((name, index) => {
    const country = getOlympicCountry(name)
    const profile = profilesByName.get(name)
    const id = country?.name ?? (profile && String(profile.bapeID))

    return (
      <Fragment key={name}>
        {index > 0 && ", "}
        {id ? (
          <EntityTrigger
            type={country ? "country" : "person"}
            id={id}
            className={country
              ? "inline-flex max-w-full items-center gap-2 rounded-sm align-middle text-foreground hover:bg-muted hover:no-underline"
              : "max-w-full rounded-sm text-inherit underline decoration-muted-foreground/40 underline-offset-2 hover:decoration-current"}
          >
            {country && <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center text-sm leading-none">{country.flag}</span>}
            <span>{country?.name ?? name}</span>
          </EntityTrigger>
        ) : name}
      </Fragment>
    )
  })
}
