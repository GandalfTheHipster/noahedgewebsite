import { createHash, randomBytes, timingSafeEqual } from "node:crypto"
import { z } from "zod"

import type { Shot } from "./live-scoring"

type DriveAction =
  | { action: "unlock"; team: string; digest: string; valid: boolean }
  | { action: "read"; team: string; digest: string }
  | { action: "save"; team: string; digest: string; revision: number; shot: Shot }
  | { action: "reset"; revision: number; valid: boolean }

const scoreSchema = z.object({
  revision: z.number().int().nonnegative(),
  shots: z.array(z.enum(["made", "missed", "redemption-made", "redemption-missed"])),
})
const failureSchema = z.object({ status: z.union([z.literal(400), z.literal(401), z.literal(403), z.literal(409), z.literal(429), z.literal(503)]) })
const resultSchema = z.union([z.object({ status: z.literal(200), score: scoreSchema }), failureSchema])
const scoreboardSchema = z.union([
  z.object({ status: z.literal(200), games: z.array(scoreSchema.extend({ fixture: z.string() })) }),
  failureSchema,
])

export function newDriveToken() {
  return randomBytes(32).toString("hex")
}

export function driveDigest(token: string) {
  return createHash("sha256").update(token).digest("hex")
}

export function passcodeMatches(passcode: string, expected: string) {
  const value = Buffer.from(passcode)
  const secret = Buffer.from(expected)
  return value.length === secret.length && timingSafeEqual(value, secret)
}

async function callDrive(input: object): Promise<unknown> {
  const url = process.env.BEERPONG_DRIVE_SCRIPT_URL
  const secret = process.env.BEERPONG_DRIVE_BRIDGE_SECRET
  if (!url || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url) || !secret || secret.length < 32) return { status: 503 as const }

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...input, secret }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) return { status: 503 as const }
  return response.json()
}


export async function driveGame(fixture: string, teams: [string, string], action: DriveAction) {
  return resultSchema.parse(await callDrive({ ...action, fixture, teams }))
}

export async function driveScoreboard(round: number) {
  return scoreboardSchema.parse(await callDrive({ action: "scoreboard", round }))
}
