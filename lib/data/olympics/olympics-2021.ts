import type { OlympicPageData } from "@/lib/data/olympics/olympics-template"

export const OLYMPICS_2021_ROSTER_PHOTO = {
  src: "https://lh3.googleusercontent.com/d/1_e2sFrmJP01T7N1RymaHMFQbH1UFHaUE",
  width: 1600,
  height: 1066,
}

// Horizontal bounds and vertical center in pixels on the shared roster photo.
export const OLYMPICS_2021_TEAM_PHOTO_CROPS: Readonly<Partial<Record<string, {
  left: number
  right: number
  centerY: number
}>>> = {
  "Cote d'Ivoire": { left: 26, right: 600, centerY: 530 },
  Yugoslavia: { left: 600, right: 1018, centerY: 495 },
  Germany: { left: 1018, right: 1590, centerY: 500 },
}

export const OLYMPICS_2021_CHESS_PHOTO = "https://lh3.googleusercontent.com/d/15vYgrbW5eEMhr9I9Cj6lFG9DnYexs-kw"

const archivePhotoIds = [
  "1t5RepqBFsSI-ehruz1PxGFIsJn2vUnf1",
  "1Uu099qHi0GTdxffr7pPoWMGNlj_ONtsl",
  "1-VTWI6yZlidj9CzGCCWtoUld7jPl8kxk",
  "1J1bygYe7Mtystk3Bl-a1lEJMUfmlQxY7",
  "1CsM2SLnhJt7tQvAReJa45nVbNFlKlxK4",
  "1KnqDZJcesLxC57DSxWahrD-zcUxtwEXQ",
  "1G7uLZcsQhT_Hd6K_qougKs0ZkTCrBRrC",
  "1APZsU4dxWikiDTXsgBtw_QkRBGB4l_E7",
  "1MFUG7z5xl0NXaxEXtf27uPaOdpf8NqO-",
  "1Gx8yh399LNrQNYhKWYRpDCZmCiz33ET4",
  "1TXwF8QI4RMY8_r2_t1ElvDmqNnJjvEXN",
  "1erCuzhQ3l0-q9M2pa_HOH-kJyn6_wSOI",
  "1r_UVmKXzVQZyfiRGqbMkIEyheo0Cth_a",
  "1RJBQihEaHzdfK-M4CVBH3GOzTnrcXb-x",
  "1Bs2_mORM7pjSGmRWZopHtOO_Ig4a6GOo",
  "1QJWzzQh-WZB3E4CxAzGpIp86Rn-hH6_P",
  "1rHLaEqVUlm5OnhIe97_-jvOHriBMqJ3M",
  "1b0yXIJOYFNGpxFY948cuw75ufO-SiBAE",
]

