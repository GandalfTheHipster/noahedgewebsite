import type { Metadata } from "next"
import { OlympicsImagesPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"

export const metadata: Metadata = {
  title: "Photos | Bape Olympics 2023",
}

export default function Olympics2023ImagesPage() {
  return <OlympicsImagesPage data={OLYMPICS_2023_DATA} />
}
