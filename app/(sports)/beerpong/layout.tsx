import type { ReactNode } from "react"

import { SeasonStandingsProvider } from "./season-standings"

export default function BeerPongLayout({ children }: { children: ReactNode }) {
  return <SeasonStandingsProvider>{children}</SeasonStandingsProvider>
}
