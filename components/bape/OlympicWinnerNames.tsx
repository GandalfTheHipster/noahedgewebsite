import { Fragment } from "react"

import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { BAPE_PROFILES } from "@/lib/data/BapeProfiles"
import { getOlympicCountry } from "@/lib/data/olympics/countries"

const profileIds = new Map(BAPE_PROFILES.map(profile => [
  `${profile.firstName} ${profile.lastName}`,
  String(profile.bapeID),
]))

export function OlympicWinnerNames({ names }: { names: string[] }) {
  return names.map((name, index) => {
    const country = getOlympicCountry(name)
    const id = country?.name ?? profileIds.get(name)

    return (
      <Fragment key={name}>
        {index > 0 && ", "}
        {id ? (
          <EntityTrigger
            type={country ? "country" : "person"}
            id={id}
            className={country
              ? "max-w-full rounded-sm text-foreground hover:bg-muted hover:no-underline"
              : "max-w-full rounded-sm text-inherit underline decoration-muted-foreground/40 underline-offset-2 hover:decoration-current"}
          >
            {country && <span aria-hidden="true" className="mr-1.5">{country.flag}</span>}
            {country?.name ?? name}
          </EntityTrigger>
        ) : name}
      </Fragment>
    )
  })
}
