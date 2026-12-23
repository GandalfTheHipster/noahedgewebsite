import { NextResponse } from "next/server"

import { getNextBeerPongScheduleHref } from "@/lib/data/beerpong/schedule-dates-2027"

export function GET(request: Request) {
  return NextResponse.redirect(new URL(getNextBeerPongScheduleHref(), request.url), {
    headers: { "Cache-Control": "no-store" },
  })
}
