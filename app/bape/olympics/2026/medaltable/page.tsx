import type { Metadata } from "next"
import { OlympicsMedalTablePage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2026_DATA } from "@/lib/data/olympics/olympics-2026"

export const metadata: Metadata = {
  title: "Medal Table | Bape Olympics 2026",
}

export default function Olympics2026MedalTablePage() {
  return <OlympicsMedalTablePage data={OLYMPICS_2026_DATA} />
}
