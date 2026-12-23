import tuniHackPoster from "../assets/events/tunihack.webp";
import warriorPoster from "../assets/events/way-of-the-warrior.webp";
import captureTheCupLogo from "../assets/logos/CTC.webp";
import codeClashLogo from "../assets/logos/CodeClash.webp";
import installPartyDarkLogo from "../assets/logos/InstallParty.webp";
import installPartyLogo from "../assets/logos/InstallParty-light.webp";
import tuniHackDarkLogo from "../assets/logos/TuniHack-dark.webp";
import tuniHackLogo from "../assets/logos/TuniHack-nobackground.webp";
import warriorLogo from "../assets/logos/WayOfTheWarrior.webp";

// The only place event dates and times are written. The cards, the countdown
// and the calendar all read from here. Leave `link` empty when an event has
// no page of its own, and `time` or `location` empty until it is announced.
// `tallLogo` gives a logo that is taller than wide more height on the cards.
const events = [
  {
    id: "install-party",
    slug: "install-party",
    title: "Install Party",
    date: "27 Sep 2026",
    startDate: "2026-09-27",
    endDate: "2026-09-27",
    time: "09:00",
    location: "ENSI",
    link: "/install-party",
    shortDescription:
      "A morning of workshops and Linux installation sessions, followed by a party later in the day.",
    tags: ["Linux", "Open Source", "Party"],
    accent: "#2A7999",
    logo: installPartyLogo,
    darkLogo: installPartyDarkLogo,
  },
  {
    id: "capture-the-cup",
    slug: "capture-the-cup",
    title: "Capture the Cup",
    date: "18 Oct 2026",
    startDate: "2026-10-18",
    endDate: "2026-10-18",
    time: "18:30",
    location: "OSSEC Lab, ENSI",
    link: "",
    shortDescription:
      "A beginner-friendly CTF competition designed as an introduction to the CTF world.",
    tags: ["CTF Competition", "Beginners", "Intro to CTF"],
    accent: "#122150",
    logo: captureTheCupLogo,
  },
  {
    id: "tunihack",
    slug: "tunihack",
    title: "TuniHack",
    date: "28–29 Nov 2026",
    startDate: "2026-11-28",
    endDate: "2026-11-29",
    time: "08:00",
    location: "ENSI Campus",
    link: "/tunihack",
    shortDescription:
      "A hackathon experience that also includes a pitch competition for teams to present their ideas.",
    tags: ["Hackathon", "Pitch Competition", "Innovation"],
    accent: "#2A7999",
    logo: tuniHackLogo,
    darkLogo: tuniHackDarkLogo,
    poster: tuniHackPoster,
  },
  {
    id: "way-of-the-warrior",
    slug: "way-of-the-warrior",
    title: "Way of the Warrior CTF",
    titleLines: ["Way of the", "Warrior CTF"],
    date: "15 Jan 2027",
    startDate: "2027-01-15",
    endDate: "2027-01-15",
    time: "", // Not announced yet, for example "09:00".
    location: "SUP'COM",
    link: "",
    shortDescription:
      "A CTF competition organized by OSSEC and SC², held at SUP'COM.",
    tags: ["CTF Competition", "SUP'COM"],
    accent: "#C8141B",
    logo: warriorLogo,
    poster: warriorPoster,
  },
  {
    id: "code-clash",
    slug: "code-clash",
    title: "Code Clash",
    date: "24 Apr 2027",
    startDate: "2027-04-24",
    endDate: "2027-04-24",
    time: "", // Not announced yet.
    location: "", // Not announced yet.
    link: "",
    shortDescription: "The event where the projects built at OSSEC are evaluated.",
    tags: ["Projects", "Evaluation"],
    accent: "#F2AC5D",
    logo: codeClashLogo,
    tallLogo: true,
  },
];

export const getEventStart = (event) =>
  new Date(`${event.startDate}T${event.time || "00:00"}:00`);

export const getEventStatus = (event, now = new Date()) => {
  if (now < getEventStart(event)) {
    return "upcoming";
  }

  return now <= new Date(`${event.endDate}T23:59:59`) ? "ongoing" : "past";
};

const byStart = [...events].sort((a, b) => getEventStart(a) - getEventStart(b));

// The next event comes first, then past events from the newest to the oldest.
export const groupEvents = (now = new Date()) => ({
  coming: byStart.filter((event) => getEventStatus(event, now) !== "past"),
  past: byStart
    .filter((event) => getEventStatus(event, now) === "past")
    .reverse(),
});

// The event happening now, or else the next one.
export const getNextEvent = (now = new Date()) =>
  byStart.find((event) => getEventStatus(event, now) !== "past");

const longDate = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const dateRange = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

// "Friday 15 January 2027 at 09:00" or "28–29 November 2026 at 08:00".
export const formatEventDate = (event) => {
  const start = new Date(`${event.startDate}T00:00:00`);
  const end = new Date(`${event.endDate}T00:00:00`);
  const days =
    event.startDate === event.endDate
      ? longDate.format(start)
      : dateRange.formatRange(start, end);

  return event.time ? `${days} at ${event.time}` : days;
};

// Opens Google Calendar with the event filled in, as an all-day event because
// the end time is not known.
export const getGoogleCalendarUrl = (event) => {
  const dayAfter = new Date(`${event.endDate}T00:00:00Z`);
  dayAfter.setUTCDate(dayAfter.getUTCDate() + 1);

  const compact = (date) => date.slice(0, 10).replaceAll("-", "");
  const details = event.time
    ? `Starts at ${event.time}. ${event.shortDescription}`
    : event.shortDescription;

  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${compact(event.startDate)}/${compact(dayAfter.toISOString())}`,
    location: event.location,
    details,
  })}`;
};

export default events;
