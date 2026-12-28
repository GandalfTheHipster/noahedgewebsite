import type { StaticImageData } from "next/image"

import DirectImage from "@/components/ui/DirectImage"
import type { CSSProperties } from "react"

import type { BeerPongArticleSlug } from "./BeerPongArticle"
import badApples from "./article-artwork/bad-apples.webp"
import championship from "./article-artwork/championship.webp"
import kobe from "./article-artwork/kobe.webp"
import kvrgic from "./article-artwork/kvrgic.webp"
import league from "./article-artwork/league.webp"
import taplin from "./article-artwork/taplin.webp"
import turnbull from "./article-artwork/turnbull.webp"
import willetton from "./article-artwork/willetton.webp"
import styles from "./BeerPongArticleArtwork.module.css"

type Placement = "carousel" | "article"

type Artwork = {
  label: string
  crests: StaticImageData[]
  crestWidth: { share: number; maxRem: number }
  background?: StaticImageData
}

const artworkBySlug: Record<BeerPongArticleSlug, Artwork> = {
  "christmas-day-ceasefire": {
    label: "Pong Club Kvrgic and Turnbull City crests in grayscale",
    crests: [kvrgic, turnbull],
    crestWidth: { share: 0.32, maxRem: 10 },
  },
  "league-expansion": {
    label: "The Bape Beer Pong League logo between the Bad Apples Club and Willetton BPC crests",
    crests: [badApples, league, willetton],
    crestWidth: { share: 0.26, maxRem: 9 },
  },
  "kobe-kvrgic-merger": {
    label: "Kobe Beer Pong and Pong Club Kvrgic crests",
    crests: [kobe, kvrgic],
    crestWidth: { share: 0.32, maxRem: 10 },
  },
  "taplin-championship": {
    label: "The Taplin BPC crest over the 2026 season photograph",
    crests: [taplin],
    crestWidth: { share: 0.32, maxRem: 10 },
    background: championship,
  },
}

// These widths follow the shared page gutter, the desktop sidebars and the article card padding.
const frameWidths = {
  carousel: [
    ["(min-width: 1152px)", "762px"],
    ["(min-width: 1024px)", "72vw - 68px"],
    ["(min-width: 640px)", "100vw - 66px"],
    ["", "100vw - 42px"],
  ],
  article: [
    ["(min-width: 1152px)", "713px"],
    ["(min-width: 1024px)", "74vw - 140px"],
    ["(min-width: 640px)", "100vw - 130px"],
    ["", "100vw - 82px"],
  ],
} satisfies Record<Placement, [string, string][]>

function imageSizes(placement: Placement, crestWidth?: Artwork["crestWidth"]) {
  return frameWidths[placement].map(([media, width]) => {
    const size = crestWidth
      ? `min(${crestWidth.maxRem}rem, calc((${width}) * ${crestWidth.share}))`
      : `calc(${width})`

    return media ? `${media} ${size}` : size
  }).join(", ")
}

export function BeerPongArticleArtwork({ slug, placement = "article" }: {
  slug: BeerPongArticleSlug
  placement?: Placement
}) {
  const { label, crests, crestWidth, background } = artworkBySlug[slug]
  const loading = placement === "carousel" ? "eager" : undefined
  const crestSizes = imageSizes(placement, crestWidth)

  return (
    <div className={styles.frame} data-placement={placement} data-story={slug} role="img" aria-label={label}>
      <div className={styles.canvas} aria-hidden="true">
        {background && (
          <>
            <DirectImage
              src={background}
              alt=""
              fill
              loading={loading}
              sizes={imageSizes(placement)}
              className={styles.photo}
              data-article-photo
            />
            <div className={styles.scrim} />
          </>
        )}
        <div
          className={styles.crests}
          style={{ "--crest-width": `min(${crestWidth.maxRem}rem, ${crestWidth.share * 100}cqw)` } as CSSProperties}
        >
          {crests.map((crest) => (
            <DirectImage
              key={crest.src}
              src={crest}
              alt=""
              loading={loading}
              sizes={crestSizes}
              className={styles.crest}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
