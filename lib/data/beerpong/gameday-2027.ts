import type { BeerPongFixture } from "./BeerPongFixture"

const startMinute = 18 * 60
const endMinute = 23 * 60
const tableCount = 2
export const gamedaySlotMinutes = 20

function clockTime(minuteOfDay: number) {
  const hours = Math.floor(minuteOfDay / 60)
  const minutes = minuteOfDay % 60
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
}

export const gamedayHours = {
  start: clockTime(startMinute),
  end: clockTime(endMinute),
}

export function formatGamedayTime(time: string) {
  const [hours, minutes] = time.split(":")
  const hour = Number(hours)
  return `${hour % 12 || 12}:${minutes} ${hour < 12 ? "am" : "pm"}`
}

type TeamGameStats = {
  cupsSunk: number
  shotsMade: number
  shotsAttempted: number
}

type GamedayFixture = BeerPongFixture & {
  time: string
  table: number
  statsA?: TeamGameStats
  statsB?: TeamGameStats
}

type GamedayResult = Pick<GamedayFixture, "statsA" | "statsB"> & { scoreA: number; scoreB: number }

// Results are keyed by gameday, then game number.
const gamedayResults: Partial<Record<number, Partial<Record<number, GamedayResult>>>> = {}

type Matchup = [teamA: string, teamB: string]
type Slot = [table1: Matchup, table2: Matchup]

// Teams rest every third slot, and each team plays five games on each table per day.
const gameday1Slots: Slot[] = [
  [["DEM", "TAP"], ["HAR", "TUR"]],
  [["HAR", "KOB"], ["TUR", "PCK"]],
  [["KOB", "DEM"], ["PCK", "TAP"]],
  [["TAP", "TUR"], ["DEM", "HAR"]],
  [["HAR", "PCK"], ["TUR", "KOB"]],
  [["KOB", "TAP"], ["PCK", "DEM"]],
  [["DEM", "TUR"], ["TAP", "HAR"]],
  [["TUR", "HAR"], ["KOB", "PCK"]],
  [["TAP", "PCK"], ["DEM", "KOB"]],
  [["HAR", "DEM"], ["TUR", "TAP"]],
  [["PCK", "TUR"], ["KOB", "HAR"]],
  [["TAP", "KOB"], ["DEM", "PCK"]],
  [["TUR", "DEM"], ["HAR", "TAP"]],
  [["PCK", "HAR"], ["KOB", "TUR"]],
  [["PCK", "KOB"], ["TAP", "DEM"]],
]

const gameday2Slots: Slot[] = [
  [["KOB", "TAP"], ["PCK", "TUR"]],
  [["TAP", "HAR"], ["KOB", "DEM"]],
  [["HAR", "TUR"], ["DEM", "PCK"]],
  [["PCK", "KOB"], ["TUR", "TAP"]],
  [["TAP", "DEM"], ["KOB", "HAR"]],
  [["HAR", "PCK"], ["DEM", "TUR"]],
  [["TUR", "KOB"], ["PCK", "TAP"]],
  [["DEM", "HAR"], ["TAP", "KOB"]],
  [["PCK", "DEM"], ["TUR", "HAR"]],
  [["TAP", "TUR"], ["KOB", "PCK"]],
  [["DEM", "KOB"], ["HAR", "TAP"]],
  [["PCK", "HAR"], ["TUR", "DEM"]],
  [["KOB", "TUR"], ["TAP", "PCK"]],
  [["DEM", "TAP"], ["HAR", "KOB"]],
  [["TUR", "PCK"], ["HAR", "DEM"]],
]

export const gamedays2027 = [
  { round: 1, slug: "2027-1", label: "Gameday 1", date: "2027-02-27", displayDate: "Feb 27", slots: gameday1Slots },
  { round: 2, slug: "2027-2", label: "Gameday 2", date: "2027-06-12", displayDate: "Jun 12", slots: gameday2Slots },
].map(({ round, slug, label, date, displayDate, slots }) => ({
  slug,
  label,
  date,
  displayDate,
  href: `/beerpong/gameday/${slug}`,
  fixtures: slots.flatMap((slot, slotIndex) =>
    slot.map(([teamA, teamB], tableIndex): GamedayFixture => {
      const game = slotIndex * tableCount + tableIndex + 1
      const result = gamedayResults[round]?.[game]

      return {
        round,
        game,
        teamA,
        teamB,
        time: clockTime(startMinute + slotIndex * gamedaySlotMinutes),
        table: tableIndex + 1,
        scoreA: null,
        scoreB: null,
        ...result,
        status: result ? "completed" : "upcoming",
      }
    }),
  ),
}))
