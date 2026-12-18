import type { OlympicPageData } from "@/lib/data/olympics/olympics-template"
import { photoDays2023 } from "./2023-images"

const hotel = "Comfort Inn & Suites Goodearth"

const teamsPhoto = "https://lh3.googleusercontent.com/d/1FW3jidZiK2yC5sh5KNSmlrG5_7oc472U"

const trophyPhoto = "https://lh3.googleusercontent.com/d/1AStturEnifPoAVoUsXuCtU4i36QGF4W-"

export const OLYMPICS_2023_KAZAKHSTAN_PHOTO = "https://lh3.googleusercontent.com/d/12CvB7IDPNaDQ2lcv4LjTPy7P4hCgqHvN"
export const OLYMPICS_2023_BASKETBALL_PHOTO = "https://lh3.googleusercontent.com/d/1ArwurKTozGTgHpRQ6Paf81dzWflDY2QC"

export const OLYMPICS_2023_TEAM_PHOTOS: Readonly<Partial<Record<string, string>>> = {
  Kazakhstan: OLYMPICS_2023_KAZAKHSTAN_PHOTO,
  "South Korea": "https://lh3.googleusercontent.com/d/1yLH80lphD3rYQtWVYlsXHfMoRswjT3r6",
}

export const OLYMPICS_2023_DATA: OlympicPageData = {
  title: "Bape Olympics 2023",
  date: "2023",
  location: "Perth CBD",
  startDate: "November 24th – 27th 2023",
  calendar: [
    {
      date: "2023-11-24",
      label: "Friday, 24 November",
      items: [
        { name: "Team Rallies", time: "10:30 am–12 pm", location: "Noah’s House" },
        { name: "Opening Ceremony 🎉", time: "2:30–3:30 pm", location: hotel },
        { name: "🇳🇴 Cooking – Norway", time: "4:30–6 pm", location: hotel },
        { eventId: "trivia", time: "6–7 pm", location: hotel },
        { eventId: "fifa-singles", time: "7–10:30 pm", location: hotel },
        { eventId: "fifa-doubles", time: "10:30 pm–1 am", location: hotel },
      ],
    },
    {
      date: "2023-11-25",
      label: "Saturday, 25 November",
      items: [
        { eventId: "basketball", time: "12:30–2 pm", location: "Lords Recreation" },
        { eventId: "futsal", time: "2–3:30 pm", location: "Lords Recreation" },
        { name: "🇰🇿 Cooking – Kazakhstan", time: "4:30–6 pm", location: hotel },
        { eventId: "pool", time: "7:30–9 pm", location: "Pot Black Northbridge" },
        { eventId: "darts", time: "9:30–11:30 pm", location: "Flight Club" },
      ],
    },
    {
      date: "2023-11-26",
      label: "Sunday, 26 November",
      items: [
        { eventId: "sprint", time: "12:30–1 pm", location: "Wellington Square" },
        { eventId: "two-square", time: "1–2 pm", location: "Wellington Square" },
        { eventId: "cricket", time: "2–3:30 pm", location: "Wellington Square" },
        { name: "🇰🇷 Cooking – South Korea", time: "4:30–6 pm", location: hotel },
        { eventId: "beer-pong", time: "7–10 pm", location: hotel },
        { name: "Closing Ceremony 🏆", time: "11 pm–12 am", location: hotel },
      ],
    },
    {
      date: "2023-11-27",
      label: "Monday, 27 November",
      items: [
        { name: "Debrief & End of Olympics", time: "11 am–12:30 pm", location: "Noah’s House" },
      ],
    },
  ],
  imageOfTheDay: trophyPhoto,
  photoDays: photoDays2023,
  // Original featured photo captions retained for other archive consumers.
  images: [
    {
      src: trophyPhoto,
      caption: "Aleksa and Elvin kiss the trophy.",
    },
    {
      src: OLYMPICS_2023_KAZAKHSTAN_PHOTO,
      caption: "Team Kazakhstan.",
    },
    {
      src: teamsPhoto,
      caption: "Korea and Kazakhstan heading to their rooms.",
    },
    {
      src: "https://lh3.googleusercontent.com/d/1NtglG3VB56PQHzbtoyW_Qr24pV53xtmx",
      caption: "At the crease during the 2023 cricket event.",
    },
    {
      src: OLYMPICS_2023_BASKETBALL_PHOTO,
      caption: "The 2023 basketball event.",
    },
    {
      src: "https://lh3.googleusercontent.com/d/160ayWRi49oKg8crjLEyK5tdnO0p6Anpo",
      caption: "FIFA Singles and Doubles results from the 2023 event archive.",
    },
  ],
  highlights: [
    {
      title: "The Betrayal of Thomas",
      description: "A true machiavellian betrayal of Tom by both Kazakhstan and South Korea saw Norway fall out of the PVP eggs event early despite purchasing a lockbox.",
      imageSrc: "https://lh3.googleusercontent.com/d/1efd9b3psuD8B0k0Gun9wBGEoAQ2Ncrn6",
    },
    {
      title: "Andrew wins FIFA Singles",
      description:
        "An all-time darkhorse victory for Andrew and Norway saw heavy favourites Brady and Cian defeated. Norway took the first night in style.",
      imageSrc: "https://lh3.googleusercontent.com/d/1VeZvyT5Gk_ZM1DK4AHqz1GGREUJmO6dc",
    },
    {
      title: "Jack's Tumultuous Morning",
      description:
        "After exploding his shoe, and a ball being thrown off his head by Brady to win the basketball event, Jack managed to turn around a rough morning for Norway by winning the 200m race.",
      imageSrc: "https://lh3.googleusercontent.com/d/13Ja8ZROuC5Khe9HyRKTXoVVP6gv_uAfE",
    },
  ],
  description:
    "The 2023 Bape Olympics featured events across FIFA, basketball, futsal, pool, darts, sprinting, cricket, beer pong, cooking, drinking, and more.",

  host: "Comfort Inn & Suites Goodearth Perth",
  mvp: "Brady Swift",
  winner: "Kazakhstan",
  captains: {
    Kazakhstan: "Aleksa Kvrgic",
    Norway: "Thomas Dempsey",
    "South Korea": "Joseph Hart",
  },

  medalTable: [
    {
      name: "Kazakhstan",
      gold: 7,
      silver: 5,
      bronze: 3,
      pts: 34,
    },
    {
      name: "Norway",
      gold: 4,
      silver: 6,
      bronze: 6,
      pts: 30,
    },
    {
      name: "South Korea",
      gold: 4,
      silver: 4,
      bronze: 6,
      pts: 26,
    },
  ],

  events: [
    {
      id: "trivia",
      name: "Trivia",
      emoji: "🙋‍♂️",
      status: "completed",
      winner: "Norway",
      gold: ["Thomas Dempsey", "Jack Coleman", "Andrew Turnbull", "Sam Collings"],
      silver: ["Aleksa Kvrgic", "Elvin Lamprecht", "Kyle Taplin", "Brady Swift"],
      bronze: ["Cian Bye", "Daniel Morrell", "Joseph Hart", "Lucas Cinquina"],
    },
    {
      id: "fifa-singles",
      name: "FIFA Singles",
      emoji: "🏟️",
      status: "completed",
      winner: "Andrew Turnbull",
      gold: ["Andrew Turnbull"],
      silver: ["Brady Swift"],
      bronze: ["Cian Bye"],
    },
    {
      id: "fifa-doubles",
      name: "FIFA Doubles",
      emoji: "🏟️",
      status: "completed",
      winner: "South Korea",
      gold: ["Cian Bye", "Daniel Morrell"],
      silver: ["Andrew Turnbull", "Thomas Dempsey"],
      bronze: ["Brady Swift", "Aleksa Kvrgic"],
    },
    {
      id: "basketball",
      name: "Basketball",
      emoji: "🏀",
      status: "completed",
      winner: "Kazakhstan",
      gold: ["Elvin Lamprecht", "Aleksa Kvrgic", "Brady Swift", "Kyle Taplin"],
      silver: ["Jack Coleman", "Andrew Turnbull", "Sam Collings", "Thomas Dempsey"],
      bronze: ["Cian Bye", "Daniel Morrell", "Joseph Hart", "Lucas Cinquina"],
    },
    {
      id: "futsal",
      name: "Futsal",
      emoji: "⚽️",
      status: "completed",
      winner: "South Korea",
      gold: ["Daniel Morrell", "Joseph Hart", "Cian Bye", "Lucas Cinquina"],
      silver: ["Aleksa Kvrgic", "Brady Swift", "Kyle Taplin", "Elvin Lamprecht"],
      bronze: ["Thomas Dempsey", "Sam Collings", "Andrew Turnbull", "Jack Coleman"],
    },
    {
      id: "pool",
      name: "Pool",
      emoji: "🎱",
      status: "completed",
      winner: "Kazakhstan",
      gold: ["Aleksa Kvrgic", "Brady Swift", "Kyle Taplin", "Elvin Lamprecht"],
      silver: ["Joseph Hart", "Daniel Morrell", "Lucas Cinquina", "Cian Bye"],
      bronze: ["Andrew Turnbull", "Thomas Dempsey", "Jack Coleman", "Sam Collings"],
    },
    {
      id: "darts",
      name: "Darts",
      emoji: "🎯",
      status: "completed",
      winner: "Kazakhstan",
      gold: ["Kyle Taplin", "Aleksa Kvrgic", "Brady Swift", "Elvin Lamprecht"],
      silver: ["Andrew Turnbull", "Jack Coleman", "Thomas Dempsey", "Sam Collings"],
      bronze: ["Joseph Hart", "Daniel Morrell", "Cian Bye", "Lucas Cinquina"],
    },
    {
      id: "sprint",
      name: "Sprint",
      emoji: "🏃‍♂️",
      status: "completed",
      winner: "Jack Coleman",
      gold: ["Jack Coleman"],
      silver: ["Joseph Hart"],
      bronze: ["Elvin Lamprecht"],
    },
    {
      id: "two-square",
      name: "Two Square",
      emoji: "🎾",
      status: "completed",
      winner: "Jack Coleman",
      gold: ["Jack Coleman"],
      silver: ["Andrew Turnbull"],
      bronze: ["Cian Bye"],
    },
    {
      id: "cricket",
      name: "Cricket",
      emoji: "🏏",
      status: "completed",
      winner: "South Korea",
      gold: ["Daniel Morrell", "Joseph Hart", "Lucas Cinquina", "Cian Bye"],
      silver: ["Thomas Dempsey", "Jack Coleman", "Andrew Turnbull", "Sam Collings"],
      bronze: ["Aleksa Kvrgic", "Kyle Taplin", "Elvin Lamprecht", "Brady Swift"],
    },
    {
      id: "beer-pong",
      name: "Beer Pong",
      emoji: "🏓",
      status: "completed",
      winner: "Brady Swift",
      gold: ["Brady Swift"],
      silver: ["Cian Bye"],
      bronze: ["Thomas Dempsey"],
    },
    {
      id: "team-drinking",
      name: "Team Drinking",
      emoji: "🍻",
      status: "completed",
      winner: "Kazakhstan",
      gold: ["Aleksa Kvrgic", "Brady Swift", "Elvin Lamprecht", "Kyle Taplin"],
      silver: ["Thomas Dempsey", "Jack Coleman", "Sam Collings", "Andrew Turnbull"],
      bronze: ["Daniel Morrell", "Joseph Hart", "Lucas Cinquina", "Cian Bye"],
    },
    {
      id: "drinking",
      name: "Drinking",
      emoji: "🍺",
      status: "completed",
      winner: "Aleksa Kvrgic",
      gold: ["Aleksa Kvrgic"],
      silver: ["Brady Swift"],
      bronze: ["Thomas Dempsey"],
    },
    {
      id: "cooking",
      name: "Cooking",
      emoji: "👨‍🍳",
      status: "completed",
      winner: "South Korea",
      gold: ["Lucas Cinquina", "Joseph Hart", "Daniel Morrell", "Cian Bye"],
      silver: ["Aleksa Kvrgic", "Brady Swift", "Elvin Lamprecht", "Kyle Taplin"],
      bronze: ["Andrew Turnbull", "Thomas Dempsey", "Jack Coleman", "Sam Collings"],
    },
    {
      id: "pvp-eggs",
      name: "PVP Eggs",
      emoji: "🪺",
      status: "completed",
      winner: "Kazakhstan",
      gold: ["Aleksa Kvrgic", "Brady Swift", "Kyle Taplin", "Elvin Lamprecht"],
      silver: ["Cian Bye", "Daniel Morrell", "Joseph Hart", "Lucas Cinquina"],
      bronze: ["Andrew Turnbull", "Jack Coleman", "Sam Collings", "Thomas Dempsey"],
    },
  ],
}
