import type { Metadata } from "next"
import { AllTimeChampionsList } from "@/components/bape/AllTimeChampionsList"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { getAllTimeOlympicChampions } from "@/lib/data/olympics/all-time"

export const metadata: Metadata = {
  title: "All-Time Title Rankings | Bape Olympics",
}

const champions = getAllTimeOlympicChampions()

export default function OlympicsTitlesRankingPage() {
  return (
    <OlympicsStatsFrame>
      <AllTimeChampionsList champions={champions} />
    </OlympicsStatsFrame>
  )
}
