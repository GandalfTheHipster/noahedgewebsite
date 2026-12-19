import type { Metadata } from "next"
import { OlympicsHub } from "../OlympicsHub"

export const metadata: Metadata = {
  title: "Editions | Bape Olympics",
}

export default function OlympicsEditionsPage() {
  return <OlympicsHub view="Editions" />
}
