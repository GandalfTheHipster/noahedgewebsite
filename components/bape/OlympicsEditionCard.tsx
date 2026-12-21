import { CalendarDays } from "lucide-react"

import {
  CompetitionCard,
  competitionResultProfile,
  type CompetitionCardLogo,
} from "@/components/bape/CompetitionCard"
import { CountryProfileButton } from "@/components/entity/CountryProfileButton"
import { PersonProfileButtonByName } from "@/components/entity/PersonProfileButton"
import type { OlympicPageData } from "@/lib/data/olympics/olympics-template"

type OlympicsEditionCardProps = {
  href: string
  data: OlympicPageData
  status: string
  disabled?: boolean
  logo?: CompetitionCardLogo
}

export function OlympicsEditionCard({
  href,
  data,
  status,
  disabled = false,
  logo,
}: OlympicsEditionCardProps) {
  const accent = data.date === "2021" ? "orange" : data.date === "2023" ? "sky" : "violet"
  const showResults = !disabled && status !== "Upcoming" && status !== "Underway"

  return (
    <CompetitionCard
      href={disabled ? undefined : href}
      title={data.title}
      subtitle={data.location}
      photo={data.imageOfTheDay}
      logo={logo}
      accent={accent}
      results={showResults ? [
        {
          label: "Winner",
          value: data.winner ? (
            <CountryProfileButton country={data.winner} compact className={competitionResultProfile} />
          ) : "TBA",
        },
        {
          label: "MVP",
          value: data.mvp ? (
            <PersonProfileButtonByName name={data.mvp} className={competitionResultProfile} />
          ) : "TBA",
        },
      ] : undefined}
    >
      {disabled ? (
        <p className="font-medium">{status}</p>
      ) : !showResults && (
        <p className="flex items-center gap-2">
          <CalendarDays aria-hidden="true" className="size-4 text-muted-foreground" />
          <span className="text-muted-foreground">{status === "Underway" ? "Underway" : "Starts"}</span>
          <span className="font-medium">{data.startDate ?? "TBA"}</span>
        </p>
      )}
    </CompetitionCard>
  )
}
