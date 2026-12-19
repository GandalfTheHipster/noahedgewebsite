import type { Metadata } from "next"
import { OlympicsOverviewPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2026_DATA } from "@/lib/data/olympics/olympics-2026"

export const metadata: Metadata = {
  title: "Bape Olympics 2026",
}

export default function Olympics2026Page() {
  return <OlympicsOverviewPage data={OLYMPICS_2026_DATA} />
}
