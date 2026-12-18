import { getOlympicTeamRankings } from "./team-rankings"
import { getAllTimeOlympicAthletes } from "./all-time"
import { BAPE_PROFILES, getBapeProfileAvatar } from "@/lib/data/BapeProfiles"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { photoDays2023 } from "./2023-images"
import { dayTwoPhotoGroups2026 } from "./2026-day-two-images"
import { dayThreePhotoGroups2026 } from "./2026-day-three-images"
import { OLYMPICS_2021_DATA } from "./olympics-2021"
import { OLYMPICS_2023_DATA, OLYMPICS_2023_KAZAKHSTAN_PHOTO } from "./olympics-2023"
import { OLYMPICS_2026_DATA, OLYMPICS_2026_TEAM_PHOTOS } from "./olympics-2026"

const spotlightOrder = [
  "widest-win",
  "beer-pong",
  "medal-lead",
  "silver-and-bronze",
  "pickleball-division-1",
  "team-bowling",
  "mario-kart",
  "drinking",
  "team-rankings",
  "individual-bowling",
  "fifa-singles",
  "pool",
  "cooking",
] as const

export type SpotlightFact = {
  id: (typeof spotlightOrder)[number]
  subject: string
  image: string
  lineupPhoto?: string
  portrait?: boolean
  portraitOverlay?: boolean
  lineup?: { name: string; image: string; score: number; id: string }[]
  photo?: { src: string; caption: string; position?: string }
  emoji?: string
  label: string
  value: string
  headline: string
  detail: string
  href: string
}

const editions = [OLYMPICS_2026_DATA, OLYMPICS_2023_DATA, OLYMPICS_2021_DATA]

function subjectDetails(subject: string, year?: string): Pick<SpotlightFact, "subject" | "image" | "portrait"> {
  const profile = BAPE_PROFILES.find(person => `${person.firstName} ${person.lastName}` === subject)
  if (profile) {
    return {
      subject,
      image: getBapeProfileAvatar(profile, year),
      portrait: true,
    }
  }

  const teamPhoto = year === "2026"
    ? OLYMPICS_2026_TEAM_PHOTOS[subject]
    : subject === "Kazakhstan" && year === "2023" ? OLYMPICS_2023_KAZAKHSTAN_PHOTO : undefined
  return {
    subject,
    image: teamPhoto ?? "",
  }
}

function eventLink(year: string, id: string, name: string) {
  const event = editions.find(edition => edition.date === year)?.events.find(event => event.name === name)
  return {
    emoji: event?.emoji,
    href: `/bape/olympics/${year}/${year === "2026" ? "medaltable" : "events"}#event-${id}`,
  }
}

function spotlightPhoto(year: string, event: string): SpotlightFact["photo"] {
  if (year === "2026" && event === "Beer Pong") {
    return { src: BEERPONG_2025_26_ARCHIVE.photo, caption: "Beer Pong League archive", position: "50% 64%" }
  }

  if (year === "2026" && event === "Pickleball") {
    return {
      src: "https://lh3.googleusercontent.com/d/1LXx5_YitQ8JMzNPVknPvLBnQgnQE42j8",
      caption: "Scotland · 2026 Pickleball",
      position: "49% 56%",
    }
  }

  if (year === "2023" && event === "Pool") {
    return {
      src: "https://lh3.googleusercontent.com/d/1tV7mLmMEUtKMLQZyLqpl_BlfWbrnI19U",
      caption: "Elvin Lamprecht",
      position: "50% 15%",
    }
  }

  const groups = year === "2023"
    ? photoDays2023.flatMap(day => day.photoGroups)
    : year === "2026" ? [...dayTwoPhotoGroups2026, ...dayThreePhotoGroups2026] : []
  const group = groups.find(group => group.title.includes(event === "FIFA Singles" ? "FIFA Singles & Doubles" : event))
  const photo = group?.images[1] ?? group?.images[0]

  if (photo) return { src: photo.src, caption: `${event} · ${year} archive` }

}

