import { BEERPONG_2025_26_TEAMS, BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"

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
const minorPremiers = BEERPONG_2025_26_TEAMS.find((team) => team.code === "DEM")

if (!champion || !minorPremiers) {
  throw new Error("Champion and minor premiers must be included in the Beer Pong team list.")
}

const seasonPhotoIds = [
  "15eCyCvBBRCwGeFx15itpQ7heDVriBys1",
  "1EEOPnrjTnfgEW8tqxl-Qfmb_Ttvj-1xN",
  "17VQBi4LcwAMUzEL6FeYn77SFBOtbJy5i",
  "1-POl_n-YZdstnaKsmTQUkTSeXqaIniL7",
  "1gDRc-zyj1suuZKnRc6W7_e24M9zryMW2",
  "1GzV9szhm7QwTSBIDAKwKYPO9xWz12nUn",
  "1g_VGFPkqXLXr91tThjJlknV40oxJvRxT",
  "1SIRVa20i_Lwx-_u37mv5hqOKcj0DOn2T",
  "1eBy4I5-YYMwoqWz8i5AD5duMuJ70oKZn",
  "10tr7j3bNagHXjrEY_nVoJrq9T0cxe8Li",
  "11OiFi6QWc_jgreD48RNasH_sLO0PFBq4",
  "1R8g-cBq5gOABg6edbDVh1h7GlriA-_9c",
  "1VL-WPxZuRhK80Ng7S-pXql9Wc3beKduw",
  "1rxVYOiAFKbfZa2h_99hIyxGTR5rZ-S_S",
  "1cLQ8-yiJGTBLfPsbS6s9PoUdeBtRdrUm",
  "1hpX9LpfezJU7I_jAAMdmth48fOHggV1V",
  "1Q_27aQ7aL4zbijEJ42mPG18q8bvN9ljq",
  "1x7gsWl4H_0esoAjVIFknwR71SfFvAvY0",
  "1oDd_tdUOty3aDep2Dy4uSlq1N6m_AFeM",
  "1dhCy3kdDUOh1TQrV3thm475oWnHEOOVH",
  "1-Gu39PLomVQG_rgTMTPpZdbyN3mslEVO",
  "1765trKG-OgLzDtPX2kjrd5a2eJB06giB",
  "1zdh4sKJAVum3JB_7V37Z4pqFJe6rTSKK",
  "1yCIrfXPHUErEWQunbpfGw-CLhdtKv2O3",
  "1cmOFpN6hnLEZUt1XxsiZ5msGacuQsCWK",
  "1tvzq_uSwC_WgRpTHL69FUhzaqMYHOfg2",
  "1Jz8jz3mLU9DzcffARGNmwxsJojgnkZyK",
  "1Hs5hOsNylztb7PI9kDrGSk_3RSGtWSHk",
  "1l2QcKmhgvsHKj8SGlHmh9O1583of2XDx",
  "1osgJ5gqoXhhrSWl9kKEjmn3Tr3sQtpQU",
  "1oraOFTFjzNq7nxXwvoy60YaJzjX9QkZQ",
  "1JFSE6zLKNw5JEXrgKf_M09MCQ1KlWs_6",
  "1DZIjt6wJB3MPbWUssXy1J0_EwLKQX0l9",
  "1xaFBLkFv6TsGcEvZXWZOaSHjEDwkxeVs",
  "1eMfJgt8f3Xlhz7yMaCP6YexDvafpanCA",
  "18p2P8ZBqr4EyHMzzWuaROXM_oGSuM_Y6",
  "1d--qM_CDZCgyUCzUo2yBZcGJma_ssst6",
  "1ob1GDWMv0BSAhszK5qrsOSqyibGUcVHV",
  "1k8PjBWFUKCCBOF6U1lnO42lcVR6BCuGu",
  "1ITXWkYMQ5RJxv6h2_9shA4DCb3aDAnT_",
  "1g4tbVknl4zDuEF2utxADTvBVeDOZ3a_n",
  "1sDmxs1VLc5ufwuNnevfKTu--fvVSDCC_",
  "1R6ldG5U2HCUN2J3V5uk_FzISK0fewMk-",
  "1lvqevtj_01UQx9DStAEejoDLOMSdfIG0",
  "1T27l18GO4Z1KzuJPM0LIWzABm2gHYEXj",
  "1-0zUIvc4YKMs46q3Ix7grhGJBXg5JzwK",
  "1EKpnFceelAVsRr73AjXXH7lazz6I_rOl",
  "1StxjdtkOUJK14osQL8JqISnfbWCPSHV5",
  "1rR0w84_w3t_v4pS_SiQR0iBWgZlZv4qw",
  "1wbNnWBpPM6irSM8ios1hqKaW2m6gmAZL",
]

export const BEERPONG_2025_26_ARCHIVE = {
  season: "2025–2026",
  title: "2025/26 Season",
  images: seasonPhotoIds.map((id) => ({ src: `https://lh3.googleusercontent.com/d/${id}` })),
  photo: "https://lh3.googleusercontent.com/d/1dhCy3kdDUOh1TQrV3thm475oWnHEOOVH",
  champion,
  minorPremiers,
  runnerUpCode: "KOB",
} as const

export const BEERPONG_2026_27_CLUBS = BEERPONG_TEAMS.map((team) => ({
  code: team.code,
  name: team.name,
  shortName: team.shortName,
  logo: team.logo,
}))
