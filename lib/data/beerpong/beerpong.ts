export type LeagueTeam = {
  name: string // full name
  shortName: string
  code: string // use this in fixtures data
  logo: string
  previousLogos?: { src: string; label: string }[]
  color: string
  establishedYear: number
  mp: number
  pts: number
  w: number
  l: number
  netCups: number
  players: number[]
  foldedInto?: string
  hidePlayerPortraits?: boolean
}

export const BEERPONG_LEAGUE_LOGO = "https://lh3.googleusercontent.com/d/1wre_04fUNAqtreLqTUti-vuWVXCf1AW8"
export const TAPLIN_BPC_LOGO = "https://lh3.googleusercontent.com/d/1vhilEztO4xT9OyD48hKnMTN09w8bsyRo"
export const CHRISTMAS_DAY_CEASEFIRE = { date: "2026-12-25", slug: "christmas-day-ceasefire" } as const

export const BEERPONG_2025_26_TEAMS: LeagueTeam[] = [
  {
    name: "Dempsey BPC",
    shortName: "Dempsey",
    code: "DEM",
    establishedYear: 2024,
    color: "#8b9099",
    logo: "https://lh3.googleusercontent.com/d/1CFmA--TW0xZQdecCaRmjnpghBIg06N9o",
    mp: 10,
    pts: 24,
    w: 8,
    l: 2,
    netCups: 15,
    players: [6], // Thomas
  },
  {
    name: "Taplin BPC",
    shortName: "Taplin",
    code: "TAP",
    establishedYear: 2024,
    color: "#a84282",
    logo: TAPLIN_BPC_LOGO,
    mp: 10,
    pts: 24,
    w: 8,
    l: 2,
    netCups: 14,
    players: [2], // Kyle
  },
  {
    name: "Hart Beer Pong Club",
    shortName: "Hart",
    code: "HAR",
    establishedYear: 2024,
    color: "#36a89a",
    logo: "https://lh3.googleusercontent.com/d/18DItj8M1yzyw2shKnA5iHJ5GwPwxuNin",
    mp: 10,
    pts: 15,
    w: 5,
    l: 5,
    netCups: 7,
    players: [4, 8], // Lucas and Joseph
  },
  {
    name: "Turnbull City",
    shortName: "Turnbull",
    code: "TUR",
    establishedYear: 2024,
    color: "#427bc3",
    logo: "https://lh3.googleusercontent.com/d/1SYa0kzpB8ztIFvXJcw8t5EFSN1nOdIKI",
    mp: 10,
    pts: 15,
    w: 5,
    l: 5,
    netCups: -10,
    players: [3], // Andrew
  },
  {
    name: "Kobe Beer Pong",
    shortName: "Kobe",
    code: "KOB",
    establishedYear: 2024,
    color: "#8762c3",
    logo: "https://lh3.googleusercontent.com/d/1Jt3JzLqgaMnRFUEUDOphm2HK5XTJ4oIX",
    mp: 10,
    pts: 9,
    w: 3,
    l: 7,
    netCups: -10,
    players: [9], // Noah
  },
  {
    name: "Pong Club Kvrgic",
    shortName: "Kvrgic",
    code: "PCK",
    establishedYear: 2024,
    color: "#cf971d",
    logo: "https://lh3.googleusercontent.com/d/1yGQYjplk7i5gcWZyIEMLPSjiEKmpfEqz",
    mp: 10,
    pts: 3,
    w: 1,
    l: 9,
    netCups: -16,
    players: [5], // Aleksa
  },
]

const updatedTeamLogos: Record<string, string | undefined> = {
  DEM: "https://lh3.googleusercontent.com/d/15w5BOJxr7y2bkyLB61jYiEUgfU8VgaJH",
  TAP: "https://lh3.googleusercontent.com/d/1nuBGT4wAyLNSi0ZYJsqeVal4kiq1EBWQ",
  TUR: "https://lh3.googleusercontent.com/d/1copz9Gb1R1KU1epASSzjQ-IgEd-FLQqJ",
}

const clubTransfers: Readonly<Record<string, string | undefined>> = { PCK: "KOB", TUR: "DEM" }

const returningTeams = BEERPONG_2025_26_TEAMS.map((team): LeagueTeam => {
  const logo = updatedTeamLogos[team.code]
  const incomingPlayers = BEERPONG_2025_26_TEAMS.flatMap((club) =>
    clubTransfers[club.code] === team.code ? club.players : [],
  )
  return {
    ...team,
    foldedInto: clubTransfers[team.code],
    players: [...team.players, ...incomingPlayers],
    ...(logo && { logo, previousLogos: [{ src: team.logo, label: "2026" }, ...(team.previousLogos ?? [])] }),
  }
})

export const BEERPONG_TEAMS: LeagueTeam[] = [
  ...returningTeams,
  {
    name: "Bad Apples Club",
    shortName: "Bad Apples",
    code: "BAC",
    logo: "https://lh3.googleusercontent.com/d/10i75LeRmheEZeY_-if68JXPypm0OEutD",
    color: "#619b36",
    establishedYear: 2027,
    mp: 0,
    pts: 0,
    w: 0,
    l: 0,
    netCups: 0,
    players: [32, 34, 24, 35],
    hidePlayerPortraits: true,
  },
  {
    name: "Willetton BPC",
    shortName: "Willetton",
    code: "WIL",
    logo: "https://lh3.googleusercontent.com/d/1o0rwM2rmsHCCIk7olukAiCB4RJ9JRP7o",
    color: "#e76227",
    establishedYear: 2027,
    mp: 0,
    pts: 0,
    w: 0,
    l: 0,
    netCups: 0,
    players: [36, 17, 21],
  },
]

export const BEERPONG_2027_TEAMS = BEERPONG_TEAMS.filter(({ foldedInto }) => !foldedInto)

type StandingTotals = Pick<LeagueTeam, "pts" | "w" | "netCups">

export function compareLeagueStandings(a: StandingTotals, b: StandingTotals) {
  return b.pts - a.pts || b.w - a.w || b.netCups - a.netCups
}

export const BEERPONG_2025_26_STANDINGS = [...BEERPONG_2025_26_TEAMS].sort(compareLeagueStandings)
