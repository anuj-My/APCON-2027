// Event content in one place. Anything marked "To be announced" awaits APCON approval.
export const conference = {
  name: "APCON 2027",
  edition: "75th",
  title: "75th Annual Conference of IAPM and IAP-ID",
  city: "Agra, India",
  startDate: "2027-12-01",
  endDate: "2027-12-05",
  dates: "1st – 5th December 2027",
  theme: "TBA",
  venue: "Auditorium, Khandhari Campus",
  venueHost: "Dr. B.R. Ambedkar University, Agra",
  venueStatus: "Proposed venue",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Khandari+Campus%2C+Dr+Bhimrao+Ambedkar+University%2C+Agra",
};

/** The department and college organizing the conference, supplied by the client. */
export const host = {
  department: "Department of Pathology",
  institution: "Sarojini Naidu Medical College (SNMC), Agra",
};

/** The Organizing Secretary, shown on the homepage, footer, contact and committee pages. */
export const secretariat = {
  name: "Dr. Harendra Kumar",
  role: "Organizing Secretary",
  position: "Principal & Dean",
  institution: "Autonomous State Medical College, Sultanpur, Uttar Pradesh",
  photo: "/assets/people/organizing-secretary-framed.webp",
};

/** Shown under the Organizing Secretary in the footer, as worded by the client. */
export const jointSecretary = {
  name: "Dr. Prashant Singh",
  role: "Joint Organizing Secretary",
  department: "Department of Pathology at S.N. Medical College",
};

/** The Organizing Secretary's message, supplied by the client, one string per paragraph. */
export const secretariatMessage = [
  "Dear Esteemed Colleagues and Delegates,",
  "Greetings!",
  "It gives me immense pride and pleasure to warmly welcome you all to APCON 2027 – the 75th Annual Conference of the Indian Association of Pathologists and Microbiologists (IAPM) and the International Academy of Pathology – Indian Division (IAP\u2060-\u2060ID), scheduled to be held from 1st to 5th December 2027 in the historic city of Agra, Uttar Pradesh, India.",
  "This year marks a truly remarkable milestone as we celebrate the 75th Annual Conference of IAPM and IAP\u2060-\u2060ID, commemorating decades of excellence, innovation, dedication and significant contributions to the field of pathology. It is an occasion to honour our rich legacy while embracing the future of diagnostic medicine.",
  `Under the theme **${conference.theme}**, APCON 2027 will bring together eminent pathologists, academicians, researchers, clinicians and young professionals from across India and around the world. The scientific programme will provide an enriching platform for sharing knowledge, exploring emerging technologies, discussing advances in diagnostic practices and fostering meaningful academic collaborations.`,
  "Beyond its academic significance, APCON 2027 offers an opportunity to experience the timeless heritage and cultural grandeur of Agra, home to the magnificent Taj Mahal and a rich legacy of art, architecture and hospitality.",
  "I warmly invite you all to join us in this historic celebration and contribute to making APCON 2027 a memorable milestone in the journey of Indian pathology. Your presence and participation will make this occasion truly special.",
  "I look forward to welcoming you all to Agra!",
];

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

/** A link without `href` has no page or file yet: the menus show it with a "Soon" tag. */
type NavLink = { name: string; href?: string; text?: string };
export type NavItem = NavLink | { name: string; links: NavLink[] };