export function getSpotlightFacts(): SpotlightFact[] {
  const facts: SpotlightFact[] = []
  const athletes = getAllTimeOlympicAthletes()
  const mostMedals = Math.max(0, ...athletes.map(athlete => athlete.medals))
  const leaders = athletes.filter(athlete => athlete.medals === mostMedals)
  if (leaders.length) {
    const names = new Intl.ListFormat("en-AU").format(leaders.map(athlete => athlete.name))
    facts.push({
      ...subjectDetails(leaders[0].name),
      id: "medal-lead",
      emoji: "🏅",
      label: "All-time medals",
      value: String(mostMedals),
      headline: leaders.length === 1 ? `${names} has the most medals` : `${names} share the medal lead`,
      detail: leaders.map(({ name, gold, silver, bronze }) =>
        `${name} has ${gold} gold, ${silver} silver and ${bronze} bronze.`,
      ).join(" "),
      href: "/bape/olympics/stats",
    })
  }

  const drinking = OLYMPICS_2026_DATA.events.find(event => event.id === "drinking")
  const contribution = drinking?.drinkingContributions?.["Aleksa Kvrgic"]
  if (contribution != null) {
    facts.push({
      ...subjectDetails("Aleksa Kvrgic", "2026"),
      id: "drinking",
      label: "2026 · Drinking",
      value: contribution.toFixed(1),
      headline: "Aleksa Kvrgic led the 2026 Drinking standings",
      detail: `After winning the individual event in 2021 and 2023, Kvrgic posted the highest individual contribution in 2026, scoring ${contribution.toFixed(1)} for bronze medallists Mongolia.`,
      ...eventLink("2026", "drinking", "Drinking"),
    })
  }

  const bowling = OLYMPICS_2026_DATA.events.find(event => event.id === "wii-bowling")
  const scores = Object.values(bowling?.bowlingScores ?? {}).flatMap(team => Object.entries(team))
  scores.sort(([, a], [, b]) => b - a)
  const [best, secondBest] = scores
  if (best && secondBest && best[1] > secondBest[1]) {
    facts.push({
      ...subjectDetails(best[0], "2026"),
      id: "individual-bowling",
      label: "2026 · Wii Bowling",
      value: String(best[1]),
      headline: `${best[0]} led Wii Bowling and won Two Square`,
      detail: `${best[0]} finished ${best[1] - secondBest[1]} pins ahead of ${secondBest[0]}, the next-highest scorer.`,
      ...eventLink("2026", "wii-bowling", "Wii Bowling"),
    })
  }

  const marioKart = OLYMPICS_2026_DATA.events.find(event => event.id === "mario-kart")
  const gold = marioKart?.gold?.[0]
  const silver = marioKart?.silver?.[0]
  const bronze = marioKart?.bronze?.[0]
  const first = gold ? marioKart?.points?.[gold] : null
  const second = silver ? marioKart?.points?.[silver] : null
  const third = bronze ? marioKart?.points?.[bronze] : null
  if (first != null && second != null && third != null && first > second) {
    const margin = first - second
    facts.push({
      ...subjectDetails(gold ?? "", "2026"),
      id: "mario-kart",
      label: "2026 · Mario Kart",
      value: String(margin),
      headline: `${gold} won Mario Kart by ${margin} ${margin === 1 ? "point" : "points"}`,
      detail: `${gold} scored ${first}, ahead of ${silver} on ${second} and ${bronze} on ${third}. Just ${first - third} points separated the podium.`,
      ...eventLink("2026", "mario-kart", "Mario Kart"),
    })
  }

  const mostSilver = Math.max(...athletes.map(athlete => athlete.silver))
  const mostBronze = Math.max(...athletes.map(athlete => athlete.bronze))
  const doubleRecord = athletes.find(athlete => athlete.silver === mostSilver && athlete.bronze === mostBronze)
  if (doubleRecord) {
    facts.push({
      ...subjectDetails(doubleRecord.name),
      id: "silver-and-bronze",
      emoji: "🥈🥉",
      label: "All-time medals",
      value: `${mostSilver} silver · ${mostBronze} bronze`,
      headline: `${doubleRecord.name} leads the silver and bronze medal counts`,
      detail: `Across the 2021, 2023 and 2026 Games, ${doubleRecord.name} earned ${mostSilver + mostBronze} silver and bronze medals combined.`,
      href: "/bape/olympics/stats",
    })
  }

  const titleMargins = editions.flatMap(edition => {
    const [winner, runnerUp] = [...edition.medalTable].sort((a, b) => b.pts - a.pts)
    if (!winner || !runnerUp || winner.pts <= runnerUp.pts) return []
    return [{ edition, winner, runnerUp, margin: winner.pts - runnerUp.pts }]
  }).sort((a, b) => b.margin - a.margin)
  const widestWin = titleMargins[0]
  if (widestWin) {
    const { edition, winner, runnerUp, margin } = widestWin
    facts.push({
      ...subjectDetails(winner.name, edition.date),
      id: "widest-win",
      emoji: "🏆",
      label: `${edition.date} · Team standings`,
      value: `+${margin} points`,
      headline: `${winner.name} won by the widest margin in Bape Olympics history`,
      detail: `${winner.name} finished on ${winner.pts} points, ahead of ${runnerUp.name} on ${runnerUp.pts}. The winning margins in 2021 and 2023 were three and four points respectively.`,
      href: `/bape/olympics/${edition.date}/medaltable`,
    })
  }

  const teams = getOlympicTeamRankings()
  const lowest = teams.at(-1)
  if (lowest?.name === "South Africa") {
    const index = lowest.averageIndex.toFixed(1)
    const year = lowest.results[0]?.year
    facts.push({
      ...subjectDetails(lowest.name, year),
      id: "team-rankings",
      emoji: "📉",
      label: "All-time team rankings",
      value: `${index}%`,
      headline: "South Africa ranks last in all-time team performance",
      detail: `South Africa finished ${teams.length}th of ${teams.length} teams with a performance index of ${index}, equivalent to ${index}% of an even share of the medal-table points.`,
      href: "/bape/olympics/stats/teams",
    })
  }

  const bowlingTotals = Object.entries(bowling?.bowlingScores ?? {})
    .map(([team, scores]) => ({ team, total: Object.values(scores).reduce((sum, score) => sum + score, 0) }))
    .sort((a, b) => b.total - a.total)
  const [topBowlingTeam, nextBowlingTeam] = bowlingTotals
  if (topBowlingTeam && nextBowlingTeam && bowling?.gold?.includes(topBowlingTeam.team)) {
    const margin = topBowlingTeam.total - nextBowlingTeam.total
    const lineup = Object.entries(bowling.bowlingScores?.[topBowlingTeam.team] ?? {})
      .sort(([, a], [, b]) => b - a)
      .flatMap(([name, score]) => {
        const profile = BAPE_PROFILES.find(person => `${person.firstName} ${person.lastName}` === name)
        return profile ? [{ name, image: getBapeProfileAvatar(profile, "2026"), score, id: String(profile.bapeID) }] : []
      })
    facts.push({
      id: "team-bowling",
      subject: topBowlingTeam.team,
      image: "",
      lineupPhoto: topBowlingTeam.team === "Estonia"
        ? "https://lh3.googleusercontent.com/d/1vLYuBWfbyyi4PuTb4qaNzI4xfYzqUYhm"
        : undefined,
      lineup,
      label: "2026 · Wii Bowling",
      value: `+${margin} pins`,
      headline: `${topBowlingTeam.team} won Wii Bowling by ${margin} pins`,
      detail: `The four-player team total reached ${topBowlingTeam.total}, compared with ${nextBowlingTeam.total} for silver medallists ${nextBowlingTeam.team}.`,
      ...eventLink("2026", "wii-bowling", "Wii Bowling"),
    })
  }

  const archiveStories = [
    {
      subject: "Noah Edge", year: "2026", event: "Beer Pong", id: "beer-pong", value: "Gold + silver",
      headline: "Double Trouble",
      detail: "Noah Edge reached the 2026 Beer Pong final with both of his pairs, winning gold and silver for South Africa.",
    },
    {
      subject: "Andrew Turnbull", year: "2023", event: "FIFA Singles", id: "fifa-singles", value: "Silver → gold",
      headline: "Andrew Turnbull converted FIFA silver into gold",
      detail: "Priyen Moodley took gold ahead of Turnbull in 2021. Two years later, Turnbull won the event with Brady Swift in second.",
    },
    {
      subject: "Scotland", year: "2026", event: "Pickleball", id: "pickleball-division-1", value: "2 of 2",
      headline: "Scotland won both pickleball divisions",
      detail: "Elvin Lamprecht and Jack Coleman beat Mongolia in Division 1. Kyle Taplin and Steven Aldrin beat Estonia in Division 2.",
    },
    {
      subject: "Elvin Lamprecht", year: "2023", event: "Pool", id: "pool", value: "2 editions",
      headline: "Elvin Lamprecht won individual and team gold in pool",
      detail: "He won the individual event in 2021, then shared the 2023 gold with Aleksa Kvrgic, Brady Swift and Kyle Taplin.",
    },
    {
      subject: "Scotland", year: "2026", event: "Cooking", id: "cooking", value: "+20 points",
      headline: "Scotland: Cooking Domination",
      detail: "Scotland’s bánh chưng scored 85 against 65 for Mongolia’s tacos on the second night of judging. Scotland took the overall cooking title.",
    },
  ] as const

  const cards: SpotlightFact[] = [...facts, ...archiveStories.map(story => ({
    ...subjectDetails(story.event === "Cooking" ? "Steven Aldrin" : story.subject, story.year),
    id: story.id,
    subject: story.subject,
    photo: spotlightPhoto(story.year, story.event),
    portraitOverlay: story.headline === "Double Trouble",
    label: `${story.year} · ${story.event}`,
    value: story.value,
    headline: story.headline,
    detail: story.detail,
    ...eventLink(story.year, story.id, story.event),
  }))]

  return cards.sort((a, b) => spotlightOrder.indexOf(a.id) - spotlightOrder.indexOf(b.id))
}
