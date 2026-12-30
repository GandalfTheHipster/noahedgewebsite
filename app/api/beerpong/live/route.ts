import { z } from "zod"

import { BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"
import { newScoringToken, passcodeMatches, scoringDigest, scoringGame, ScoringStorageError, scoringTeamSessionSignature, undoScoringShot } from "@/lib/data/beerpong/supabase-live-storage"
import { gamedays2027, getGamedayFixtureKey, regularSeasonStarter as starter } from "@/lib/data/beerpong/gameday-2027"
import { getLiveState, lastShotTeam, shuffleOptions, shuffledCupPositions } from "@/lib/data/beerpong/live-scoring"
import { get2027LivePlayoffBracket, getPlayoffFixture, playoffRound, playoffStarter } from "@/lib/data/beerpong/playoffs-2027"
import { readPlayoffScores } from "@/lib/data/beerpong/read-playoff-scores"
import { readSeasonFixtures } from "@/lib/data/beerpong/read-season-fixtures"
import { get2027Standings } from "@/lib/data/beerpong/standings-2027"

const requestBody = z.discriminatedUnion("action", [
  z.object({ action: z.literal("reset"), fixture: z.string(), passcode: z.string().min(1).max(128), revision: z.number().int().nonnegative() }),
  z.object({ action: z.literal("unlock"), fixture: z.string(), team: z.string(), passcode: z.string().regex(/^\d{6}$/).optional() }),
  z.object({
    action: z.literal("undo"),
    fixture: z.string(),
    team: z.string(),
    token: z.string().regex(/^[a-f0-9]{64}$/),
    revision: z.number().int().nonnegative(),
  }),
  z.object({
    action: z.literal("shooter"),
    fixture: z.string(),
    team: z.string(),
    token: z.string().regex(/^[a-f0-9]{64}$/),
    revision: z.number().int().nonnegative(),
    shooter: z.number().int().positive(),
  }),
  z.object({
    action: z.literal("shot"),
    fixture: z.string(),
    team: z.string(),
    token: z.string().regex(/^[a-f0-9]{64}$/),
    shot: z.enum(["made", "missed", "redemption-made", "redemption-missed"]),
    shooter: z.number().int().positive(),
    cup: z.number().int().min(1).max(6).optional(),
    shuffle: z.enum(shuffleOptions).optional(),
    shuffleChooser: z.number().int().positive().optional(),
    revision: z.number().int().nonnegative(),
  }),
])

type ScoringFixture = { teamA: string; teamB: string; completed: boolean; starter: 0 | 1 }

function teamPasscode(team: string) {
  try {
    const codes = JSON.parse(process.env.BEERPONG_TEAM_PASSCODES ?? "{}")
    const passcode: unknown = codes?.[team]
    return typeof passcode === "string" && /^\d{6}$/.test(passcode) ? passcode : null
  } catch {
    return null
  }
}

function hasTeamSession(request: Request, team: string, passcode: string) {
  const session = request.headers.get("X-Scoring-Session")?.match(/^(\d{13})\.([a-f0-9]{64})$/)
  if (!session) return false
  const [, expiresAt, signature] = session
  return Number(expiresAt) > Date.now() && passcodeMatches(signature, scoringTeamSessionSignature(team, passcode, expiresAt))
}

async function getFixture(key: string): Promise<ScoringFixture | null> {
  if (!key.startsWith(`${playoffRound}-`)) {
    const fixture = gamedays2027.flatMap((day) => day.fixtures).find((fixture) => key === getGamedayFixtureKey(fixture))
    return fixture ? { ...fixture, completed: fixture.status === "completed", starter } : null
  }

  if (!/^3-[1-5]-[A-Z]{3}-[A-Z]{3}$/.test(key)) return null
  const season = await readSeasonFixtures()
  if (season.some(({ status }) => status !== "completed")) return null

  const matches = get2027LivePlayoffBracket(get2027Standings(season), await readPlayoffScores())
  const fixture = matches.map(getPlayoffFixture).find((match) => match?.key === key)
  return fixture ? { ...fixture, completed: false, starter: playoffStarter } : null
}

function reply(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } })
}

function fail(error: string, status: number) {
  return reply({ error }, status)
}

function scoringFailure(status: number) {
  if (status === 401) return fail("Scoring session ended. Hold your team's logo for 3 seconds to continue.", 401)
  if (status === 403) return fail("Incorrect passcode.", 403)
  if (status === 409) return fail("The game changed or has no shots to reset.", 409)
  if (status === 429) return fail("Too many passcode attempts. Try again in a few minutes.", 429)
  return fail("Live scoring is unavailable.", 503)
}

export async function GET(request: Request) {
  const key = new URL(request.url).searchParams.get("fixture") ?? ""
  const team = request.headers.get("X-Scoring-Team") ?? ""
  const token = request.headers.get("Authorization")?.match(/^Bearer ([a-f0-9]{64})$/)?.[1]
  if (!token) return fail("Hold your team's logo for 3 seconds to start scoring.", 401)
  try {
    const fixture = await getFixture(key)
    if (!fixture) return fail("Game not found.", 404)
    if (team !== fixture.teamA && team !== fixture.teamB) return fail("Hold your team's logo for 3 seconds to start scoring.", 401)
    const expected = teamPasscode(team)
    if (!expected || !hasTeamSession(request, team, expected)) return scoringFailure(401)
    const result = await scoringGame(key, [fixture.teamA, fixture.teamB], { action: "read", team, digest: scoringDigest(token) })
    return result.status === 200 ? reply(result.score) : scoringFailure(result.status)
  } catch {
    return fail("Live scoring storage is unavailable.", 503)
  }
}