/** Header menu, in the client's order. The footer lists the pages that exist. */
export const navigation: NavItem[] = [
  { name: "About", links: [
    { name: "About APCON 2027", href: "/about" },
    { name: "Message from IAPM President" },
    { name: "Message from IAPM Hon. Secretary" },
    { name: "Message from IAP-ID President" },
    { name: "Message from IAP-ID Hon. Secretary" },
    // The host institution's Principal. The client has still to confirm who this is.
    { name: "Message from Principal" },
    { name: "Message from Organizing Chairperson" },
    { name: "Message from Organizing Secretary", href: "/#message" },
    { name: "Organizing Committee", href: "/committee" },
    { name: "IAPM Office Bearers", href: "/#committee" },
    { name: "IAP-ID Office Bearers" },
  ] },
  { name: "Programme", links: [
    { name: "Workshops", text: "Hands-on pre-conference sessions" },
    { name: "IAP-ID Programme", text: "Sessions of the Indian Division" },
    { name: "IAPM Programme", href: "/programme", text: "Five days, planned day by day" },
  ] },
  { name: "Faculty" },
  { name: "Registration", links: [
    { name: "Registration Details", href: "/registration", text: "Categories, fees and dates" },
    { name: "Online Registration", text: "Register on this website" },
    { name: "Offline Registration Form", text: "A PDF to print and fill in" },
  ] },
  { name: "Abstracts", links: [
    { name: "Abstract Submission", href: "/abstracts", text: "Guidelines and a drafting desk" },
    { name: "Award Guidelines", text: "Eligibility and how to apply" },
    { name: "Poster Guidelines", text: "Preparing your poster" },
    { name: "Oral Paper Guidelines", text: "Preparing your talk" },
  ] },
  { name: "Sponsors", href: "/sponsors" },
  { name: "Downloads", links: [
    { name: "Scientific Brochure" },
    { name: "Workshop Brochure" },
    { name: "Trade Brochure" },
    { name: "Exhibitor Registration Form" },
    { name: "Offline Registration Form" },
    { name: "APCON 2027 Souvenir" },
    { name: "IAP-ID Souvenir" },
    { name: "IJPM APCON 2027" },
  ] },
  { name: "Hospitality", links: [
    { name: "Hotels", href: "/accommodation", text: "Where to stay, and a stay planner" },
    { name: "Tours", href: "/#agra", text: "Six places to see around Agra" },
    { name: "Invitation Letter", text: "For duty leave and travel" },
    { name: "General Information", text: "Practical help for your visit" },
  ] },
  { name: "Venue", href: "/venue" },
  { name: "Contact", href: "/contact" },
];

/** Existing pages only: no unfinished links and no links to homepage sections. */
export const allPages = [
  { name: "Home", href: "/" },
  ...navigation.flatMap(item => "links" in item ? item.links : [item]),
].flatMap(({ name, href }) => href && !href.includes("#") ? [{ name, href }] : []);

/** `tone` sets the text colour: "light" photographs carry dark text. */
export const heroSlides = [
  { image: "agra/agra-sunrise.webp", tone: "light", position: "78% center", alt: "The Taj Mahal and its reflection in the Yamuna at sunrise" },
  { image: "photos/pathology-lab.webp", tone: "dark", position: "center 30%", alt: "A pathologist examining a slide under a microscope" },
  { image: "agra/agra-fort-print.webp", tone: "dark", position: "center", alt: "Illustration of a sandstone courtyard at Agra Fort" },
  { image: "agra/tajmahal.jpeg", tone: "dark", position: "88% center", alt: "The Taj Mahal lit at dusk beside the Yamuna" },
] as const;

/** Figures marked `draft` are expected numbers and need organizer approval. */
export const stats = [
  { value: 75, suffix: "th", label: "Annual conference", draft: false },
  { value: 5, suffix: "", label: "Days in Agra", draft: false },
  { value: 1500, suffix: "+", label: "Expected delegates", draft: true },
  { value: 10, suffix: "+", label: "International faculty", draft: true },
];

export const keyDates = [
  { label: "Call for abstracts", date: "To be announced", status: "Opens soon" },
  { label: "Delegate registration", date: "To be announced", status: "Opens soon" },
  { label: "Early-bird deadline", date: "31st March 2027", status: "Upcoming" },
  { label: "Conference in Agra", date: conference.dates, status: "Save the date" },
];

/** Headings follow the client's reference, the IAPCON 2027 homepage; the facts are APCON's. */
export const highlights = [
  { title: "Theme", text: conference.theme },
  { title: "Pre-Conference Workshop", text: "To be announced" },
  { title: "Scientific Sessions", text: "To be announced" },
  { title: "Research Showcase", text: "Free papers and e-poster presentations" },
  { title: "Multidisciplinary Participation", text: "Pathologists, microbiologists, residents and students" },
  { title: "World-Class Venue", text: conference.venue },
];

export const programmeTracks = [
  { id: "scientific-programme", href: "/programme", title: "Scientific programme", text: "Plenaries, symposia and slide seminars across the five days. The session schedule appears here once the scientific committee confirms it.", tag: "Schedule soon" },
  { id: "abstracts", href: "/abstracts", title: "Abstract submissions", text: "Share a case, a series or original research. Formats, dates and author instructions will be posted when the call opens.", tag: "Call opens soon" },
  { id: "workshops", href: "/programme#workshops", title: "Workshops & CME", text: "Hands-on pre-conference workshops and CME sessions. Topics and seat limits will be listed here.", tag: "Topics soon" },
  { id: "awards", href: "/programme#awards", title: "Awards & orations", text: "Jubilee orations, young pathologist awards and poster prizes. Eligibility and nomination details to follow.", tag: "Details soon" },
];

