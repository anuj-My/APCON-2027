// Copy for the inner pages. The client supplied no text for these, so everything here is a working draft.
// Unconfirmed deadlines, names and hotels are left out on purpose. The client's fees are in conference.ts.
import { conference, organizer } from "./conference";

/** Opens the visitor's own email app. Nothing is sent from the website. */
export function enquiryHref(subject: string, lines: string[]) {
  return `mailto:${organizer.email}?subject=${encodeURIComponent(`${conference.name}: ${subject}`)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}

/* ---------- About ---------- */
export const slideSpots = [
  { name: "Folded glands", x: 40, y: 27, text: "Start with the pattern. How tissue folds and branches is often the first clue." },
  { name: "Between the layers", x: 47, y: 50, text: "Then look at what lies between. Supporting tissue shows how a process has spread." },
  { name: "Single cells", x: 70, y: 80, text: "Finish with the cell. Its size, shape and colour complete the story." },
];

export const reasons = [
  { title: "See more cases", text: "Slide seminars and case discussions put unusual findings in front of many experienced eyes." },
  { title: "Present your work", text: "Oral and poster sessions give residents and researchers a national audience." },
  { title: "Learn by doing", text: "Workshops and CME sessions turn new methods into skills you can use on Monday." },
  { title: "Meet your community", text: "Teachers, batchmates and future collaborators, together in one city for five days." },
];

/* ---------- Committee ---------- */
export const deskQuestions = [
  { question: "How do I register?", desk: "Registration", answer: "The registration desk handles categories, payments and receipts.", href: "/registration", link: "See registration" },
  { question: "Where do I send my abstract?", desk: "Abstracts & posters", answer: "The abstracts desk looks after submissions, reviews and poster boards.", href: "/abstracts", link: "Read the guidelines" },
  { question: "Can I propose a session?", desk: "Scientific programme", answer: "The scientific team plans talks, workshops and CME sessions.", href: "/programme", link: "See the programme" },
  { question: "Where should I stay?", desk: "Accommodation", answer: "The accommodation desk helps with areas, room requests and group stays.", href: "/accommodation", link: "Plan your stay" },
  { question: "How do I reach the venue?", desk: "Travel & logistics", answer: "The travel desk covers arrivals, local transport and sightseeing.", href: "/venue", link: "Plan your journey" },
  { question: "Can my company exhibit?", desk: "Sponsorship & trade", answer: "The trade desk arranges sponsorship, stalls and branding.", href: "/sponsors", link: "See partnership options" },
];

/* ---------- Programme ---------- */
export const sessionTypes = ["Learning", "Lectures", "Research", "Community"] as const;
type Session = { when: string; title: string; text: string; type: typeof sessionTypes[number] };

export const programmeDays: { day: string; date: string; theme: string; sessions: Session[] }[] = [
  { day: "Wed", date: "1st Dec", theme: "Hands-on day", sessions: [
    { when: "Morning", title: "Pre-conference workshops", text: "Small groups working on technique, reporting and digital tools.", type: "Learning" },
    { when: "Afternoon", title: "CME sessions", text: "Focused updates for residents and practising pathologists.", type: "Learning" },
    { when: "Evening", title: "Delegate welcome", text: "Collect your badge and meet colleagues before the main programme.", type: "Community" },
  ] },
  { day: "Thu", date: "2nd Dec", theme: "The Jubilee opens", sessions: [
    { when: "Morning", title: "Opening plenary", text: "Where diagnostic pathology stands, and where it goes next.", type: "Lectures" },
    { when: "Midday", title: "Oral presentations", text: "Original research from across the country.", type: "Research" },
    { when: "Evening", title: "Inaugural ceremony", text: "The formal opening of the 75th Annual Conference.", type: "Community" },
  ] },
  { day: "Fri", date: "3rd Dec", theme: "Cases and debate", sessions: [
    { when: "Morning", title: "Slide seminar", text: "Difficult cases, read and argued in the open.", type: "Learning" },
    { when: "Midday", title: "Orations", text: "Invited lectures honouring contributions to the field.", type: "Lectures" },
    { when: "Afternoon", title: "Poster walk", text: "Meet authors at their boards and ask the awkward questions.", type: "Research" },
  ] },
  { day: "Sat", date: "4th Dec", theme: "New directions", sessions: [
    { when: "Morning", title: "Specialty symposia", text: "Parallel tracks across histopathology, cytology, haematology and molecular methods.", type: "Lectures" },
    { when: "Afternoon", title: "Young pathologists’ session", text: "Award papers and quiz rounds for residents.", type: "Research" },
    { when: "Evening", title: "Jubilee evening", text: "Dinner and a celebration of 75 annual meetings.", type: "Community" },
  ] },
  { day: "Sun", date: "5th Dec", theme: "Looking ahead", sessions: [
    { when: "Morning", title: "Year in review", text: "The papers and guidelines worth taking home.", type: "Lectures" },
    { when: "Midday", title: "Awards and closing", text: "Prizes, thanks and the handover to the next host.", type: "Community" },
  ] },
];

export const workshops = [
  { title: "Digital slides", text: "Scanning, viewing and sharing cases on screen." },
  { title: "Immunohistochemistry", text: "Choosing a panel and avoiding common traps." },
  { title: "Fine-needle cytology", text: "From good sampling to a confident report." },
  { title: "Molecular reports", text: "Reading results and explaining them to clinicians." },
];

/* ---------- Registration ---------- */
export const passTypes = [
  { name: "IAPM member", note: "Keep your membership number ready." },
  { name: "Non-member delegate", note: "For clinicians and scientists outside the association." },
  { name: "Postgraduate & resident", note: "Expect to need a letter from your department." },
  { name: "International delegate", note: "Allow time for your visa and travel." },
  { name: "Accompanying person", note: "For family and guests travelling with a delegate." },
];
export const passExtras = ["Pre-conference workshop", "Accommodation help", "Abstract presentation"];

export const registrationSteps = [
  { title: "Choose your category", text: "Use the pass planner to see what applies to you." },
  { title: "Tell us you are coming", text: "Email your plan and we will share the opening date." },
  { title: "Register and pay", text: "Complete the official form once registration opens." },
  { title: "Collect your badge", text: "Bring photo ID to the registration desk in Agra." },
];

export const registrationQuestions = [
  { q: "When does registration open?", a: "The date has not been announced yet. It will appear on this page." },
  { q: "How much will it cost?", a: "It depends on your category and when you register. The fee table on this page lists every rate. Fees exclude 18% GST." },
  { q: "Does the pass planner register me?", a: "No. It prepares an email to the conference organizer so you can ask questions early. Your place is only confirmed through official registration." },
  { q: "Can I register a group?", a: "Email the organizer with the number of delegates and your institution, and they will guide you." },
];

/* ---------- Abstracts ---------- */
export const abstractLimit = 250;
export const abstractFormats = [
  { name: "Original research", sections: ["Background", "Methods", "Results", "Conclusion"] },
  { name: "Case report", sections: ["Introduction", "Case details", "Discussion"] },
];

export const abstractSteps = [
  { title: "Pick one clear message", text: "Say what you found and why another pathologist should care." },
  { title: "Follow the structure", text: "Use the headings for your format. Reviewers look for each one." },
  { title: "Protect your patients", text: "Remove names, record numbers and any identifying detail." },
  { title: "Get approval", text: "Check with every co-author and note your ethics clearance." },
];

export const abstractThemes = [
  "Surgical pathology", "Cytopathology", "Haematopathology", "Molecular pathology", "Clinical pathology", "Digital pathology & AI", "Transfusion medicine", "Medical education",
];

/* ---------- Accommodation ---------- */
export const stayAreas = [
  { name: "Khandari & Sikandra", best: "Closest to the campus", text: "The simplest choice for early sessions, on the north-western side of the city with easy access to the highway.", scores: { "Near the venue": 5, "Near the Taj": 2, "Places to eat": 3 } },
  { name: "Sanjay Place & MG Road", best: "Central and practical", text: "The city’s business district, with offices, shops and restaurants between the campus and the old city.", scores: { "Near the venue": 4, "Near the Taj": 3, "Places to eat": 5 } },
  { name: "Fatehabad Road & Taj Ganj", best: "Best for sightseeing", text: "Agra’s main hotel belt, from simple guest houses to luxury resorts, close to the Taj Mahal.", scores: { "Near the venue": 2, "Near the Taj": 5, "Places to eat": 4 } },
  { name: "Agra Cantt & Sadar Bazaar", best: "Handy for trains", text: "Near the main railway station, with a lively market for evening snacks and shopping.", scores: { "Near the venue": 2, "Near the Taj": 4, "Places to eat": 4 } },
];

export const stayDates = ["29th Nov", "30th Nov", "1st Dec", "2nd Dec", "3rd Dec", "4th Dec", "5th Dec", "6th Dec", "7th Dec"];
export const roomTypes = ["Single room", "Double room", "Twin sharing", "Group booking"];

export const stayTips = [
  { q: "When should I book?", a: "Early. December is a busy season for visitors to Agra, and rooms near the Taj Mahal fill first." },
  { q: "Will there be official hotels?", a: "Partner hotels and any conference rates will be listed here once the organizers confirm them." },
  { q: "What should I pack?", a: "Layers. December days are mild, but mornings and evenings are cold and can be foggy." },
];

/* ---------- Venue ---------- */
/** Approximate directions from the city, on a 100 × 100 sketch. Not to scale. */
export const placePositions: Record<string, [number, number]> = {
  "Taj Mahal": [66, 60], "Agra Fort": [51, 74], "Fatehpur Sikri": [24, 73], "Mathura": [27, 20], "Etawah Safari Park": [82, 80], "Keoladeo National Park": [18, 47],
};

export const venueTips = [
  { q: "When can I visit the Taj Mahal?", a: "The Taj Mahal is closed to general visitors on Fridays, and 3rd December 2027 is a Friday. Plan your visit for another day." },
  { q: "What about winter fog?", a: "Morning fog is common in December and can slow trains, flights and expressway traffic. Leave some spare time if you travel early." },
  { q: "Is the venue final?", a: "The auditorium at Khandhari Campus is the proposed venue. Check this page before you book anything non-refundable." },
];

/* ---------- Sponsors ---------- */
/** `from` is the lowest tier (0 is Associate, 4 is Diamond) that would include the benefit. */
export const sponsorBenefits = [
  { name: "Logo on the conference website", from: 0 },
  { name: "Listing in the delegate guide", from: 0 },
  { name: "Exhibition stall", from: 1 },
  { name: "Logo on venue signage", from: 2 },
  { name: "Delegate bag insert", from: 2 },
  { name: "Branding in a session hall", from: 3 },
  { name: "Industry session", from: 3 },
  { name: "Main stage recognition", from: 4 },
];

export const partnerReasons = [
  { title: "Meet decision makers", text: "Heads of department, laboratory owners and consultants in one place." },
  { title: "Show, don’t tell", text: "Put instruments and software in front of the people who will use them." },
  { title: "Support training", text: "Help residents attend workshops and present their first work." },
];
