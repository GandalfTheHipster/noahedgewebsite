import type { Metadata } from "next"

import { ArrowDown, ArrowUp } from "lucide-react"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"

export const metadata: Metadata = {
  title: "Rules | Bape Beer Pong League",
}

const rules = [
  {
    title: "Beverages",
    content: (
      <>
        <p>Players may use a non-alcoholic beverage with either setup.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong className="text-foreground">Game cups.</strong> Divide the beverage evenly among your cups. When a cup is removed from play, you may drink its contents.</li>
          <li><strong className="text-foreground">Separate cup.</strong> Pour one can into a clear cup and keep it beside you. You may drink from it at your own pace during the match.</li>
        </ul>
        <p>Players must finish their match beverage by the end of the match, regardless of the result.</p>
      </>
    ),
  },
  {
    title: "Elbow Limit",
    content: (
      <p>Players must agree on the elbow line before the competition begins. At release, the shooter’s elbow must stay behind or level with the vertical plane above that line. If the elbow crosses the plane, the shot is forfeited and the ball passes to the opposing side. Stepping back from the line (a Turnbull) is permitted.</p>
    ),
  },
  {
    title: "Starting Play",
    content: (
      <p>In the 2027 regular season, the first-listed team takes the first shot. Each pair of clubs swaps who starts on the second gameday. In the playoffs, the higher-seeded team starts.</p>
    ),
  },
  {
    title: "Shot Rotation",
    content: (
      <p>Teams alternate shots, taking one shot per turn regardless of the number of players on either side. Each team determines its own shooting order and may assign any number of its shots to any participating player.</p>
    ),
  },
  {
    title: "Bounce Shots",
    content: (
      <p>Players may bounce the ball off the table toward the opposing cups. The defending side may swipe the ball away as soon as it contacts the table.</p>
    ),
  },
  {
    title: "Rebounding",
    content: (
      <p>If the ball rebounds to the shooter, the shooter must hand it to the opposing side, ending their turn.</p>
    ),
  },
  {
    title: "Blowing the Ball Out",
    content: (
      <p>A defending player may blow the ball out of a cup before the ball touches the liquid.</p>
    ),
  },
  {
    title: "Cup Penalties",
    content: (
      <>
        <p>If a player knocks over any of their own side’s cups, each cup they knock over is removed from play.</p>
        <p>If a defender catches an incoming shot before it touches the table, the defending side forfeits one cup.</p>
      </>
    ),
  },
  {
    title: "Final Three-Cup Reshuffle",
    content: (
      <p>Once the opposing side is down to three cups, the shooting side may request one reshuffle before any later shot while opposing cups remain. The available formations are a forward triangle, a backward triangle or a straight line (traffic lights), using the cups still in play.</p>
    ),
  },
  {
    title: "Sudden-Death Redemption",
    content: (
      <p>Whenever a side’s last cup is sunk, that side gets one immediate redemption shot. If the shot lands in an opposing cup and touches the liquid, the redeeming side’s last cup stays in play and the game continues. If the redemption shot fails, the opposing side wins.</p>
    ),
  },
  {
    title: "Distractions and Conduct",
    content: (
      <>
        <p>Players may talk at a normal volume or move to distract a shooter, provided they stay on their own side of the vertical plane used for the elbow limit.</p>
        <p>Screaming, shouting, threats, feigning distress and nudity are prohibited.</p>
      </>
    ),
  },
].map(rule => ({ ...rule, id: rule.title.toLowerCase().replaceAll(" ", "-") }))

export default function BeerPongRulesPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-4 sm:gap-8">
        <BeerPongPageHeader />
        <section aria-labelledby="league-rules" className="space-y-5 sm:space-y-6">
          <header id="rules-top" className="flex scroll-mt-24 flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="league-rules" className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">League Rules</h2>
            <p className="text-sm text-muted-foreground">
              Version 1.0 · <time dateTime="2026-12-14">14 December 2026</time>
            </p>
          </header>

          <div className="grid items-start gap-5 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
            <nav aria-labelledby="rule-contents" className="rounded-xl border bg-muted/30 p-3 sm:p-4 lg:sticky lg:top-24">
              <h3 id="rule-contents" className="px-2 pb-2 text-sm font-semibold">On this page</h3>
              <ul className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-1">
                {rules.map(({ title, id }, index) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="group flex min-h-10 items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="w-5 shrink-0 text-xs tabular-nums">{index + 1}.</span>
                      <span className="flex-1">{title}</span>
                      <ArrowDown aria-hidden="true" className="size-3 shrink-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="min-w-0 space-y-4">
              <ol className="space-y-3">
                {rules.map(({ title, id, content }, index) => (
                  <li
                    key={id}
                    id={id}
                    className="grid scroll-mt-24 grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-xl border bg-card p-4 target:border-foreground/40 target:bg-muted/40 sm:gap-x-4 sm:p-5"
                  >
                    <span aria-hidden="true" className="grid size-8 place-items-center rounded-md bg-muted text-sm font-medium tabular-nums text-muted-foreground">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="pt-0.5 text-lg font-semibold leading-snug tracking-tight tracking-tight">{title}</h3>
                      <div className="mt-2 max-w-prose space-y-2 text-base leading-relaxed text-muted-foreground">
                        {content}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <a href="#rules-top" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <ArrowUp aria-hidden="true" className="size-4" />
                Back to top
              </a>
            </div>
          </div>
        </section>
      </div>
    </BapePageShell>
  )
}
