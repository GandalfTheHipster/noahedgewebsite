import Link from "next/link"

import { BapePageShell, BapePanel } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"

import { buttonVariants } from "@/components/ui/button"

export default function BeerPong2026SeasonPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-4 sm:gap-8">
        <BeerPongPageHeader isHome />
        <BapePanel className="flex flex-col items-center gap-4 px-4 py-8 sm:px-5 sm:py-16">
          <p className="text-center font-semibold sm:text-lg">
            2027 Season Information Coming Soon
          </p>
          <Link href="/bape/beerpong/history" className={buttonVariants({ variant: "outline" })}>
            View history
          </Link>
        </BapePanel>
      </div>
    </BapePageShell>
  )
}
