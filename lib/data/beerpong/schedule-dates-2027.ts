export const gamedayDates2027 = ([
  { round: 1, slug: "2027-1", label: "Gameday 1", date: "2027-02-27", displayDate: "Feb 27" },
  { round: 2, slug: "2027-2", label: "Gameday 2", date: "2027-06-12", displayDate: "Jun 12" },
] as const).map((event) => ({ ...event, href: `/beerpong/gameday/${event.slug}` }))

export const playoffs2027 = {
  label: "Playoffs",
  date: "2027-11-13",
  displayDate: "Nov 13",
  href: "/beerpong/playoffs",
}

const perthDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Australia/Perth" })
const scheduleDates2027 = [...gamedayDates2027, playoffs2027]

export function getNextBeerPongScheduleHref(now = new Date()) {
  const today = perthDate.format(now)
  return scheduleDates2027.find(({ date }) => date >= today)?.href ?? "/beerpong/schedule"
}
