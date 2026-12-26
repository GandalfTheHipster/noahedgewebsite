"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type ReactNode } from "react"

import styles from "./BeerPongArticleCarousel.module.css"

const cycleDuration = 8_000

type CarouselArticle = {
  slug: string
  title: string
  artwork: ReactNode
}

export function BeerPongArticleCarousel({ articles }: { articles: CarouselArticle[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hasFocus, setHasFocus] = useState(false)
  const [artworkThrough, setArtworkThrough] = useState(0)
  const activeSlideRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (activeIndex >= articles.length - 1) return

    const images = Array.from(activeSlideRef.current?.querySelectorAll("img") ?? [])
    function prepareNextSlide() {
      if (images.every((image) => image.complete)) {
        setArtworkThrough((current) => Math.max(current, activeIndex + 1))
      }
    }

    for (const image of images) {
      image.addEventListener("load", prepareNextSlide)
      image.addEventListener("error", prepareNextSlide)
    }
    prepareNextSlide()

    return () => {
      for (const image of images) {
        image.removeEventListener("load", prepareNextSlide)
        image.removeEventListener("error", prepareNextSlide)
      }
    }
  }, [activeIndex, articles.length])

  useEffect(() => {
    if (hasFocus || articles.length < 2) return

    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % articles.length)
    }, cycleDuration)

    return () => window.clearTimeout(timer)
  }, [activeIndex, articles.length, hasFocus])

  return (
    <section
      aria-label="Beer pong articles"
      aria-live="off"
      className={styles.carousel}
      onFocus={() => setHasFocus(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
      }}
    >
      {articles.map(({ slug, title, artwork }, index) => {
        const isActive = index === activeIndex

        return (
          <div key={slug} ref={isActive ? activeSlideRef : undefined} className={styles.slide} data-active={isActive} inert={!isActive}>
            <article aria-labelledby={`${slug}-headline`} className="flex h-full flex-col overflow-hidden rounded-xl border bg-card">
              <Link
                href={`/beerpong/articles/${slug}`}
                aria-labelledby={`${slug}-headline`}
                className="group focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              >
                {(isActive || index <= artworkThrough) && artwork}
                <div className={`${styles.headline} px-5 lg:px-7`}>
                  <h2 id={`${slug}-headline`} className="max-w-[26ch] text-pretty text-2xl font-bold leading-[1.12] tracking-tight underline-offset-4 group-hover:underline sm:text-3xl xl:text-4xl">
                    {title}
                  </h2>
                </div>
              </Link>
            </article>
          </div>
        )
      })}
      <div className={styles.progress} aria-hidden="true">
        {articles.map(({ slug }, index) => (
          <span
            key={slug}
            data-state={index === activeIndex ? "active" : index < activeIndex ? "complete" : "upcoming"}
          >
            <span />
          </span>
        ))}
      </div>
    </section>
  )
}
