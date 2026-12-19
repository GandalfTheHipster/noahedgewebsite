import type { Metadata } from "next"
import { OlympicsEventsPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2021_DATA } from "@/lib/data/olympics/olympics-2021"

export const metadata: Metadata = {
  title: "Events | Bape Olympics 2021",
}

export default function Olympics2021EventsPage() {
  return <OlympicsEventsPage data={OLYMPICS_2021_DATA} />
}
