import styles from "./site-nav.module.css"

export function CupAnimation({ autoplay = false }: { autoplay?: boolean }) {
  return (
    <span aria-hidden="true" className={`${styles.scene} ${autoplay ? styles.autoplay : ""}`}>
      <span className={styles.cup} />
      <span className={styles.ball} />
    </span>
  )
}

export function TrophyAnimation({ autoplay = false }: { autoplay?: boolean }) {
  return (
    <span aria-hidden="true" className={`${styles.trophyScene} ${autoplay ? styles.autoplay : ""}`}>
      <span className={styles.trophy} />
      <span className={styles.sparkle}>✦</span>
      <span className={styles.sparkle}>✦</span>
      <span className={styles.sparkle}>✦</span>
      <span className={styles.sparkle}>✦</span>
      <span className={styles.sparkle}>✦</span>
    </span>
  )
}