export async function POST(request: Request) {
  const input = requestBody.safeParse(await request.json().catch(() => null))
  if (!input.success) return fail("Invalid scoring request.", 400)
  const { fixture: key } = input.data
  try {
    const fixture = await getFixture(key)
    if (!fixture) return fail("Game not found.", 404)
    if (fixture.completed) return fail("This game is already final.", 409)
    const teams: [string, string] = [fixture.teamA, fixture.teamB]
    const { starter } = fixture
    if (input.data.action === "reset") {
      const expected = process.env.BEERPONG_ADMIN_PASSCODE
      if (!expected) return fail("Admin resets are not configured.", 503)
      const result = await scoringGame(key, teams, {
        action: "reset", revision: input.data.revision, valid: passcodeMatches(input.data.passcode, expected),
      })
      return result.status === 200 ? reply(result.score) : scoringFailure(result.status)
    }

    const { team } = input.data
    if (!teams.includes(team)) return fail("Choose a team in this game.", 400)
    const expected = teamPasscode(team)
    if (!expected) return fail("Scoring passcode is not configured for this team.", 503)
    const hasSession = hasTeamSession(request, team, expected)

    if (input.data.action === "unlock") {
      const { passcode } = input.data
      if (!passcode && !hasSession) return scoringFailure(401)
      const token = newScoringToken()
      const result = await scoringGame(key, teams, {
        action: "unlock", team, digest: scoringDigest(token), valid: passcode ? passcodeMatches(passcode, expected) : hasSession,
      })
      if (result.status !== 200) return scoringFailure(result.status)
      if (!passcode) return reply({ ...result.score, token })
      const expiresAt = String(Date.now() + 12 * 60 * 60 * 1000)
      const teamSession = `${expiresAt}.${scoringTeamSessionSignature(team, expected, expiresAt)}`
      return reply({ ...result.score, token, teamSession })
    }

    if (!hasSession) return scoringFailure(401)
    const { token, revision } = input.data
    const digest = scoringDigest(token)
    const stored = await scoringGame(key, teams, { action: "read", team, digest })
    if (stored.status !== 200) return scoringFailure(stored.status)
    if (revision !== stored.score.revision) return fail("The game changed. Wait for the latest score and try again.", 409)

    if (input.data.action === "undo") {
      const lastTeam = lastShotTeam(stored.score.shots, starter)
      if (lastTeam === null || team !== teams[lastTeam]) {
        return fail("Only the team that took the latest shot can undo it.", 409)
      }
      const result = await undoScoringShot(key, team, digest, revision)
      if (result.status === 409) return fail("The game changed. Wait for the latest score and try again.", 409)
      return result.status === 200 ? reply(result.score) : scoringFailure(result.status)
    }

    const state = getLiveState(stored.score.shots, starter, stored.score.cupPositions, stored.score.shuffles)
    const roster = BEERPONG_2027_TEAMS.find(({ code }) => code === team)?.players ?? []
    if (input.data.action === "shooter") {
      const { shooter } = input.data
      if (state.finished || team !== teams[state.turn]) {
        return fail("Only the team taking the current shot can change the shooter.", 409)
      }
      if (!roster.includes(shooter)) {
        return fail("Choose a player on your team's roster.", 400)
      }
      const result = await scoringGame(key, teams, { action: "shooter", team, digest, revision, shooter })
      if (result.status === 409) return fail("The game changed. Wait for the latest score and try again.", 409)
      return result.status === 200 ? reply(result.score) : scoringFailure(result.status)
    }

    const { shot, cup, shooter, shuffle, shuffleChooser } = input.data
    if (state.finished || team !== teams[state.turn] || state.redemption !== shot.startsWith("redemption-")) {
      return fail("That shot is unavailable on this turn.", 409)
    }
    if (!roster.includes(shooter)) return fail("Choose the shooter from your team's roster.", 400)
    if (shuffle ? shuffleChooser === undefined || !roster.includes(shuffleChooser) : shuffleChooser !== undefined) {
      return fail("Choose who called the shuffle from your team's roster.", 400)
    }

    const opponent = 1 - state.turn
    if (shuffle && !state.shuffleAvailable[opponent]) {
      return fail("The three-cup shuffle is no longer available.", 409)
    }
    if (shot === "made" || shot === "redemption-made") {
      if (cup === undefined) return fail("Choose the cup that was sunk.", 400)
      if (!(shuffle ? shuffledCupPositions(shuffle, state.cups[opponent]).includes(cup) : state.racks[opponent].has(cup))) return fail("That cup has already been sunk.", 409)
    } else if (cup !== undefined) {
      return fail("A missed shot cannot have a cup position.", 400)
    }

    const result = await scoringGame(key, teams, {
      action: "save", team, digest, shot, revision, cup: cup ?? null, shooter, shuffle, shuffleChooser,
    })
    if (result.status === 409) return fail("The game changed. Wait for the latest score and try again.", 409)
    return result.status === 200 ? reply(result.score) : scoringFailure(result.status)
  } catch (error) {
    if (error instanceof ScoringStorageError && error.reason === "scoring-migration-required") {
      if (input.data.action === "shooter") {
        return fail("Shooter changes are unavailable until the live scoring database is updated.", 503)
      }
      return fail("This scoring action requires a database update.", 503)
    }
    return fail("Live scoring storage is unavailable.", 503)
  }
}
