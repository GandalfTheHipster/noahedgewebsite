import type { Metadata } from "next"
import { OlympicsStandingsPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"

export const metadata: Metadata = {
  title: "Standings | Bape Olympics 2023",
}

export default function Olympics2023StandingsPage() {
  return <OlympicsStandingsPage data={OLYMPICS_2023_DATA} />
}
