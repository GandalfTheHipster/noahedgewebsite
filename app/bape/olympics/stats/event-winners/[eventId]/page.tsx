import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { OlympicIndividualWinner, OlympicWinnerNames } from "@/components/bape/OlympicWinnerNames"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { eventGroups, getIndividualEventWinner } from "@/lib/data/olympics/event-winners"

const events = new Map(eventGroups)
type PageProps = { params: Promise<{ eventId: string }> }

export function generateStaticParams() {
  return eventGroups.map(([eventId]) => ({ eventId }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const event = events.get((await params).eventId)
  if (!event) notFound()
  return { title: `${event.name} winners | Bape Olympics` }
}

export default async function OlympicsEventHistoryPage({ params }: PageProps) {
  const event = events.get((await params).eventId)
  if (!event) notFound()

  const resultsByYear = new Map<number, typeof event.results>()
  for (const result of event.results) {
    const results = resultsByYear.get(result.year) ?? []
    results.push(result)
    resultsByYear.set(result.year, results)
  }

  return (
    <OlympicsStatsFrame>
      <Link href="/bape/olympics/stats/event-winners" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:underline">
        <ArrowLeft aria-hidden="true" className="size-4" /> All event winners
      </Link>
      <div className="max-w-3xl">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold tracking-tight">
          <span aria-hidden="true">{event.emoji}</span>
          {event.name} winners
        </h2>
        <dl className="divide-y overflow-hidden rounded-xl border bg-card">
          {[...resultsByYear].map(([year, results]) => (
            <div key={year} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 p-4 sm:grid-cols-[4rem_minmax(0,1fr)] sm:p-5">
              <dt className="text-sm font-semibold tabular-nums">
                <Link href={`/bape/olympics/${year}`} className="rounded-sm bg-muted px-2 py-1 hover:underline">{year}</Link>
              </dt>
              <dd className="grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))]">
                {results.map(result => {
                  const { division, winners, athletes } = result
                  const individual = getIndividualEventWinner(result)

                  return (
                    <div key={division ?? winners.join(", ")} className="min-w-0">
                      {division && <p className="mb-1 text-xs font-medium text-muted-foreground">{division}</p>}
                      {individual ? <OlympicIndividualWinner year={year} {...individual} /> : (
                        <>
                          <p className="font-semibold"><OlympicWinnerNames names={winners} /></p>
                          {!!athletes?.length && (
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><OlympicWinnerNames names={athletes} /></p>
                          )}
                        </>
                      )}
                    </div>
                  )
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </OlympicsStatsFrame>
  )
}
