import { useSyncExternalStore } from "react"

import { BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"

type TeamSession = { team: string; credential: string }

const storageKey = "beerpong-scoring-session"
const listeners = new Set<() => void>()
let currentSession: TeamSession | null | undefined

function expiresAt(credential: string) {
  return Number(credential.split(".")[0])
}

function readStoredSession() {
  const stored = sessionStorage.getItem(storageKey)
  if (stored !== null) {
    const session = JSON.parse(stored) as Partial<TeamSession> | null
    return typeof session?.team === "string"
      && typeof session.credential === "string"
      && expiresAt(session.credential) > Date.now()
      ? { team: session.team, credential: session.credential }
      : null
  }

  // Use the most recently issued login from tabs that still have per-team entries.
  let latest: TeamSession | null = null
  for (const { code } of BEERPONG_2027_TEAMS) {
    const credential = sessionStorage.getItem(`${storageKey}:${code}`)
    if (credential && expiresAt(credential) > (latest ? expiresAt(latest.credential) : Date.now())) {
      latest = { team: code, credential }
    }
  }
  return latest
}

export function getTeamScoringSession() {
  if (currentSession === undefined) {
    try {
      currentSession = readStoredSession()
    } catch {
      currentSession = null
    }
  }
  return currentSession
}

export function setTeamScoringSession(session: TeamSession | null) {
  currentSession = session
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(session))
    for (const { code } of BEERPONG_2027_TEAMS) {
      sessionStorage.removeItem(`${storageKey}:${code}`)
    }
  } catch {
    // The login still works for the current tab when browser storage is disabled.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function useTeamScoringSession() {
  return useSyncExternalStore(subscribe, getTeamScoringSession, () => null)
}
