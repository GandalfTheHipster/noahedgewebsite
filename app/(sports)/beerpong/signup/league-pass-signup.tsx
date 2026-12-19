"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

export function LeaguePassSignup() {
  const [showMessage, setShowMessage] = useState(false)

  return (
    <>
      <Button type="button" className="w-full" onClick={() => setShowMessage(true)}>
        Sign up
      </Button>
      <div role="status">
        {showMessage && (
          <p className="mt-4 rounded-lg border bg-card p-3 text-sm">
            Really? You think this league has a streaming service? Come on dude.
          </p>
        )}
      </div>
    </>
  )
}
