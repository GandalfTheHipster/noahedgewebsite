import { AllTimeLeaderboardTable } from "@/components/bape/AllTimeLeaderboardTable"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { getAllTimeOlympicAthletes } from "@/lib/data/olympics/all-time"

const athletes = getAllTimeOlympicAthletes()

export default function OlympicsStatsPage() {
  return (
    <OlympicsStatsFrame title="Medal table">
      <AllTimeLeaderboardTable athletes={athletes} />
    </OlympicsStatsFrame>
  )
}
