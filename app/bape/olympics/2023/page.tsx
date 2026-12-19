import type { Metadata } from "next"
import { OlympicsOverviewPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"

export const metadata: Metadata = {
  title: "Bape Olympics 2023",
}

export default function Olympics2023Page() {
  return <OlympicsOverviewPage data={OLYMPICS_2023_DATA} />
}
