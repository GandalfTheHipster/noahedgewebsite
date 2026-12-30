import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto"
import { createClient } from "@supabase/supabase-js"
import { z } from "zod"

import { shuffleOptions, type CupShuffle, type Shot } from "./live-scoring"

type GameAction =
  | { action: "unlock"; team: string; digest: string; valid: boolean }
  | { action: "read"; team: string; digest: string }
  | { action: "shooter"; team: string; digest: string; revision: number; shooter: number }
  | { action: "save"; team: string; digest: string; revision: number; shot: Shot; cup: number | null; shooter: number; shuffle?: CupShuffle; shuffleChooser?: number }
  | { action: "reset"; revision: number; valid: boolean }

const playerId = z.number().int().positive().nullable()
const scoreSchema = z.object({
  revision: z.number().int().nonnegative(),
  shots: z.array(z.enum(["made", "missed", "redemption-made", "redemption-missed"])),
  shuffles: z.array(z.enum(shuffleOptions).nullable()).optional(),
  cupPositions: z.array(z.number().int().min(1).max(6).nullable()).optional(),
  shooters: z.tuple([playerId, playerId]).optional(),
  shotShooters: z.array(playerId).optional(),
  shuffleChoosers: z.array(playerId).optional(),
})
const resultSchema = z.union([
  z.object({ status: z.literal(200), score: scoreSchema }),
  z.object({ status: z.union([z.literal(400), z.literal(401), z.literal(403), z.literal(409), z.literal(429)]) }),
])
const scoreboardSchema = z.array(scoreSchema.extend({ fixture: z.string() }))

export class ScoringStorageError extends Error {
  constructor(readonly reason: "unconfigured" | "connection" | "response" | "scoring-migration-required") {
    super("Supabase scoring is unavailable")
  }
}

export function newScoringToken() {
  return randomBytes(32).toString("hex")
}

export function scoringDigest(token: string) {
  return createHash("sha256").update(token).digest("hex")
}

export function passcodeMatches(passcode: string, expected: string) {
  const value = Buffer.from(passcode)
  const secret = Buffer.from(expected)
  return value.length === secret.length && timingSafeEqual(value, secret)
}

function scoringDatabaseKey() {
  const key = process.env.BEERPONG_SUPABASE_SECRET_KEY?.trim()
    || process.env.SUPABASE_SECRET_KEY?.trim()
    || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  if (!key) throw new ScoringStorageError("unconfigured")
  return key
}

export function scoringTeamSessionSignature(team: string, passcode: string, expiresAt: string) {
  return createHmac("sha256", scoringDatabaseKey())
    .update(JSON.stringify(["beerpong-team-session-v1", team, passcode, expiresAt]))
    .digest("hex")
}

function scoringDatabase() {
  const url = process.env.BEERPONG_SUPABASE_URL?.trim() || "https://ieminpchyxzqseahcsau.supabase.co"
  return createClient(url, scoringDatabaseKey(), {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  })
}

export async function scoringGame(fixture: string, teams: [string, string], input: GameAction) {
  const { data, error } = await scoringDatabase().rpc("beerpong_live_command", {
    p_action: input.action,
    p_fixture: fixture,
    p_team_a: teams[0],
    p_team_b: teams[1],
    ...(input.action === "save" && input.cup !== null ? { p_cup: input.cup } : {}),
    ...(input.action === "save" && input.shuffle ? { p_shuffle: input.shuffle } : {}),
    ...(input.action === "save" ? { p_shuffle_chooser: input.shuffleChooser ?? null } : {}),
    ...("team" in input ? { p_team: input.team, p_digest: input.digest } : {}),
    ...("valid" in input ? { p_valid: input.valid } : {}),
    ...("revision" in input ? { p_revision: input.revision } : {}),
    ...("shot" in input ? { p_shot: input.shot } : {}),
    ...("shooter" in input ? { p_shooter: input.shooter } : {}),
  }).abortSignal(AbortSignal.timeout(8000))

  if (error?.code === "PGRST202" && (input.action === "shooter" || input.action === "save")) {
    throw new ScoringStorageError("scoring-migration-required")
  }
  if (error) throw new Error("Supabase live score request failed")
  return resultSchema.parse(data)
}

export async function undoScoringShot(fixture: string, team: string, digest: string, revision: number) {
  const { data, error } = await scoringDatabase().rpc("beerpong_live_undo_shot", {
    p_fixture: fixture,
    p_team: team,
    p_digest: digest,
    p_revision: revision,
  }).abortSignal(AbortSignal.timeout(8000))

  if (error) throw new Error("Supabase live score request failed")
  return resultSchema.parse(data)
}

export async function scoringScoreboard(round: number) {
  const { data, error } = await scoringDatabase()
    .rpc("beerpong_live_scoreboard", { p_round: round })
    .abortSignal(AbortSignal.timeout(8000))

  if (error) throw new ScoringStorageError("connection")
  const result = scoreboardSchema.safeParse(data)
  if (!result.success) throw new ScoringStorageError("response")
  return result.data
}
