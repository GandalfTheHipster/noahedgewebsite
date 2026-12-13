import type { Metadata } from "next"

import { BapePageShell, BapePanel, BapeSectionHeader } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"

export const metadata: Metadata = {
  title: "Rules | Bape Beer Pong League",
}

const rules = [
  {
    title: "Starting Play",
    content: (
      <p>The higher-seeded side takes the first shot in every game.</p>
    ),
  },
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
    title: "Trick Shots",
    content: (
      <p>Trick shots are prohibited except for legal bounce shots. If the ball rebounds to the shooter, the shooter must hand it to the opposing side.</p>
    ),
  },
  {
    title: "Bounce Shots",
    content: (
      <p>Players may bounce the ball off the table toward the opposing cups. The defending side may swipe the ball away as soon as it contacts the table.</p>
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
    title: "Elbow Limit",
    content: (
      <p>Players must agree on the elbow line before the competition begins. At release, the shooter’s elbow must stay behind or level with the vertical plane above that line. If the elbow crosses the plane, the shot is forfeited and the ball passes to the opposing side. Stepping back from the line (a Turnbull) is permitted.</p>
    ),
  },
  {
    title: "Final Three-Cup Reshuffle",
    content: (
      <p>When the opposing side is down to three cups, the shooting side may request one reshuffle before its next shot. The available formations are a forward triangle, a backward triangle or a straight line of three cups (traffic lights). Taking the next shot forfeits the option.</p>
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
]

export default function BeerPongRulesPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-4 sm:gap-8">
        <BeerPongPageHeader />
        <section aria-labelledby="league-rules" className="w-full max-w-3xl space-y-4">
          <div id="league-rules">
            <BapeSectionHeader title="League Rules" description="Version 1.0 · 14 December 2026" />
          </div>
          <BapePanel className="px-5 sm:px-8">
            <ol className="divide-y divide-border">
              {rules.map(({ title, content }, index) => (
                <li key={title} className="py-4 sm:py-5">
                  <h3 className="text-lg font-semibold tracking-tight">{index + 1}. {title}</h3>
                  <div className="mt-2 space-y-2 text-sm leading-6 text-muted-foreground">
                    {content}
                  </div>
                </li>
              ))}
            </ol>
          </BapePanel>
        </section>
      </div>
    </BapePageShell>
  )
}
