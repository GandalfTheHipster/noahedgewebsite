"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

export function LeaguePassSignup() {
  const [showMessage, setShowMessage] = useState(false)

  return (
    <>
      <Button type="button" className="h-11 w-full rounded-full bg-[#781c2d] font-bold text-white hover:bg-[#5f1523] focus-visible:ring-[#781c2d] focus-visible:ring-offset-[#ffeddc]" onClick={() => setShowMessage(true)}>
        Sign up for League Pass
      </Button>
      <div role="status">
        {showMessage && (
          <p className="mt-4 rounded-lg border border-[#781c2d]/25 bg-[#fff8f0] p-3 text-sm">
            Really? You think this league has a streaming service? Come on dude.
          </p>
        )}
      </div>
    </>
  )
}