export const OLYMPICS_2021_DATA: OlympicPageData = {
  title: "Bape Olympics 2021",
  date: "2021",
  location: "Rockingham",
  imageOfTheDay: OLYMPICS_2021_ROSTER_PHOTO.src,
  images: [
    {
      src: OLYMPICS_2021_ROSTER_PHOTO.src,
      caption: "The Rosters 2021",
    },
    {
      src: OLYMPICS_2021_CHESS_PHOTO,
      caption: "The 2021 chess competition",
    },
    {
      src: "https://lh3.googleusercontent.com/d/1t7y_5Dezswc-WtRDi7MJqLj0l5Z7ojog",
      caption: "Aleksa looks scared for his life",
    },
    ...archivePhotoIds.map((id) => ({ src: `https://lh3.googleusercontent.com/d/${id}` })),
  ],
  highlights: [
    {
      title: "Priyen claims FIFA Singles",
      description:
        "Priyen Moodley won FIFA Singles with Manchester United, after some roster editing shenanigans. Still an all-time dark horse victory.",
      imageSrc: "https://lh3.googleusercontent.com/d/1UAVys2Ke_hlWdOnecscP15iy86aM7GFU",
    },
    {
      title: "Culinary Chocolate Fizzer Crime",
      description:
        "Noah attempted to innovate on the second morning with a chocolate milk and fizzer breakfast, much to everyone's digust.",
      imageSrc: "https://lh3.googleusercontent.com/d/1vMFitx0D0qRVzFQO9EDDBZIcXjdcMGGf",
    },
    {
      title: "The Most Devious Lick",
      description:
        "Tom and Daniel violated Priyen's wardrobe and pulled off the most devious lick of 2021, wearing ALL his clothes.",
      imageSrc: "https://lh3.googleusercontent.com/d/1T4AOdSu6dOVwuzTV-6v_B0sJLbbuscB-",
    },
  ],
  description:
    "The 2021 Bape Olympics featured FIFA, pool, drinking, basketball, indoor soccer, handball, table tennis, chess, and trivia events.",

  host: "12 Seagate St, Safety Bay",
  mvp: "Jack Coleman",
  winner: "Cote d'Ivoire",
  captains: {
    "Cote d'Ivoire": "Andrew Turnbull",
    Yugoslavia: "Aleksa Kvrgic",
    Germany: "Noah Edge",
  },

  // Each podium placement counts once for its country, including doubles and team events.
  medalTable: [
    {
      name: "Cote d'Ivoire",
      gold: 5,
      silver: 2,
      bronze: 5,
      pts: 24,
    },
    {
      name: "Yugoslavia",
      gold: 4,
      silver: 3,
      bronze: 3,
      pts: 21,
    },
    {
      name: "Germany",
      gold: 2,
      silver: 6,
      bronze: 3,
      pts: 21,
    },
  ],

  events: [
    {
      id: "fifa-singles",
      name: "FIFA Singles",
      emoji: "🏟️",
      status: "completed",
      winner: "Priyen Moodley",
      gold: ["Priyen Moodley"],
      silver: ["Andrew Turnbull"],
      bronze: ["Jack Coleman"],
    },
    {
      id: "fifa-doubles",
      name: "FIFA Doubles",
      emoji: "🏟️",
      status: "completed",
      winner: "Cote d'Ivoire",
      gold: ["Jack Coleman", "Andrew Turnbull"],
      silver: ["Noah Edge", "Daniel Morrell"],
      bronze: ["Priyen Moodley", "Aleksa Kvrgic"],
    },
    {
      id: "pool",
      name: "Pool",
      emoji: "🎱",
      status: "completed",
      winner: "Elvin Lamprecht",
      gold: ["Elvin Lamprecht"],
      silver: ["Daniel Morrell"],
      bronze: ["Kyle Taplin"],
    },
    {
      id: "drinking",
      name: "Drinking",
      emoji: "🍻",
      status: "completed",
      winner: "Yugoslavia",
      gold: ["Aleksa Kvrgic", "Thomas Dempsey", "Priyen Moodley", "Joseph Hart"],
      silver: ["Noah Edge", "Daniel Morrell", "Todd Williams", "Elvin Lamprecht"],
      bronze: ["Jack Coleman", "Kyle Taplin", "Andrew Turnbull", "Lucas Cinquina"],
    },
    {
      id: "basketball",
      name: "Basketball",
      emoji: "🏀",
      status: "completed",
      winner: "Yugoslavia",
      gold: ["Aleksa Kvrgic", "Thomas Dempsey", "Priyen Moodley", "Joseph Hart"],
      silver: ["Noah Edge", "Daniel Morrell", "Todd Williams", "Elvin Lamprecht"],
      bronze: ["Jack Coleman", "Kyle Taplin", "Andrew Turnbull", "Lucas Cinquina"],
    },
    {
      id: "indoor-soccer",
      name: "Indoor Soccer",
      emoji: "⚽️",
      status: "completed",
      winner: "Cote d'Ivoire",
      gold: ["Jack Coleman", "Kyle Taplin", "Andrew Turnbull", "Lucas Cinquina"],
      silver: ["Aleksa Kvrgic", "Thomas Dempsey", "Priyen Moodley", "Joseph Hart"],
      bronze: ["Noah Edge", "Daniel Morrell", "Todd Williams", "Elvin Lamprecht"],
    },
    {
      id: "handball",
      name: "Handball",
      emoji: "🎾",
      status: "completed",
      winner: "Daniel Morrell",
      gold: ["Daniel Morrell"],
      silver: ["Jack Coleman"],
      bronze: ["Andrew Turnbull"],
    },
    {
      id: "table-tennis",
      name: "Table Tennis",
      emoji: "🏓",
      status: "completed",
      winner: "Cote d'Ivoire",
      gold: ["Jack Coleman"],
      silver: ["Aleksa Kvrgic"],
      bronze: ["Todd Williams"],
    },
    {
      id: "chess",
      name: "Chess",
      emoji: "♟️",
      status: "completed",
      winner: "Jack Coleman",
      gold: ["Jack Coleman"],
      silver: ["Todd Williams"],
      bronze: ["Aleksa Kvrgic"],
    },
    {
      id: "individual-drinker",
      name: "Individual Drinker",
      emoji: "🍺",
      status: "completed",
      winner: "Aleksa Kvrgic",
      gold: ["Aleksa Kvrgic"],
      silver: ["Noah Edge"],
      bronze: ["Thomas Dempsey"],
    },
    {
      id: "trivia",
      name: "Trivia",
      emoji: "🙋‍♂️",
      status: "completed",
      winner: "Cote d'Ivoire",
      gold: ["Andrew Turnbull", "Jack Coleman", "Kyle Taplin", "Lucas Cinquina"],
      silver: ["Aleksa Kvrgic", "Thomas Dempsey", "Priyen Moodley", "Joseph Hart"],
      bronze: ["Noah Edge", "Daniel Morrell", "Todd Williams", "Elvin Lamprecht"],
    },
  ],
}
