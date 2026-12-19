import type { Metadata } from "next"
import { OlympicsMedalTablePage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2021_DATA } from "@/lib/data/olympics/olympics-2021"

export const metadata: Metadata = {
  title: "Medal Table | Bape Olympics 2021",
}

export default function Olympics2021MedalTablePage() {
  return <OlympicsMedalTablePage data={OLYMPICS_2021_DATA} />
}
