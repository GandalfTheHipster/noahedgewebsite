import type { Metadata } from "next"
import { OlympicsTeamsPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2026_DATA } from "@/lib/data/olympics/olympics-2026"

export const metadata: Metadata = {
  title: "Teams | Bape Olympics 2026",
}

export default function Olympics2026TeamsPage() {
  return <OlympicsTeamsPage data={OLYMPICS_2026_DATA} />
}
