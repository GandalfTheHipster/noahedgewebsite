"use client"

import { useEffect, useRef } from "react"

import styles from "./site-nav.module.css"

const pendingTapKey = "sports-animation-tap"

function useSportsAnimation() {
  const sceneRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const scene = sceneRef.current
    const trigger = scene?.closest<HTMLElement>("a, h1")
    if (!scene || !trigger) return

    const motion = matchMedia("(prefers-reduced-motion: no-preference)")
    const tapInput = matchMedia("(hover: none), (width < 48rem)")
    const href = trigger instanceof HTMLAnchorElement ? trigger.pathname : undefined
    const inSportsLayout = Boolean(trigger.closest("[data-sports-layout]"))
    const pendingTap = href && inSportsLayout ? sessionStorage.getItem(pendingTapKey) : null
    let hovering = false

    if (pendingTap) {
      const [destination, expiresAt] = pendingTap.split(" ")
      if (destination === href && motion.matches && Number(expiresAt) > Date.now()) scene.dataset.playing = "once"
    }

    const enter = (event: PointerEvent) => {
      if (event.pointerType === "touch" || tapInput.matches || !motion.matches) return
      hovering = true
      scene.dataset.playing = "hover"
    }
    const leave = () => { hovering = false }
    const tap = (event: MouseEvent) => {
      if (!motion.matches || (!tapInput.matches && !("pointerType" in event && event.pointerType === "touch"))) return
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      // Play in the incoming header when navigation replaces this one.
      if (href && !inSportsLayout) {
        sessionStorage.setItem(pendingTapKey, `${href} ${Date.now() + 10000}`)
        return
      }
      scene.dataset.playing = "once"
    }
    const startCycle = (event: AnimationEvent) => {
      if (scene.dataset.playing !== "once" || !(event.target instanceof Element)) return
      if (pendingTap && event.target.matches(`.${styles.ball}, .${styles.trophy}`) && sessionStorage.getItem(pendingTapKey) === pendingTap) {
        sessionStorage.removeItem(pendingTapKey)
      }
    }
    const finishCycle = (event: AnimationEvent) => {
      if (!(event.target instanceof Element) || !event.target.matches(`.${styles.ball}, .${styles.trophy}`)) return
      if (event.type === "animationend" && scene.dataset.playing === "once") delete scene.dataset.playing
      if (event.type === "animationiteration" && scene.dataset.playing === "hover" && !hovering) delete scene.dataset.playing
    }

    trigger.addEventListener("pointerenter", enter)
    trigger.addEventListener("pointerleave", leave)
    trigger.addEventListener("click", tap)
    scene.addEventListener("animationstart", startCycle)
    scene.addEventListener("animationend", finishCycle)
    scene.addEventListener("animationiteration", finishCycle)
    return () => {
      trigger.removeEventListener("pointerenter", enter)
      trigger.removeEventListener("pointerleave", leave)
      trigger.removeEventListener("click", tap)
      scene.removeEventListener("animationstart", startCycle)
      scene.removeEventListener("animationend", finishCycle)
      scene.removeEventListener("animationiteration", finishCycle)
      delete scene.dataset.playing
    }
  }, [])

  return sceneRef
}

export function CupAnimation({ besideTitle = false }: { besideTitle?: boolean }) {
  const sceneRef = useSportsAnimation()
  return (
    <span ref={sceneRef} aria-hidden="true" className={`${styles.scene} ${besideTitle ? styles.titleScene : ""}`}>
      <span className={styles.cup} />
      <span className={styles.ball} />
    </span>
  )
}

export function TrophyAnimation({ besideTitle = false }: { besideTitle?: boolean }) {
  const sceneRef = useSportsAnimation()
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
