import { BEERPONG_2025_26_TEAMS, BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"

export type BeerPongPlayoffMatch = {
  id: string
  round: "quarter-final" | "semi-final" | "grand-final"
  label: string
  teamA: string
  scoreA: number
  teamB: string
  scoreB: number
  winner: string
}

export type BeerPongBracketMatch = Pick<BeerPongPlayoffMatch, "id" | "round" | "label"> & {
  teamA: string | null
  teamB: string | null
  scoreA: number | null
  scoreB: number | null
  winner: string | null
  placeholderA?: string
  placeholderB?: string
}

export const BEERPONG_2025_26_PLAYOFFS: BeerPongPlayoffMatch[] = [
  {
    id: "qf-1",
    round: "quarter-final",
    label: "Quarter Final 1",
    teamA: "PCK",
    scoreA: 2,
    teamB: "HAR",
    scoreB: 0,
    winner: "PCK",
  },
  {
    id: "qf-2",
    round: "quarter-final",
    label: "Quarter Final 2",
    teamA: "KOB",
    scoreA: 4,
    teamB: "TUR",
    scoreB: 0,
    winner: "KOB",
  },
  {
    id: "sf-1",
    round: "semi-final",
    label: "Semi Final 1",
    teamA: "TAP",
    scoreA: 4,
    teamB: "PCK",
    scoreB: 0,
    winner: "TAP",
  },
  {
    id: "sf-2",
    round: "semi-final",
    label: "Semi Final 2",
    teamA: "KOB",
    scoreA: 1,
    teamB: "DEM",
    scoreB: 0,
    winner: "KOB",
  },
  {
    id: "gf",
    round: "grand-final",
    label: "Grand Final",
    teamA: "TAP",
    scoreA: 1,
    teamB: "KOB",
    scoreB: 0,
    winner: "TAP",
  },
]

export function getBeerPongPlayoffFinish(teamCode: string) {
  const final = BEERPONG_2025_26_PLAYOFFS.find(
    (match) => match.round === "grand-final",
  )
  if (final?.winner === teamCode) return "Champion"

  const elimination = BEERPONG_2025_26_PLAYOFFS.find(
    (match) =>
      (match.teamA === teamCode || match.teamB === teamCode) &&
      match.winner !== teamCode,
  )

  if (elimination?.round === "grand-final") return "Runner-up"
  if (elimination?.round === "semi-final") return "Semi-final exit"
  if (elimination?.round === "quarter-final") return "Quarter-final exit"
  return "No playoff result"
}

const champion = BEERPONG_2025_26_TEAMS.find((team) => team.code === "TAP")
const runnerUp = BEERPONG_2025_26_TEAMS.find((team) => getBeerPongPlayoffFinish(team.code) === "Runner-up")
const minorPremiers = BEERPONG_2025_26_TEAMS.find((team) => team.code === "DEM")

if (!champion || !runnerUp || !minorPremiers) {
  throw new Error("Champion, runner-up and minor premiers must be included in the Beer Pong team list.")
}

const seasonCoverPhotoId = "18OQ7rz2wSUzOm2-j5F2m5Tso1G8LAYpp"

const seasonPhotoGroups = [
  {
    title: "2026",
    ids: [
      "1WqWOFlCymM7mjB3uwG9UZFFmVJNtOkcW",
      "1h5iBOa6lgi37IybsmUTbiZpGwxbMBnd-",
      seasonCoverPhotoId,
      "1h4n3PVrhG7gpKjDsZJGvHm4gxnFuLlRQ",
      "1VTt4xTLZC9KQ8acwsOPpscJi3SJiiRDt",
      "1WIOUTkbzELAFxVzLnjuuqfDsl1UJGuWU",
      "1NB1Gy7HebWr8TxVFi20xr75CxwAmO3Gl",
    ],
  },
  {
    title: "2025",
    ids: [
      "1EKlUqjQY7YkXGOFplDWbuk1zDur3mKgn",
      "1zYE03aaDzqXoMgBQEewEkltOWxV7xggH",
      "1c2n9j097JQ3xpo-SLJfvs-U2yeNT1y4c",
      "19USBIsv6ZoNPZ8JdH_pMyxE5FBmP1Dkb",
      "1tGgN3YtggBnGNXRPf1SY96w-SCVbalgT",
      "1SH77ZHSBLdhbk6gyAIDHXG5MLQA5CX8U",
      "1F_GT1gxFpTrYgP2jU42OYFVDHIV9vvTv",
      "1-1j264wbiKqdMCCsXC4IdIp6A1xxzOAt",
    ],
  },
  {
    title: "2024",
    ids: [
      "1NFYMTLcj6jMLe1HG7wZekP9tYSzuosCZ",
      "1YPfU-yn9T3aAlNFfENS6edPAohZMBik4",
      "1BtMH1buUvrcbpRGpTNBas6YDN45U-nUt",
      "1KS3nUI3UE9JouqQtBYcPoAgVOzkOHx4g",
      "1g5SvC72DjT_ItXFw3nq0wj8HpCkgDehb",
      "1owQNMYG8EVbBI_X846bMwwe5qABwytr-",
      "1x51JQKfEfRiai4_0iZWT7I1xodaasdno",
      "1ix56_cjC0_CeuLZhY_JkCa0G2cifO64X",
      "1jqkwpy6z6W2P4p6jLFIwTlpzIaQPNOIX",
      "1BHxWssPIYAN37lykyatE6DoA3o0OW67B",
    ],
  },
]

export const BEERPONG_2025_26_ARCHIVE = {
  season: "2026",
  title: "2026 Season",
  photoGroups: seasonPhotoGroups.map(({ title, ids }) => ({
    title,
    images: ids.map((id) => ({ src: `https://lh3.googleusercontent.com/d/${id}` })),
  })),
  photo: `https://lh3.googleusercontent.com/d/${seasonCoverPhotoId}`,
  champion,
  runnerUp,
  minorPremiers,
} as const

export const BEERPONG_2026_27_CLUBS = BEERPONG_2027_TEAMS.map((team) => ({
  code: team.code,
  name: team.name,
  shortName: team.shortName,
  logo: team.logo,
}))
