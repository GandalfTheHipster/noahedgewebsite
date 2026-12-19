import type { Metadata } from "next"
import { OlympicsEventsPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"

export const metadata: Metadata = {
  title: "Events | Bape Olympics 2023",
}

export default function Olympics2023EventsPage() {
  return <OlympicsEventsPage data={OLYMPICS_2023_DATA} />
}
