import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongArticle, beerPongArticleSlugs, beerPongArticleTitles } from "@/components/bape/BeerPongArticle"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"

type ArticlePageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return beerPongArticleSlugs.map((slug) => ({ slug }))
}

function getArticleSlug(slug: string) {
  const articleSlug = beerPongArticleSlugs.find((candidate) => candidate === slug)
  if (!articleSlug) notFound()
  return articleSlug
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const articleSlug = getArticleSlug((await params).slug)
  return { title: `${beerPongArticleTitles[articleSlug]} | Bape Beer Pong League` }
}

export default async function BeerPongArticlePage({ params }: ArticlePageProps) {
  const articleSlug = getArticleSlug((await params).slug)

  return (
    <BapePageShell>
      <div className="space-y-5">
        <BeerPongPageHeader titleAs="p" />
        <Link href="/beerpong" className="inline-block text-sm font-medium hover:underline">
          Back to Beer Pong
        </Link>
        <BeerPongArticle slug={articleSlug} />
      </div>
    </BapePageShell>
  )
}
