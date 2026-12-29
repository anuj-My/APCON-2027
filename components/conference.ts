// Event content in one place. Anything marked "To be announced" awaits APCON approval.
export const conference = {
  name: "APCON 2027",
  edition: "75th",
  title: "75th Annual Conference of IAPM and IAP-ID",
  city: "Agra, India",
  startDate: "2027-12-01",
  endDate: "2027-12-05",
  dates: "1–5 December 2027",
  theme: "Celebrating 75 Years of Diagnostic Excellence",
  venue: "Auditorium, Khandhari Campus",
  venueHost: "Dr. B.R. Ambedkar University, Agra",
  venueStatus: "Proposed venue",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Khandari+Campus%2C+Dr+Bhimrao+Ambedkar+University%2C+Agra",
};

/** Supplied by the client for the footer and contact page. */
export const secretariat = {
  name: "Dr. Harendra Kumar",
  role: "Organizing Secretary",
  department: "Department of Pathology",
  institution: "Sarojini Naidu Medical College (SNMC), Agra",
};

export const organizer = {
  name: "SEM Events & Meetings Pvt. Ltd.",
  role: "Professional Conference Organizer",
  email: "info@apcon2027.com",
  people: [
    { name: "Yash Goyal", phone: "+91 84484 59213" },
    { name: "Harsh Yadav", phone: "+91 78270 97039" },
  ],
  hours: "10:00 AM to 6:30 PM",
};

export const telHref = (phone: string) => "tel:" + phone.replaceAll(" ", "");

type NavLink = { name: string; href: string; text?: string };
export type NavItem = NavLink | { name: string; links: NavLink[] };

/** Desktop header groups. The mobile menu and footer list every page. */
export const navigation: NavItem[] = [
  { name: "About", links: [
    { name: "About APCON 2027", href: "/about", text: "The Jubilee, its hosts and its purpose" },
    { name: "Organizing Committee", href: "/committee", text: "The people behind the conference" },
  ] },
  { name: "Programme", links: [
    { name: "Scientific Programme", href: "/programme", text: "Five days, planned day by day" },
    { name: "Abstract Submission", href: "/abstracts", text: "Guidelines and a drafting desk" },
  ] },
  { name: "Attend", links: [
    { name: "Registration", href: "/registration", text: "Categories and your delegate pass" },
    { name: "Accommodation", href: "/accommodation", text: "Where to stay, and a stay planner" },
    { name: "Venue", href: "/venue", text: "The campus, travel and places to see" },
  ] },
  { name: "Sponsors", href: "/sponsors" },
  { name: "Contact", href: "/contact" },
];

export const allPages: NavLink[] = [
  { name: "Home", href: "/" },
  ...navigation.flatMap(item => "links" in item ? item.links : [item]),
].map(({ name, href }) => ({ href, name: name === "Sponsors" ? "Sponsors & Partners" : name === "Contact" ? "Contact Us" : name }));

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
  { label: "Conference in Agra", date: "1–5 December 2027", status: "Save the date" },
];

export const programmeTracks = [
  { id: "scientific-programme", href: "/programme", title: "Scientific programme", text: "Plenaries, symposia and slide seminars across the five days. The session schedule appears here once the scientific committee confirms it.", tag: "Schedule soon" },
  { id: "abstracts", href: "/abstracts", title: "Abstract submissions", text: "Share a case, a series or original research. Formats, dates and author instructions will be posted when the call opens.", tag: "Call opens soon" },
  { id: "workshops", href: "/programme#workshops", title: "Workshops & CME", text: "Hands-on pre-conference workshops and CME sessions. Topics and seat limits will be listed here.", tag: "Topics soon" },
  { id: "awards", href: "/programme#awards", title: "Awards & orations", text: "Jubilee orations, young pathologist awards and poster prizes. Eligibility and nomination details to follow.", tag: "Details soon" },
];

export const registrationWindows = [
  { name: "Early bird", period: "Dates to be announced", note: "Best rate for members who register first." },
  { name: "Regular", period: "Dates to be announced", note: "Standard delegate rate.", featured: true },
  { name: "Late & spot", period: "Until the conference", note: "Limited places, subject to availability." },
];