/** Fees and dates supplied by the client in "Registration Fee Structure - APCON 2027". All fees exclude 18% GST. */
export const registrationWindows = [
  { name: "Early bird", period: "Until 31st Mar 2027" },
  { name: "Regular 1", period: "Until 30th Jun 2027" },
  { name: "Regular 2", period: "Until 31st Oct 2027" },
  { name: "Spot", period: "From 1st Nov 2027" },
];

type Fees = [number, number, number, number];
/** Each row holds one fee per registration window. Fees are in rupees unless `usd` is set. `short` labels the homepage buttons. */
export const registrationFees: { category: string; short: string; rows: { type: string; fees: Fees; usd?: boolean }[] }[] = [
  { category: "Conference (IAP-ID)", short: "IAP-ID", rows: [
    { type: "PG students", fees: [1400, 1800, 2200, 3000] },
    { type: "Members", fees: [2800, 3000, 3300, 3800] },
    { type: "Non-members", fees: [3300, 3500, 3800, 4000] },
    { type: "Overseas delegates", fees: [90, 100, 110, 120], usd: true },
  ] },
  { category: "Conference (IAPM)", short: "IAPM", rows: [
    { type: "PG students", fees: [7300, 7800, 8300, 9300] },
    { type: "Members", fees: [8800, 9000, 9300, 10000] },
    { type: "Non-members", fees: [9300, 9800, 10500, 11000] },
    { type: "Overseas delegates", fees: [150, 170, 185, 210], usd: true },
  ] },
  { category: "Combined (IAP-ID + IAPM)", short: "Combined", rows: [
    { type: "PG students", fees: [8300, 8800, 9500, 10500] },
    { type: "Members", fees: [9300, 10500, 11000, 11500] },
    { type: "Non-members", fees: [9800, 11000, 12000, 12800] },
    { type: "Overseas delegates", fees: [150, 210, 240, 270], usd: true },
  ] },
  { category: "Workshop + IAPM", short: "Workshop + IAPM", rows: [
    { type: "PG students", fees: [8200, 8700, 9400, 10500] },
    { type: "Members", fees: [9200, 10400, 10900, 11500] },
    { type: "Non-members", fees: [9700, 10900, 11900, 12800] },
    { type: "Overseas delegates", fees: [140, 190, 210, 240], usd: true },
  ] },
  { category: "Full combo (IAPM + IAP-ID + Workshop)", short: "Full combo", rows: [
    { type: "PG students", fees: [9000, 9500, 10500, 14250] },
    { type: "Members", fees: [9500, 10000, 11000, 15500] },
    { type: "Non-members", fees: [10000, 10500, 11500, 14000] },
    { type: "Overseas delegates", fees: [190, 220, 240, 270], usd: true },
  ] },
  { category: "Accompanying person", short: "Accompanying person", rows: [
    { type: "IAP-ID only", fees: [2000, 2300, 2500, 2750] },
    { type: "IAPM only", fees: [4500, 5000, 5300, 5500] },
    { type: "IAP-ID + IAPM", fees: [5300, 5500, 5500, 6000] },
    { type: "Overseas delegates", fees: [170, 190, 200, 220], usd: true },
  ] },
];

export const diagnosticFields = [
  { title: "Histopathology", focus: "Tissue diagnostics", tag: "Gold standard", text: "Reading architecture and cell detail in biopsies and resections, where most cancer diagnoses are made." },
  { title: "Cytopathology", focus: "Cellular study", tag: "Minimally invasive", text: "Finding answers in single cells, from fine-needle aspirates to body fluids and smears." },
  { title: "Molecular pathology", focus: "Genetic insights", tag: "Precision medicine", text: "Tracing the genetic changes behind disease to help match each patient with the right treatment." },
];

