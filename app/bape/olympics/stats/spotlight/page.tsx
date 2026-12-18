import { OlympicsSpotlight } from "@/components/bape/OlympicsSpotlight"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { getSpotlightFacts } from "@/lib/data/olympics/spotlight"

export default function OlympicsSpotlightPage() {
  return (
    <OlympicsStatsFrame title="Bape Olympics Spotlight">
      <OlympicsSpotlight facts={getSpotlightFacts()} />
    </OlympicsStatsFrame>
  )
}
