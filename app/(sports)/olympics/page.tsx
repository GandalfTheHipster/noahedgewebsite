import type { Metadata } from "next"
import { OlympicsHub } from "./OlympicsHub"

export const metadata: Metadata = {
  title: "Bape Olympics",
  description: "Editions, results, photos and all-time stats from the Bape Olympics.",
}

export default function OlympicsHomePage() {
  return <OlympicsHub view="Home" />
}
