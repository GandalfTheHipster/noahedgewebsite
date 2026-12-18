import { getOlympicTeamRankings } from "./team-rankings"
import { getAllTimeOlympicAthletes, getAllTimeOlympicChampions } from "./all-time"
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
  "kyle-taplin-titles",
  "mario-kart",
  "drinking",
  "team-rankings",
  "individual-bowling",
  "team-bowling",
  "pool",
  "cooking",
] as const

export type SpotlightFact = {
  id: (typeof spotlightOrder)[number]
  subject: string
  image: string
  portrait?: boolean
  portraitOverlay?: boolean
  portraitBackground?: string
  photo?: { src: string; caption: string; position?: string }
  emoji?: string
  label: string
  value?: string
  headline: string
  detail: string
  href: string
}

const editions = [OLYMPICS_2026_DATA, OLYMPICS_2023_DATA, OLYMPICS_2021_DATA]

const bowling2026 = OLYMPICS_2026_DATA.events.find(event => event.id === "wii-bowling")

function subjectDetails(
  subject: string,
  year?: string,
): Pick<SpotlightFact, "subject" | "image" | "portrait" | "portraitBackground"> {
  const profile = BAPE_PROFILES.find(person => `${person.firstName} ${person.lastName}` === subject)
  if (profile) {
    const team = year === "2026"
      ? Object.entries(bowling2026?.bowlingScores ?? {}).find(([, scores]) => Object.hasOwn(scores, subject))?.[0]
      : undefined
    return {
      subject,
      image: getBapeProfileAvatar(profile, year),
      portrait: true,
      portraitBackground: team ? OLYMPICS_2026_TEAM_PHOTOS[team] : undefined,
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
  const group = groups.find(group => group.title.includes(event))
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
      portraitBackground: leaders[0].name === "Jack Coleman"
        ? "https://lh3.googleusercontent.com/d/1pp1SodFzMYOt02rkiM3tVzA0Wdg-IbEM"
        : undefined,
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
      photo: {
        src: "https://lh3.googleusercontent.com/d/14p_wpzFDAjQXpZ26PNutCnw1PERuJty0",
        caption: "2026 Drinking",
        position: "50% 35%",
      },
      label: "2026 · Drinking",
      headline: "A Valiant Drinking Defeat",
      detail: `After winning the individual event in 2021 and 2023, Kvrgic posted the highest individual contribution in 2026, scoring ${contribution.toFixed(1)} for bronze medallists Mongolia.`,
      ...eventLink("2026", "drinking", "Drinking"),
    })
  }

  const bowling = bowling2026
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
      photo: {
        src: "https://lh3.googleusercontent.com/d/1MVatSq1p-1J6sng5_8WEJPaQHKEjyxKW",
        caption: "2026 Mario Kart",
        position: "50% 34%",
      },
      label: "2026 · Mario Kart",
      value: `+${margin} ${margin === 1 ? "point" : "points"}`,
      headline: `${gold} edged ${silver} for Mario Kart gold`,
      detail: `${gold} took gold with ${first} points, just ahead of ${silver} on ${second}. ${bronze} finished on ${third}, putting the entire podium within ${first - third} points.`,
      ...eventLink("2026", "mario-kart", "Mario Kart"),
    })
  }

  const mostSilver = Math.max(...athletes.map(athlete => athlete.silver))
  const mostBronze = Math.max(...athletes.map(athlete => athlete.bronze))
  const doubleRecord = athletes.find(athlete => athlete.silver === mostSilver && athlete.bronze === mostBronze)
  if (doubleRecord) {
    facts.push({
      ...subjectDetails(doubleRecord.name),
      portraitBackground: doubleRecord.name === "Thomas Dempsey"
        ? "https://lh3.googleusercontent.com/d/1cZ5ro1k3T8gnyNsnhEHICWP7wp8fhBMG"
        : undefined,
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
    const teamPhoto = OLYMPICS_2026_TEAM_PHOTOS[topBowlingTeam.team]
    facts.push({
      ...subjectDetails(topBowlingTeam.team, "2026"),
      id: "team-bowling",
      photo: teamPhoto ? {
        src: teamPhoto,
        caption: `${topBowlingTeam.team} · 2026 Bape Olympics`,
        position: "50% 30%",
      } : undefined,
      label: "2026 · Wii Bowling",
      value: `+${margin} pins`,
      headline: `${topBowlingTeam.team} won Wii Bowling by ${margin} pins`,
      detail: `The four-player team total reached ${topBowlingTeam.total}, compared with ${nextBowlingTeam.total} for silver medallists ${nextBowlingTeam.team}.`,
      ...eventLink("2026", "wii-bowling", "Wii Bowling"),
    })
  }

  const taplin = getAllTimeOlympicChampions().find(champion => champion.name === "Kyle Taplin")
  if (taplin && taplin.championships === editions.length) {
    const winningTeams = new Intl.ListFormat("en-AU").format(
      taplin.wins.map(({ country, year }) => `${country} in ${year}`),
    )
    facts.push({
      ...subjectDetails(taplin.name, taplin.wins.at(-1)?.year),
      id: "kyle-taplin-titles",
      emoji: "🏆",
      label: "All-time title rankings",
      value: `${taplin.championships} for ${editions.length}`,
      headline: `${taplin.name} has won every Bape Olympics team title`,
      detail: `He won with ${winningTeams}, taking the overall title with a different team each time.`,
      href: "/bape/olympics/stats/titles",
    })
  }

  const archiveStories = [
    {
      subject: "Noah Edge", year: "2026", event: "Beer Pong", id: "beer-pong",
      headline: "Double Trouble",
      detail: "Noah Edge reached the 2026 Beer Pong final with both of his pairs, winning gold and silver for South Africa.",
    },
    {
      subject: "Scotland", year: "2026", event: "Pickleball", id: "pickleball-division-1", value: "2 of 2",
      headline: "Scotland won both pickleball divisions",
      detail: "Elvin Lamprecht and Jack Coleman beat Mongolia in Division 1. Kyle Taplin and Steven Aldrin beat Estonia in Division 2.",
    },
    {
      subject: "Elvin Lamprecht", year: "2023", event: "Pool", id: "pool",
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
    value: "value" in story ? story.value : undefined,
    headline: story.headline,
    detail: story.detail,
    ...eventLink(story.year, story.id, story.event),
  }))]

  return cards.sort((a, b) => spotlightOrder.indexOf(a.id) - spotlightOrder.indexOf(b.id))
}
