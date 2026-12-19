import type { Metadata } from "next"
import { AllTimeLeaderboardTable } from "@/components/bape/AllTimeLeaderboardTable"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { getAllTimeOlympicAthletes } from "@/lib/data/olympics/all-time"

export const metadata: Metadata = {
  title: "All-Time Medal Table | Bape Olympics",
}

const athletes = getAllTimeOlympicAthletes()

export default function OlympicsStatsPage() {
  return (
    <OlympicsStatsFrame>
      <AllTimeLeaderboardTable athletes={athletes} />
    </OlympicsStatsFrame>
  )
}
