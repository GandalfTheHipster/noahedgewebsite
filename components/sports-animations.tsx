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
    const pendingTap = href && (inSportsLayout || href === "/") ? sessionStorage.getItem(pendingTapKey) : null
    const animationTargets = `.${styles.ball}, .${styles.trophy}, .${styles.portraitArm}`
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
      if (href && (href === "/" ? window.location.pathname !== href : !inSportsLayout)) {
        sessionStorage.setItem(pendingTapKey, `${href} ${Date.now() + 10000}`)
        return
      }
      scene.dataset.playing = "once"
    }
    const startCycle = (event: AnimationEvent) => {
      if (scene.dataset.playing !== "once" || !(event.target instanceof Element)) return
      if (pendingTap && event.target.matches(animationTargets) && sessionStorage.getItem(pendingTapKey) === pendingTap) {
        sessionStorage.removeItem(pendingTapKey)
      }
    }
    const finishCycle = (event: AnimationEvent) => {
      if (!(event.target instanceof Element) || !event.target.matches(animationTargets)) return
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

export function PortraitAnimation() {
  const sceneRef = useSportsAnimation()

  return (
    <span ref={sceneRef} aria-hidden="true" className={styles.portraitScene}>
      <svg viewBox="0 0 32 28" className={styles.portraitFigure}>
        <path fill="#25252b" d="M2 27v-2c0-4 4-6 9-7h4c5 1 9 3 9 7v2Z" />
        <path fill="#d7906a" d="M10 16h6v4c-1 2-5 2-6 0Z" />
        <g className={styles.portraitHead}>
          <path fill="#efb18d" d="M6 9c0-4 3-6 7-6s7 2 7 6v4c0 5-3 7-7 7s-7-3-7-7Z" />
          <path fill="#4d3429" d="M6 13C3 10 4 5 8 4L7 1l4 2 3-3 1 2 4-1-1 2c4 1 5 6 2 9l-1-4c-3 0-5-1-7-2-1 2-3 3-5 3Z" />
          <path stroke="#4d3429" strokeLinecap="round" strokeWidth="1.25" d="M10 12h.2m5.6 0h.2" />
          <path fill="#fff8f2" d="M10 15h6c-.6 2.6-4.9 3.2-6 0Z" />
          <path stroke="#fff8f2" strokeLinecap="round" d="M6.5 14v2m13-2v2" />
        </g>
        <g className={styles.portraitArm}>
          <path fill="none" stroke="#25252b" strokeLinecap="round" strokeWidth="4.5" d="m19 22 4 2" />
          <path fill="none" stroke="#efb18d" strokeLinecap="round" strokeWidth="3.5" d="m23 24 4-5" />
          <path fill="#efb18d" stroke="#9e5b42" strokeWidth=".65" strokeLinejoin="round" d="M25 20c-1-1-2-3-1-4l1-2v-2c0-1.6 2-1.6 2.2 0l.2 2.3H30c1.2 0 1.5 1 1 2l-1 2.9c-.3.8-1 1.2-2 1.2Z" />
        </g>
      </svg>
    </span>
  )
}

export function CupAnimation({ besideTitle = false }: { besideTitle?: boolean }) {
  const sceneRef = useSportsAnimation()
  return (
    <span ref={sceneRef} aria-hidden="true" className={`${styles.scene} ${besideTitle ? styles.titleScene : ""}`}>
      <svg className={styles.cup} viewBox="0 0 16 16">
        <ellipse cx="8" cy="3.25" rx="7.2" ry="2.45" fill="#741926" stroke="#ffd7d7" strokeWidth="0.8" />
      </svg>
      <span className={styles.ball} />
      <svg className={styles.cupFront} viewBox="0 0 16 16">
        <path fill="#dc3444" d="M.8 3.25C.8 6.5 15.2 6.5 15.2 3.25L13 14.1c-.5 1.6-9.5 1.6-10 0Z" />
        <path fill="#f45a63" d="M2.3 5c1 .4 2.1.6 3.5.7l.6 9.5c-1-.1-1.8-.2-2.2-.5Z" />
        <path fill="none" stroke="#a92233" strokeWidth=".65" d="M2.6 12c2 1.2 8.8 1.2 10.8 0" />
        <path fill="none" stroke="#ffd7d7" strokeWidth=".8" strokeLinecap="round" d="M.8 3.25c0 3.27 14.4 3.27 14.4 0" />
      </svg>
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
