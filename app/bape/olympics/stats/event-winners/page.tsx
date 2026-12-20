import type { Metadata } from "next"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

import { OlympicIndividualWinner, OlympicWinnerNames } from "@/components/bape/OlympicWinnerNames"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { eventGroups, getIndividualEventWinner } from "@/lib/data/olympics/event-winners"

export const metadata: Metadata = {
  title: "All-Time Event Results | Bape Olympics",
}

type YearWinners = {
  individuals: Map<string, NonNullable<ReturnType<typeof getIndividualEventWinner>>>
  nations: Set<string>
}

const eventRows = eventGroups.map(([id, { name, emoji, results }]) => {
  const resultsByYear = new Map<number, YearWinners>()
  for (const result of results) {
    const winners = resultsByYear.get(result.year) ?? { individuals: new Map(), nations: new Set<string>() }
    const individual = getIndividualEventWinner(result)
    if (individual) winners.individuals.set(individual.name, individual)
    else result.nations.forEach(nation => winners.nations.add(nation))
    resultsByYear.set(result.year, winners)
  }

  return {
    id,
    name,
    emoji,
    href: `/bape/olympics/stats/event-winners/${id}`,
    resultsByYear,
  }
})

const years = [...new Set(eventRows.flatMap(event => [...event.resultsByYear.keys()]))].sort((a, b) => b - a)

export default function OlympicsEventWinnersPage() {
  return (
    <OlympicsStatsFrame>
      <div className="hidden overflow-hidden rounded-xl border bg-card lg:block">
        <table className="w-full table-fixed text-left text-sm">
          <caption className="sr-only">Winners by event and year</caption>
          <thead className="border-b bg-muted/40">
            <tr>
              <th scope="col" className="w-[28%] px-4 py-3 font-semibold">Event</th>
              {years.map(year => (
                <th key={year} scope="col" className="px-4 py-3 font-semibold tabular-nums">{year}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {eventRows.map(({ id, name, emoji, href, resultsByYear }) => (
              <tr key={id} className="h-11 hover:bg-muted/30 focus-within:bg-muted/30">
                <th scope="row" className="p-0 font-semibold">
                  <Link href={href} className="flex min-h-11 items-center gap-2.5 px-4 py-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                    <span aria-hidden="true" className="w-5 shrink-0 text-center">{emoji}</span>
                    {name}
                  </Link>
                </th>
                {years.map(year => (
                  <td key={year} className="px-4 py-2 text-muted-foreground">
                    <YearWinnerDisplay year={year} winners={resultsByYear.get(year)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul aria-label="Event results" className="divide-y overflow-hidden rounded-xl border bg-card lg:hidden">
        {eventRows.map(event => <EventResultRow key={event.id} event={event} />)}
      </ul>
    </OlympicsStatsFrame>
  )
}

function YearWinnerDisplay({ year, winners }: { year: number; winners?: YearWinners }) {
  if (!winners) return <><span aria-hidden="true">—</span><span className="sr-only">No recorded result</span></>
  const { individuals, nations } = winners
  if (!individuals.size) return nations.size ? <OlympicWinnerNames names={[...nations]} /> : "Nation unrecorded"

  return (
    <div className="grid justify-items-start gap-1">
      {[...individuals.values()].map(winner => <OlympicIndividualWinner key={winner.name} year={year} {...winner} />)}
      {nations.size > 0 && <span><OlympicWinnerNames names={[...nations]} /></span>}
    </div>
  )
}

function EventResultRow({ event }: { event: (typeof eventRows)[number] }) {
  return (
    <li className="px-3 py-3 sm:px-4">
      <Link
        href={event.href}
        className="group grid grid-cols-[2rem_minmax(0,1fr)_1rem] items-center gap-3 rounded-md text-sm font-semibold hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-muted/60">
          {event.emoji}
        </span>
        <span className="group-hover:underline">{event.name}</span>
        <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
      </Link>
      <dl className="ml-11 mt-1 grid gap-0.5 text-sm text-muted-foreground">
        {years.map(year => (
          <div key={year} className="grid min-h-5 grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-2">
            <dt className="tabular-nums">{year}</dt>
            <dd><YearWinnerDisplay year={year} winners={event.resultsByYear.get(year)} /></dd>
          </div>
        ))}
      </dl>
    </li>
  )
}
