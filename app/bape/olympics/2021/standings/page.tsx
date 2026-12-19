import type { Metadata } from "next"
import { OlympicsStandingsPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2021_DATA } from "@/lib/data/olympics/olympics-2021"

export const metadata: Metadata = {
  title: "Standings | Bape Olympics 2021",
}

export default function Olympics2021StandingsPage() {
  return <OlympicsStandingsPage data={OLYMPICS_2021_DATA} />
}
