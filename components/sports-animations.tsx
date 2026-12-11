"use client"

import { useEffect, useRef } from "react"

import styles from "./site-nav.module.css"

function useHoverCycle() {
  const sceneRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const scene = sceneRef.current
    const trigger = scene?.closest<HTMLElement>("a, h1")
    if (!scene || !trigger) return

    let hovering = false
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return
      hovering = true
      scene.dataset.playing = ""
    }
    const leave = () => { hovering = false }
    const finishCycle = (event: AnimationEvent) => {
      if (!hovering && event.target instanceof Element && event.target.matches(`.${styles.ball}, .${styles.trophy}`)) {
        delete scene.dataset.playing
      }
    }

    trigger.addEventListener("pointerenter", enter)
    trigger.addEventListener("pointerleave", leave)
    scene.addEventListener("animationiteration", finishCycle)
    return () => {
      trigger.removeEventListener("pointerenter", enter)
      trigger.removeEventListener("pointerleave", leave)
      scene.removeEventListener("animationiteration", finishCycle)
      delete scene.dataset.playing
    }
  }, [])

  return sceneRef
}

export function CupAnimation({ besideTitle = false }: { besideTitle?: boolean }) {
  const sceneRef = useHoverCycle()
  return (
    <span ref={sceneRef} aria-hidden="true" className={`${styles.scene} ${besideTitle ? styles.titleScene : ""}`}>
      <span className={styles.cup} />
      <span className={styles.ball} />
    </span>
  )
}

export function TrophyAnimation({ besideTitle = false }: { besideTitle?: boolean }) {
  const sceneRef = useHoverCycle()
  return (
    <span ref={sceneRef} aria-hidden="true" className={`${styles.trophyScene} ${besideTitle ? styles.titleScene : ""}`}>
      <span className={styles.trophy} />
      <span className={styles.sparkle}>✦</span>
      <span className={styles.sparkle}>✦</span>
      <span className={styles.sparkle}>✦</span>
      <span className={styles.sparkle}>✦</span>
      <span className={styles.sparkle}>✦</span>
    </span>
  )
}
