import type { Metadata } from "next"
import { OlympicsMedalTablePage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"

export const metadata: Metadata = {
  title: "Medal Table | Bape Olympics 2023",
}

export default function Olympics2023MedalTablePage() {
  return <OlympicsMedalTablePage data={OLYMPICS_2023_DATA} />
}
