import type { Metadata } from "next"
import { OlympicsCalendarPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"

export const metadata: Metadata = {
  title: "Calendar | Bape Olympics 2023",
}

export default function Olympics2023CalendarPage() {
  return <OlympicsCalendarPage data={OLYMPICS_2023_DATA} />
}
