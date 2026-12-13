import type { OlympicPageData } from "@/lib/data/olympics/olympics-template"

const rosterPhoto = "https://lh3.googleusercontent.com/d/1_e2sFrmJP01T7N1RymaHMFQbH1UFHaUE"

export const OLYMPICS_2021_CHESS_PHOTO = "https://lh3.googleusercontent.com/d/15vYgrbW5eEMhr9I9Cj6lFG9DnYexs-kw"

export const OLYMPICS_2021_DATA: OlympicPageData = {
  title: "Bape Olympics 2021",
  date: "2021",
  location: "Rockingham",
  imageOfTheDay: rosterPhoto,
  // Add image links for the Images page here.
  images: [
    {
      src: rosterPhoto,
      caption: "The Rosters 2021",
    },
    {
      src: OLYMPICS_2021_CHESS_PHOTO,
      caption: "The 2021 chess competition",
    },
    {
      src: "https://i.postimg.cc/qgHVK5z5/FD22329F-10EA-4BF6-B4BA-5C1A196A87B5-1-105-c.jpg",
      caption: "Aleksa looks scared for his life",
    },
    {
      src: "https://lh3.googleusercontent.com/d/1lhqGL3nwTI64sR36jnXycOYRj84gxNle",
      caption: "The drinks tallies across the weekend",
    },
  ],
  highlights: [
    {
      title: "Priyen claims FIFA Singles",
      description:
        "Priyen Moodley won FIFA Singles with Manchester United, after some roster editing shenanigans. Still an all-time dark horse victory.",
      imageSrc: "https://i.postimg.cc/SRjT2JhS/Screenshot-2026-06-27-at-1-45-41-pm.png",
    },
    {
      title: "Culinary Chocolate Fizzer Crime",
      description:
        "Noah attempted to innovate on the second morning with a chocolate milk and fizzer breakfast, much to everyone's digust.",
      imageSrc: "https://i.postimg.cc/V6fHwKZC/Screenshot-2026-06-27-at-1-49-15-pm.png",
    },
    {
      title: "The Most Devious Lick",
      description:
        "Tom and Daniel violated Priyen's wardrobe and pulled off the most devious lick of 2021, wearing ALL his clothes.",
      imageSrc: "https://i.postimg.cc/vHfjWxnF/Screenshot-2026-06-27-at-1-52-21-pm.png",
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
