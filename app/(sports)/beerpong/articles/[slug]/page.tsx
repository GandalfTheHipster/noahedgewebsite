import Link from "next/link"
import { notFound } from "next/navigation"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongArticle, beerPongArticleSlugs } from "@/components/bape/BeerPongArticle"

export function generateStaticParams() {
  return beerPongArticleSlugs.map((slug) => ({ slug }))
}

export default async function BeerPongArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const articleSlug = beerPongArticleSlugs.find((candidate) => candidate === slug)
  if (!articleSlug) notFound()

  return (
    <BapePageShell>
      <div className="space-y-5">
        <Link href="/beerpong" className="inline-block text-sm font-medium hover:underline">
          Back to Beer Pong
        </Link>
        <BeerPongArticle slug={articleSlug} />
      </div>
    </BapePageShell>
  )
}