/** Partners of APCON 2026, from apcon2026.com. Replace them as APCON 2027 partners are confirmed. Logos are in /assets/partners. */
export const sponsorTiers: { name: string; role: string; sponsors: { name: string; logo: string; width: number; height: number }[] }[] = [
  { name: "Diamond", role: "Title partners", sponsors: [
    { name: "DSS Imagetech", logo: "dss.webp", width: 231, height: 176 },
    { name: "Agilent Technologies", logo: "agilent.webp", width: 440, height: 84 },
  ] },
  { name: "Gold", role: "Premier partner", sponsors: [
    { name: "Leica Biosystems", logo: "leica.webp", width: 286, height: 176 },
  ] },
  { name: "Silver", role: "Support partners", sponsors: [
    { name: "Epredia", logo: "epredia.webp", width: 367, height: 176 },
    { name: "Transasia Bio-Medicals", logo: "transasia.webp", width: 350, height: 102 },
  ] },
  { name: "Bronze", role: "Partners", sponsors: [
    { name: "Agappe Diagnostics", logo: "agappe.webp", width: 440, height: 93 },
  ] },
  { name: "Associate", role: "Trade partners", sponsors: [
    { name: "Suyog Diagnostics", logo: "suyog.webp", width: 288, height: 88 },
    { name: "Incise - Nikon", logo: "incise-nikon.webp", width: 364, height: 176 },
    { name: "Transform Healthcare", logo: "transform.webp", width: 206, height: 159 },
    { name: "Weswox", logo: "weswox.webp", width: 240, height: 142 },
    { name: "Istos Medical", logo: "istos.webp", width: 219, height: 176 },
    { name: "Medsol", logo: "medsol.webp", width: 258, height: 72 },
    { name: "Biogene Technologies", logo: "biogene.webp", width: 208, height: 96 },
    { name: "Thermo Fisher / Beeline", logo: "thermo-beeline.webp", width: 440, height: 79 },
    { name: "KSK Diagnostics", logo: "ksk.webp", width: 440, height: 85 },
    { name: "EziPrep", logo: "eziprep.webp", width: 440, height: 169 },
    { name: "Dygnova Healthcare", logo: "dygnova.webp", width: 440, height: 139 },
    { name: "Labmate", logo: "labmate.webp", width: 165, height: 52 },
    { name: "Cilika - Medprime", logo: "cilika-medprime.webp", width: 440, height: 101 },
    { name: "HiMedia", logo: "himedia.webp", width: 208, height: 69 },
    { name: "Vision Diagnostic", logo: "vision.webp", width: 152, height: 88 },
    { name: "Labindia Healthcare", logo: "labindia.webp", width: 387, height: 176 },
    { name: "ZenNuc", logo: "zennuc.webp", width: 440, height: 106 },
    { name: "Labcon", logo: "labcon.webp", width: 198, height: 84 },
    { name: "Medical Electronic Systems", logo: "mes.webp", width: 150, height: 78 },
    { name: "AGD Biomedicals", logo: "agd.webp", width: 121, height: 176 },
    { name: "Optra Ventures", logo: "optraventures.webp", width: 363, height: 62 },
    { name: "Lawrence & Mayo", logo: "lawrence-mayo.webp", width: 380, height: 66 },
    { name: "Nucleus Technologies", logo: "nucleus.webp", width: 440, height: 142 },
  ] },
];

/** The university hosting the venue, from the client's "Conference venue" document. */
export const university = {
  tagline: "A Legacy of Academic Excellence Since 1927",
  formerName: "Formerly known as Agra University",
  about: "Established on 1st July 1927, Dr. Bhimrao Ambedkar University is one of North India's historic public universities, recognised for its contribution to higher education, research and academic development.",
  highlights: ["Established in 1927", "NAAC A+ Accredited", "Four University Campuses", "Diverse Academic Disciplines", "Central Library and Academic Infrastructure", "Affiliated Colleges across the region"],
  facilities: ["Administrative Block", "Main University Building", "Central Library", "Jubilee Hall", "Convocation Ground", "Academic and Research Institutes"],
  distances: [
    { place: "Raja Ki Mandi Railway Station", distance: "2.5–3 km" },
    { place: "Agra Cantt Railway Station", distance: "7–8 km" },
    { place: "Agra Airport (Kheria)", distance: "9–11 km" },
  ],
  address: "Paliwal Park, Agra, Uttar Pradesh – 282004",
};

type Member = { role: string; name?: string; photo?: string; ground?: string };

