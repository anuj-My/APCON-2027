// Event content in one place. Anything marked "To be announced" awaits APCON approval.
export const conference = {
  name: "APCON 2027",
  edition: "75th",
  title: "75th Annual Conference of IAPM and IAP-ID",
  city: "Agra, India",
  startDate: "2027-12-01",
  endDate: "2027-12-05",
  dates: "1–5 December 2027",
  dateStatus: "Proposed",
  venue: "Venue to be announced",
};

const navigation = [
  ["About", "#about"],
  ["Programme", "#programme"],
  ["Registration", "#registration"],
  ["Committee", "#committee"],
  ["Visit Agra", "#agra"],
  ["Contact", "/contact"],
];

export function siteNavigation(onContact = false) {
  return navigation.map(([name, href]) => ({
    name,
    href: onContact && href.startsWith("#") ? "/" + href : href,
  }));
}

/** `tone` sets the text colour: "light" photographs carry dark text. */
export const heroSlides = [
  { image: "agra-sunrise.webp", tone: "light", position: "78% center", title: "Sunrise on the Yamuna", text: "The Taj Mahal, seen from the river.", alt: "The Taj Mahal and its reflection in the Yamuna at sunrise" },
  { image: "pathology-lab.webp", tone: "dark", position: "center 30%", title: "At the microscope", text: "Bring a case, a finding or a question to discuss.", alt: "A pathologist examining a slide under a microscope" },
  { image: "agra-fort-print.webp", tone: "dark", position: "center", title: "Agra Fort", text: "The red sandstone fort of the Mughal emperors.", alt: "Illustration of a sandstone courtyard at Agra Fort" },
  { image: "agra-night.webp", tone: "dark", position: "85% center", title: "The riverfront at dusk", text: "Evening light along the Yamuna.", alt: "The Taj Mahal lit at dusk beside the Yamuna" },
] as const;

/** Figures marked `draft` come from the poster artwork and need organiser approval. */
export const stats = [
  { value: 75, suffix: "th", label: "Annual conference", draft: false },
  { value: 5, suffix: "", label: "Days in Agra", draft: false },
  { value: 2000, suffix: "+", label: "Expected delegates", draft: true },
  { value: 100, suffix: "+", label: "International faculty", draft: true },
];

export const keyDates = [
  { label: "Call for abstracts", date: "To be announced", status: "Opens soon" },
  { label: "Delegate registration", date: "To be announced", status: "Opens soon" },
  { label: "Early-bird deadline", date: "To be announced", status: "Upcoming" },
  { label: "Conference in Agra", date: "1–5 December 2027", status: "Proposed" },
];

export const programmeTracks = [
  { id: "programme", title: "Scientific programme", text: "Plenaries, symposia and slide seminars across the five days. The session schedule appears here once the scientific committee confirms it.", tag: "Schedule soon" },
  { id: "abstracts", title: "Abstract submissions", text: "Share a case, a series or original research. Formats, dates and author instructions will be posted when the call opens.", tag: "Call opens soon" },
  { id: "workshops", title: "Workshops & CME", text: "Hands-on pre-conference workshops and CME sessions. Topics and seat limits will be listed here.", tag: "Topics soon" },
  { id: "awards", title: "Awards & orations", text: "Jubilee orations, young pathologist awards and poster prizes. Eligibility and nomination details to follow.", tag: "Details soon" },
];

export const registrationWindows = [
  { name: "Early bird", period: "Dates to be announced", note: "Best rate for members who register first." },
  { name: "Regular", period: "Dates to be announced", note: "Standard delegate rate.", featured: true },
  { name: "Late & spot", period: "Until the conference", note: "Limited places, subject to availability." },
];

export const delegateCategories = [
  "IAPM member", "Non-member delegate", "Postgraduate & resident", "International delegate", "Accompanying person", "Workshop add-on",
];

type Member = { role: string; name?: string; photo?: string };

/** Add `name` and `photo` (a path under /assets) as APCON confirms each member. */
export const organisingCommittee: (Member & { remit: string })[] = [
  { role: "Organising Chairperson", remit: "Leads the organising committee and welcomes delegates to Agra." },
  { role: "Organising Secretary", remit: "Coordinates the conference and answers delegate enquiries." },
  { role: "Treasurer", remit: "Looks after the conference accounts and registration fees." },
  { role: "Scientific Committee Chair", remit: "Brings together the sessions, abstracts and orations." },
];

export const executiveCommittee: Member[] = [
  { role: "President" }, { role: "President-Elect" }, { role: "Immediate Past President" }, { role: "Past President" },
  { role: "Secretary" }, { role: "Treasurer" }, { role: "Journal Editor" }, { role: "CME Convener" },
  ...Array.from({ length: 5 }, () => ({ role: "Executive Member" })),
];

export const agraPlaces = [
  { name: "Taj Mahal", tag: "UNESCO World Heritage", text: "White marble on the Yamuna, best seen at sunrise from the riverside gardens.", image: "agra-dusk.jpg", alt: "The Taj Mahal glowing at dusk" },
  { name: "Agra Fort", tag: "UNESCO World Heritage", text: "Red sandstone ramparts, palaces and courtyards of the Mughal capital.", image: "agra-fort-print.webp", alt: "An illustrated sandstone courtyard framed by a scalloped arch" },
  { name: "Mehtab Bagh", tag: "Riverside garden", text: "The moonlight garden across the river, with an unhurried view of the Taj.", image: "yamuna-print.webp", alt: "Illustrated view of the Taj Mahal across the Yamuna at dawn" },
  { name: "Marble inlay", tag: "Living craft", text: "Watch artisans set coloured stone into marble, a craft unchanged for centuries.", image: "agra-inlay-print.webp", alt: "An artisan placing coloured stone petals into white marble" },
  { name: "The Yamuna at dawn", tag: "Riverfront", text: "Morning light over the river and domes, a quiet start before sessions.", image: "agra-sunrise.webp", alt: "The Taj Mahal over the Yamuna in morning light" },
];

export const travel = [
  { mode: "By air", text: "Agra Airport (AGR) has domestic flights. Delhi's Indira Gandhi International Airport is the main international gateway, about 230 km away." },
  { mode: "By rail", text: "Agra Cantt is on the main Delhi–Mumbai and Delhi–Chennai lines. Express trains from New Delhi take under two hours." },
  { mode: "By road", text: "The Yamuna Expressway links Greater Noida and Agra. Allow about three and a half hours from central Delhi." },
];

/** An all-day calendar file for the proposed dates. */
export function calendarFile() {
  const end = new Date(conference.endDate);
  end.setUTCDate(end.getUTCDate() + 1);
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//APCON//Conference Calendar//EN",
    "BEGIN:VEVENT", "UID:apcon-2027-jubilee@apcon.invalid", "DTSTAMP:20261222T000000Z",
    "DTSTART;VALUE=DATE:" + conference.startDate.replaceAll("-", ""),
    "DTEND;VALUE=DATE:" + end.toISOString().slice(0, 10).replaceAll("-", ""),
    "SUMMARY:APCON 2027 (proposed dates)", "LOCATION:Agra\\, India", "STATUS:TENTATIVE",
    "DESCRIPTION:Proposed conference dates. Check APCON updates before booking.",
    "END:VEVENT", "END:VCALENDAR", "",
  ];
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
}