export const delegateCategories = [
  "IAPM member", "Non-member delegate", "Postgraduate & resident", "International delegate", "Accompanying person", "Workshop add-on",
];

/** Newest first. Add dated announcements here as APCON issues them. */
export const latestUpdates = [
  { tag: "Save the date", title: "1–5 December 2027", text: "Five days in Agra for the 75th Annual Conference of IAPM and IAP-ID." },
  { tag: "Opens soon", title: "Delegate registration", text: "See the categories and plan your pass. Fees and opening date to be announced." },
  { tag: "Opens soon", title: "Call for abstracts", text: "Draft your abstract now. Deadlines will be posted when the call opens." },
];

/** Add `href` (a page, or a PDF under /public) to turn a "Coming soon" card into a link. */
export const quickActions: { title: string; text: string; href?: string }[] = [
  { title: "Registration", text: "Categories and fee windows", href: "/registration" },
  { title: "Abstracts", text: "How to submit your work", href: "/abstracts" },
  { title: "Scientific brochure", text: "Sessions and speakers, as a PDF" },
  { title: "Workshop brochure", text: "Pre-conference topics, as a PDF" },
  { title: "Accommodation", text: "Areas to stay and a planner", href: "/accommodation" },
  { title: "Sponsorship", text: "Partner tiers and exhibition", href: "/sponsors" },
];

export const diagnosticFields = [
  { title: "Histopathology", focus: "Tissue diagnostics", tag: "Gold standard", text: "Reading architecture and cell detail in biopsies and resections, where most cancer diagnoses are made." },
  { title: "Cytopathology", focus: "Cellular study", tag: "Minimally invasive", text: "Finding answers in single cells, from fine-needle aspirates to body fluids and smears." },
  { title: "Molecular pathology", focus: "Genetic insights", tag: "Precision medicine", text: "Tracing the genetic changes behind disease to help match each patient with the right treatment." },
];

/** Add `{ name, logo }` (a file under /assets) as each sponsor is confirmed. `slots` sets the empty places. */
export const sponsorTiers: { name: string; role: string; slots: number; sponsors: { name: string; logo: string }[] }[] = [
  { name: "Diamond", role: "Title partners", slots: 2, sponsors: [] },
  { name: "Gold", role: "Premier partners", slots: 3, sponsors: [] },
  { name: "Silver", role: "Support partners", slots: 4, sponsors: [] },
  { name: "Bronze", role: "Partners", slots: 4, sponsors: [] },
  { name: "Associate", role: "Trade partners", slots: 5, sponsors: [] },
];

export const venueFacts = [
  { label: "Proposed venue", value: "Auditorium, Khandhari Campus" },
  { label: "Conference dates", value: "1–5 December 2027" },
  { label: "Pre-conference workshops", value: "Date to be announced" },
  { label: "Nearest airport", value: "Agra Airport (AGR)" },
];

export const supportContacts: { label: string; kind: "email" | "phone"; value: string }[] = [
  { label: "Email", kind: "email", value: organizer.email },
  ...organizer.people.map(({ name, phone }) => ({ label: name, kind: "phone" as const, value: phone })),
];

export const supportDesks: { desk: string; remit: string; name?: string }[] = [
  { desk: "Registration", remit: "Registration and payment queries" },
  { desk: "Scientific programme", remit: "CME, workshops and speakers" },
  { desk: "Abstracts & posters", remit: "Submissions and guidelines" },
  { desk: "Sponsorship & trade", remit: "Stalls and exhibition" },
  { desk: "Accommodation", remit: "Hotels and places to stay" },
  { desk: "Travel & logistics", remit: "Transport and local sightseeing" },
];

type Member = { role: string; name?: string; photo?: string };