/** Add `name` and `photo` (a path under /assets) as APCON confirms each member. */
export const organizingCommittee: (Member & { remit: string })[] = [
  { role: "Organizing Chairperson", remit: "Leads the organizing committee and welcomes delegates to Agra." },
  { role: "Organizing Secretary", name: secretariat.name, photo: secretariat.photo, remit: "Coordinates the conference and answers delegate enquiries." },
  { role: jointSecretary.role, name: jointSecretary.name, remit: "Works with the Organizing Secretary to run the conference." },
  { role: "Treasurer", remit: "Looks after the conference accounts and registration fees." },
];

/** IAPM office bearers, with names and photographs supplied by the client. */
export const officeBearers: Member[] = [
  { role: "President", name: "Dr. Francisco Couto", photo: "/assets/people/francisco-couto-framed.webp", ground: "#e0cdac" },
  { role: "Vice President" },
  { role: "Honorary Secretary", name: "Dr. Prasenjit Das", photo: "/assets/people/prasenjit-das-framed.webp" },
  { role: "Joint Secretary", name: "Dr. Pallav Gupta", photo: "/assets/people/pallav-gupta.webp" },
  { role: "Treasurer", name: "Dr. B.H. Srinivas", photo: "/assets/people/bh-srinivas-framed.webp" },
  { role: "Editor in Chief", name: "Dr. Bharat Rekhi", photo: "/assets/people/bharat-rekhi-framed.webp" },
  { role: "Joint Secretary (HQ)", name: "Dr. Pranati Mohanty", photo: "/assets/people/pranati-mohanty-framed.webp" },
  { role: "Immediate Past President", name: "Dr. Asaranti Kar", photo: "/assets/people/asaranti-kar.webp" },
];

/** Committee names from the client. The descriptions are our draft. Add `members` as APCON confirms them. */
export const conferenceCommittees: { name: string; text: string; members?: string[] }[] = [
  { name: "Scientific", text: "Shapes the sessions, speakers and orations." },
  { name: "Paper and Poster", text: "Reviews submissions and arranges presentations." },
  { name: "Editorial and Souvenir", text: "Prepares the Jubilee souvenir and printed material." },
  { name: "Financial", text: "Plans and oversees the conference budget." },
  { name: "Hospitality", text: "Welcomes delegates and looks after guests." },
  { name: "Logistics & Venue", text: "Gets the halls, equipment and transport ready." },
  { name: "Accommodation", text: "Helps delegates find a place to stay." },
  { name: "Advisory", text: "Guides the organizers with experience." },
  { name: "Sponsorship", text: "Works with industry partners and exhibitors." },
];

/** Places and distances from the client's "Agra tourist places" document. */
export const agraPlaces = [
  { name: "Taj Mahal", tag: "UNESCO World Heritage", distance: "6 km", text: "A symbol of eternal love and one of the Seven Wonders of the World, in white marble with intricate craftsmanship and beautiful gardens.", image: "agra/tour-tajmahal.jpeg", alt: "The Taj Mahal and its reflection in the Yamuna at sunset" },
  { name: "Agra Fort", tag: "Mughal history", distance: "3–4 km", text: "The red sandstone fort that was once the main residence of the Mughal emperors, with impressive palaces and courtyards.", image: "agra/tour-agra-fort.webp", alt: "The red sandstone gateway of a palace at Agra Fort, seen across a lawn" },
  { name: "Fatehpur Sikri", tag: "UNESCO World Heritage", distance: "40 km", text: "Emperor Akbar’s historic city, famous for the grand Buland Darwaza, its palaces and red sandstone architecture.", image: "agra/tour-fatehpur-sikri.webp", alt: "The towering Buland Darwaza gateway at Fatehpur Sikri" },
  { name: "Mathura", tag: "Sacred city", distance: "55–60 km", text: "Traditionally known as the birthplace of Lord Krishna, with famous temples, spiritual ghats and a vibrant religious atmosphere.", image: "agra/tour-mathura.webp", alt: "Visitors on the steps of a riverside ghat beside a pink temple" },
  { name: "Etawah Safari Park", tag: "Wildlife", distance: "125 km", text: "Also known as Etawah Lion Safari, a chance to see wildlife in a naturalistic environment.", image: "agra/tour-etawah-lion.webp", alt: "A lion walking through dry grass under trees" },
  { name: "Keoladeo National Park", tag: "UNESCO World Heritage", distance: "55–60 km", text: "A paradise for birdwatchers in Bharatpur, known for its migratory birds and peaceful wetlands.", image: "agra/tour-keoladeo.webp", alt: "Flamingos wading in a calm wetland" },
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
