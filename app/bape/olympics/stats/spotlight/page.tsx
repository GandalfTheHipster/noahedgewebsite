import type { Metadata } from "next"
import { OlympicsSpotlight } from "@/components/bape/OlympicsSpotlight"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { getSpotlightFacts } from "@/lib/data/olympics/spotlight"

export const metadata: Metadata = {
  title: "Fun Stats | Bape Olympics",
}

export default function OlympicsSpotlightPage() {
  return (
    <OlympicsStatsFrame>
      <OlympicsSpotlight facts={getSpotlightFacts()} />
    </OlympicsStatsFrame>
  )
}
