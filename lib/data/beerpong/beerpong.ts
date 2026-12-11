export type LeagueTeam = {
  name: string // full name
  shortName: string
  code: string // use this in fixtures data
  logo: string
  color: string
  mp: number
  pts: number
  w: number
  l: number
  netCups: number
  players: number[]
}

export const BEERPONG_TEAMS: LeagueTeam[] = [
  {
    name: "Dempsey BPC",
    shortName: "Dempsey",
    code: "DEM",
    color: "#8b9099",
    logo: "https://i.postimg.cc/7bvb1tpF/dempsey-bpc.png",
    mp: 10,
    pts: 24,
    w: 8,
    l: 2,
    netCups: 14,
    players: [6], // Thomas
  },
  {
    name: "Taplin BPC",
    shortName: "Taplin",
    code: "TAP",
    color: "#a84282",
    logo: "https://i.postimg.cc/0jS7qSxq/taplin-bpc.png",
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
    color: "#36a89a",
    logo: "https://i.postimg.cc/4386vZwj/hart-bpc.png",
    mp: 10,
    pts: 15,
    w: 5,
    l: 5,
    netCups: 8,
    players: [4, 8], // Lucas and Joseph
  },
  {
    name: "Turnbull City",
    shortName: "Turnbull",
    code: "TUR",
    color: "#427bc3",
    logo: "https://i.postimg.cc/rwMxvzPv/turnbull-city-bpc.png",
    mp: 10,
    pts: 12,
    w: 4,
    l: 6,
    netCups: -9,
    players: [3], // Andrew
  },
  {
    name: "Kobe Beer Pong",
    shortName: "Kobe",
    code: "KOB",
    color: "#8762c3",
    logo: "https://i.postimg.cc/rmKSQbPs/kobe-bpc.png",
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
    color: "#cf971d",
    logo: "https://i.postimg.cc/VvrPxx4h/PCK.png",
    mp: 10,
    pts: 6,
    w: 2,
    l: 8,
    netCups: -7,
    players: [5], // Aleksa
  },
]
export const BEERPONG_2025_26_STANDINGS = [...BEERPONG_TEAMS].sort((a, b) => {
  if (b.pts !== a.pts) return b.pts - a.pts
  if (b.w !== a.w) return b.w - a.w
  return b.netCups - a.netCups
})
