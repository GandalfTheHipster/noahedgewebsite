import type { Metadata } from "next"
import { OlympicsImagesPage } from "@/components/bape/OlympicsEditionPages"
import { OLYMPICS_2021_DATA } from "@/lib/data/olympics/olympics-2021"

export const metadata: Metadata = {
  title: "Photos | Bape Olympics 2021",
}

export default function Olympics2021ImagesPage() {
  return <OlympicsImagesPage data={OLYMPICS_2021_DATA} paginated />
}
