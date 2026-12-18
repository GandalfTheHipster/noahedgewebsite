export type OlympicMedalTableEntry = {
  name: string
  logo?: string
  gold: number
  silver: number
  bronze: number
  pts: number
}

export type OlympicEventNight = {
  id: string
  label: string
  date?: string
  scheduledTime?: string
  location?: string
  judges?: number[]
  chosenDishes?: Record<string, string | null>
  points?: Record<string, number | null>
}

export type OlympicEvent = {
  id: string
  name: string
  emoji: string
  winner?: string
  status?: "completed" | "upcoming" | "cancelled"
  scheduledDate?: string
  scheduledTime?: string
  location?: string
  openingMatches?: [string, string][]
  openingMatchWinners?: (string | null)[]
  divisions?: {
    name: string
    goldMatch?: { teams: [string, string]; winner: string }
    bronzeMatch?: {
      teams: [string, string]
      winner: string
      players?: Record<string, [string, string?]>
    }
    /** Player pairings, keyed by country. */
    players: Record<string, [string, string?]>
  }[]
  battingOrder?: string[]
  runs?: Record<string, number | null>
  playingOrder?: string[]
  points?: Record<string, number | null>
  /** Bowling scores keyed by country and full member name. */
  bowlingScores?: Record<string, Record<string, number>>
  runners?: string[]
  masterminds?: Record<string, string | null>
  chosenDishes?: Record<string, string | null>
  nights?: OlympicEventNight[]
  /** Drinking contributions keyed by full member name. */
  drinkingContributions?: Record<string, number | null>
  drinkingTeamScores?: Record<string, number>
  drinkingScoresUpdatedAt?: string

  gold?: string[]
  silver?: string[]
  bronze?: string[]
}

export type OlympicImage = {
  /** Paste the image link here. */
  src: string
  caption?: string
  orientation?: "landscape" | "portrait" | "square"
}

export type OlympicHighlight = {
  title: string
  description: string
  /** Optional image link for the highlight card. */
  imageSrc?: string
}

export type OlympicPageData = {
  launchEvent?: { date: string }
  calendar?: Array<{
    date: string
    label: string
    items: Array<
      | { eventId: string; eventNightId?: string; time?: string; location?: string }
      | { name: string; time: string; location?: string }
    >
  }>
  title: string
  date: string
  startDate?: string
  location: string
  imageOfTheDay: string
  images?: Array<string | OlympicImage>
  photoDays?: Array<{ title: string; photoGroups: Array<{ title: string; images: OlympicImage[] }> }>
  highlights?: OlympicHighlight[]
  description: string
  host?: string
  mvp?: string
  winner?: string
  captains?: Record<string, string>
  medalTable: OlympicMedalTableEntry[]
  events: OlympicEvent[]
}