/** Add `name` and `photo` (a path under /assets) as APCON confirms each member. */
export const organizingCommittee: (Member & { remit: string })[] = [
  { role: "Organizing Chairperson", remit: "Leads the organizing committee and welcomes delegates to Agra." },
  { role: "Organizing Secretary", name: secretariat.name, remit: "Coordinates the conference and answers delegate enquiries." },
  { role: "Treasurer", remit: "Looks after the conference accounts and registration fees." },
  { role: "Scientific Committee Chair", remit: "Brings together the sessions, abstracts and orations." },
];

export const executiveCommittee: Member[] = [
  { role: "President" }, { role: "President-Elect" }, { role: "Immediate Past President" }, { role: "Past President" },
  { role: "Secretary" }, { role: "Treasurer" }, { role: "Journal Editor" }, { role: "CME Convener" },
  ...Array.from({ length: 5 }, () => ({ role: "Executive Member" })),
];

/** Places and distances from the client's "Agra tourist places" document. */
export const agraPlaces = [
  { name: "Taj Mahal", tag: "UNESCO World Heritage", distance: "6 km", text: "A symbol of eternal love and one of the Seven Wonders of the World, in white marble with intricate craftsmanship and beautiful gardens.", image: "tour-taj-mahal.webp", alt: "The Taj Mahal glowing at dusk" },
  { name: "Agra Fort", tag: "Mughal history", distance: "3–4 km", text: "The red sandstone fort that was once the main residence of the Mughal emperors, with impressive palaces and courtyards.", image: "tour-agra-fort.webp", alt: "The red sandstone gateway of a palace at Agra Fort, seen across a lawn" },
  { name: "Fatehpur Sikri", tag: "UNESCO World Heritage", distance: "40 km", text: "Emperor Akbar’s historic city, famous for the grand Buland Darwaza, its palaces and red sandstone architecture.", image: "tour-fatehpur-sikri.webp", alt: "The towering Buland Darwaza gateway at Fatehpur Sikri" },
  { name: "Mathura", tag: "Sacred city", distance: "55–60 km", text: "Traditionally known as the birthplace of Lord Krishna, with famous temples, spiritual ghats and a vibrant religious atmosphere.", image: "tour-mathura.webp", alt: "Visitors on the steps of a riverside ghat beside a pink temple" },
  { name: "Etawah Safari Park", tag: "Wildlife", distance: "125 km", text: "Also known as Etawah Lion Safari, a chance to see wildlife in a naturalistic environment.", image: "tour-etawah-lion.webp", alt: "A lion walking through dry grass under trees" },
  { name: "Keoladeo National Park", tag: "UNESCO World Heritage", distance: "55–60 km", text: "A paradise for birdwatchers in Bharatpur, known for its migratory birds and peaceful wetlands.", image: "tour-keoladeo.webp", alt: "Flamingos wading in a calm wetland" },
];

export const travel = [
  { mode: "By air", text: "Agra Airport (AGR) has domestic flights. Delhi's Indira Gandhi International Airport is the main international gateway, about 230 km away." },
  { mode: "By rail", text: "Agra Cantt is on the main Delhi–Mumbai and Delhi–Chennai lines. Express trains from New Delhi take under two hours." },
  { mode: "By road", text: "The Yamuna Expressway links Greater Noida and Agra. Allow about three and a half hours from central Delhi." },
];

/** An all-day calendar file for the conference dates. */
export function calendarFile() {
  const end = new Date(conference.endDate);
  end.setUTCDate(end.getUTCDate() + 1);
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//APCON//Conference Calendar//EN",
    "BEGIN:VEVENT", "UID:apcon-2027-jubilee@apcon.invalid", "DTSTAMP:20261222T000000Z",
    "DTSTART;VALUE=DATE:" + conference.startDate.replaceAll("-", ""),
    "DTEND;VALUE=DATE:" + end.toISOString().slice(0, 10).replaceAll("-", ""),
    "SUMMARY:APCON 2027", "LOCATION:Agra\\, India", "STATUS:CONFIRMED",
    "DESCRIPTION:75th Annual Conference of IAPM and IAP-ID. Venue is proposed. Check APCON updates before booking travel.",
    "END:VEVENT", "END:VCALENDAR", "",
  ];
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
}
