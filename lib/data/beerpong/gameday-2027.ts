import type { BeerPongFixture } from "./BeerPongFixture"
import { BEERPONG_2027_TEAMS } from "./beerpong"
import { gamedayDates2027 } from "./schedule-dates-2027"

const startMinute = 18 * 60
const tableCount = 2
export const gamedaySlotMinutes = 20

function clockTime(minuteOfDay: number) {
  const hours = Math.floor(minuteOfDay / 60)
  const minutes = minuteOfDay % 60
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
}

export function formatGamedayTime(time: string) {
  const [hours, minutes] = time.split(":")
  const hour = Number(hours)
  return `${hour % 12 || 12}:${minutes} ${hour < 12 ? "am" : "pm"}`
}

export type ShotOutcome = "made" | "missed" | "redemption-made" | "redemption-missed"

type TeamGameStats = { cupsSunk: number } & (
  | { shotSequence: readonly ShotOutcome[]; shotsMade?: never; shotsAttempted?: never }
  | { shotSequence?: never; shotsMade: number; shotsAttempted: number }
)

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

// Keep the original slots so withdrawals don't change the remaining fixtures' times or scoring keys.
const gameday1Slots: Slot[] = [
  [["TAP", "PCK"], ["DEM", "TUR"]],
  [["BAC", "WIL"], ["HAR", "KOB"]],
  [["DEM", "HAR"], ["KOB", "WIL"]],
  [["TAP", "TUR"], ["PCK", "BAC"]],
  [["PCK", "DEM"], ["TAP", "HAR"]],
  [["TUR", "WIL"], ["KOB", "BAC"]],
  [["WIL", "HAR"], ["TUR", "BAC"]],
  [["KOB", "PCK"], ["DEM", "TAP"]],
  [["DEM", "KOB"], ["TUR", "PCK"]],
  [["HAR", "BAC"], ["WIL", "TAP"]],
  [["BAC", "TAP"], ["HAR", "PCK"]],
  [["WIL", "DEM"], ["TUR", "KOB"]],
  [["HAR", "TUR"], ["BAC", "DEM"]],
  [["TAP", "KOB"], ["PCK", "WIL"]],
]

// Swap tables and opening shots for the return fixtures, and mirror the time slots.
const gameday2Slots = [...gameday1Slots].reverse().map(
  ([[a, b], [c, d]]): Slot => [[d, c], [b, a]],
)

const slotsByRound = { 1: gameday1Slots, 2: gameday2Slots }
const activeTeamCodes = new Set(BEERPONG_2027_TEAMS.map(({ code }) => code))

export const gamedayHours = {
  start: clockTime(startMinute),
  end: clockTime(startMinute + gameday1Slots.length * gamedaySlotMinutes),
}

export const regularSeasonStarter = 0

export function getGamedayFixtureKey({ round, game, teamA, teamB }: Pick<BeerPongFixture, "round" | "game" | "teamA" | "teamB">) {
  return `${round}-${game}-${teamA}-${teamB}`
}

export const gamedays2027 = gamedayDates2027.map(({ round, ...event }) => ({
  ...event,
  fixtures: slotsByRound[round].flatMap((slot, slotIndex) =>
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
  ).filter(({ teamA, teamB }) => activeTeamCodes.has(teamA) && activeTeamCodes.has(teamB)),
}))
