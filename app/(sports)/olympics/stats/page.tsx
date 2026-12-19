import type { Metadata } from "next"
import { OlympicsHub } from "../OlympicsHub"

export const metadata: Metadata = {
  title: "Stats | Bape Olympics",
}

export default function OlympicsStatsPage() {
  return <OlympicsHub view="Stats" />
}
