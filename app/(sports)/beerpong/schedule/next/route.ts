import { NextResponse } from "next/server"

import { beerPong2027Schedule } from "@/components/bape/BeerPongScheduleNav"

export function GET(request: Request) {
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Australia/Perth" })
  const nextEvent = beerPong2027Schedule.find(({ date }) => date >= today)

  return NextResponse.redirect(new URL(nextEvent?.href ?? "/beerpong/schedule", request.url), {
    headers: { "Cache-Control": "no-store" },
  })
}
