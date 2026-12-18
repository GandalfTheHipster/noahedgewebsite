import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { OlympicWinnerNames } from "@/components/bape/OlympicWinnerNames"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { eventGroups } from "@/lib/data/olympics/event-winners"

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

  return (
    <OlympicsStatsFrame title={`${event.emoji} ${event.name} winners`}>
      <Link href="/bape/olympics/stats/event-winners" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:underline">
        <ArrowLeft aria-hidden="true" className="size-4" /> All event winners
      </Link>
      <dl className="max-w-2xl divide-y overflow-hidden rounded-xl border bg-card">
        {event.results.map(({ year, division, winners, athletes }) => (
          <div key={`${year}-${division ?? ""}`} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 px-4 py-4 sm:px-5">
            <dt className="text-sm font-medium tabular-nums text-muted-foreground">
              <Link href={`/bape/olympics/${year}`} className="hover:underline">{year}</Link>
            </dt>
            <dd>
              {division && <p className="mb-1 text-xs font-medium text-muted-foreground">{division}</p>}
              <p className="font-semibold"><OlympicWinnerNames names={winners} /></p>
              {!!athletes?.length && (
                <p className="mt-1 text-sm text-muted-foreground"><OlympicWinnerNames names={athletes} /></p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </OlympicsStatsFrame>
  )
}
