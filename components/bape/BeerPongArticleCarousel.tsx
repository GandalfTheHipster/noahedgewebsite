"use client"

import { Children, useEffect, useState, type ReactNode } from "react"

import styles from "./BeerPongArticleCarousel.module.css"

const cycleDuration = 8_000

export function BeerPongArticleCarousel({ articles }: { articles: ReactNode[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hasFocus, setHasFocus] = useState(false)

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
      {Children.map(articles, (article, index) => (
        <div className={styles.slide} data-active={index === activeIndex} inert={index !== activeIndex}>
          {article}
        </div>
      ))}
      <div className={styles.progress} aria-hidden="true">
        {Children.map(articles, (_, index) => (
          <span
            data-state={index === activeIndex ? "active" : index < activeIndex ? "complete" : "upcoming"}
          >
            <span />
          </span>
        ))}
      </div>
    </section>
  )
}
