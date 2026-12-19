import type { Metadata } from "next"
import { OlympicsCalendarPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2026_DATA } from "@/lib/data/olympics/olympics-2026"

export const metadata: Metadata = {
  title: "Calendar | Bape Olympics 2026",
}

export default function Olympics2026CalendarPage() {
  return <OlympicsCalendarPage data={OLYMPICS_2026_DATA} />
}
