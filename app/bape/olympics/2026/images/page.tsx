import type { Metadata } from "next"
import { OlympicsImagesPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2026_DATA } from "@/lib/data/olympics/olympics-2026"

export const metadata: Metadata = {
  title: "Photos | Bape Olympics 2026",
}

export default function Olympics2026ImagesPage() {
  return <OlympicsImagesPage data={OLYMPICS_2026_DATA} />
}
