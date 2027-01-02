# APCON 2027 website

## Project overview

- Project identity: APCON 2027, the 75th Annual Conference of IAPM and IAP-ID, planned for Agra.
- The client wants to review a homepage and contact page design before awarding the project.
- Current phase: homepage implementation is approved. Keep the style guide current as the homepage evolves.
- Use the guide as the reference for colour, type, spacing, partner marks, controls, media and motion. The preview is a proposal for review.
- Payment gateway integration is not currently required.

## Agreed design direction

- Screenshots in C:\Users\Anuj\Downloads\New folder are visual inspiration, not a complete specification. Create a more polished, distinctive conference design instead of copying their layout.
- Create a coherent APCON identity using approved branding and assets. Do not assume every colour, motif, or text in reference artwork should be copied.
- The supplied brand artwork includes one main APCON logo and three partner logos. In the site header, use the APCON mark as the primary logo and present the three partner logos together on the right. Preserve each original logo asset; adjust sizing and spacing without editing logo content.
- The supplied lion and birds video is intended for the homepage hero. Keep the conference name, dates, location, and main action clearly legible against it.
- Plan an optimized, compressed, muted, looping, inline video with a poster image and reduced-motion fallback. Never autoplay audio. The client asked for no controls on background video or motion, except the hero film's sound button, which the user asked for.
- The user is considering a small, tasteful 3D accent, such as a subtle 75th Jubilee emblem or microscope detail, possibly below the hero. Keep it secondary to the video and avoid two large competing animated scenes in the opening viewport.
- If approved, React Three Fiber and Drei are candidate libraries for the 3D element. Defer scene loading, provide a static fallback, and check mobile performance.
- GSAP is a candidate for a few intentional entrances and selected reveals. Lenis is optional and must feel good on touch screens. shadcn/ui may provide accessible interface building blocks styled to match APCON. Avoid overlapping animation tools without a clear need.
- The site should be responsive, readable, keyboard accessible, and respect reduced-motion preferences.

## Content sources

- Use https://apcon2026.com/ (the previous edition) as the reference for which homepage sections and content are needed, not for its design. Do not carry over its 2026 dates, fees, people or contacts. Its partner logos are the one exception, shown as APCON 2026 partners. It replaces https://ianconbhubaneswar.com/ as the homepage reference. Create original APCON layouts, copy and imagery.
- The client supplied the six tour places and their distances from the venue in "AGRA TOURIST PLACES.docx". The `tour-*.webp` photos, except the Taj Mahal, come from that file and are for review only until usage rights are confirmed. Source event facts from APCON-approved material.

- Homepage and event identity: APCON 2027 assets and client-approved material.
- Use https://iapcon2027.com/contactus.html as a source for contact page content only. Create a new APCON-themed contact design. Do not copy its page design.
- Confirm which contact details from IAPCON belong on APCON before publishing. Do not transfer IAPCON event dates, fees, people, or venue information to APCON.
- Verify dates, venue, contact information, and event copy against material approved for APCON. Text embedded in images is not automatically approved website copy.

## Supplied assets

Original files are in C:\Users\Anuj\Downloads\assets. Copy selected files to public/assets when implementation begins, keeping originals untouched.

- WhatsApp Image 2026-12-22 at 13.57.11.jpeg — APCON 2027 75th Platinum Jubilee logo artwork. This artwork identifies the project.
- WhatsApp Image 2026-12-22 at 13.57.11 (1).jpeg — IAPM association logo.
- WhatsApp Image 2026-12-22 at 13.57.11 (2).jpeg — IAMM association logo.
- WhatsApp Image 2026-12-22 at 13.57.12.jpeg — Sarojini Naidu Medical College crest.
- WhatsApp Image 2026-12-22 at 13.57.12 (1).jpeg — tall APCON conference poster with proposed venue.
- Lion_roars_and_birds_flying_f180f562.mp4 — intended homepage hero video candidate.

## Planned routes

- / — conference homepage
- /about, /committee, /programme, /abstracts, /registration, /accommodation, /venue, /sponsors, /contact — inner pages in `app/(pages)/`, which share one layout and `pages.css`
- /style-guide — git-ignored at the user's request, so it exists only on their computer and nothing tracked may import from it. Internal visual reference for the approved theme, header/partner logo grouping, typography, colours, buttons, form controls, image treatment, and motion conventions.

## Header menu

- The menu lives in `navigation` in `components/conference.ts`, in the order of the client's handwritten list: About, Programme, Faculty, Registration, Abstracts, Sponsors ("Trade" in that list, "Exhibitor Pavilion" in 2026), Downloads, Hospitality (Hotels, Tours, Invitation Letter, General Information), Venue, Contact. It should cover every page the 2026 site has.
- On desktop the header has two rows: logos, title and Register above, the menu below. Up to 1180px wide it uses the menu button. Its glass background always shows, including at the top of the page, at the user's request.
- A link without `href` has no page or PDF yet and shows a "Soon" tag that cannot be clicked. Add the `href` when the page is built. The footer lists only links to existing pages.
- All message pages will share one design. "Message from Principal" stands in for the 2026 host's message: the client has still to confirm who it is from.
- The Invitation Letter page will let registered delegates download an official letter, so it needs registration data.

## Planned Next.js structure

    app/
      layout.tsx
      page.tsx
      contact/
        page.tsx
      globals.css
    components/
      site-header.tsx
      site-footer.tsx
    public/
      assets/
    AGENTS.md
    package.json
    tsconfig.json
    next.config.ts

Add shared components when useful to both pages. Keep event and contact content easy to update. Use semantic HTML, meaningful alt text, visible focus states, accessible navigation and controls, and responsive layouts.

## Stack candidates

- The site uses Next.js App Router, React, TypeScript and shared CSS. Font pairings under review: Agra (Eczar / Mukta, the default), Modern (Manrope / Source Sans 3), Editorial (Playfair Display / DM Sans) and Geometric (Sora / Plus Jakarta Sans), all from one Google Fonts stylesheet.
- Use Radix for custom selects and dialogs. Scroll reveals use `data-reveal` (up, down, left, right, zoom, mask) and `data-stagger` (empty for cards, which scale up one by one as each comes into view; `list` for timelines and text rows), driven by one IntersectionObserver in `components/scroll-motion.tsx` with CSS transitions. The 3D Jubilee medallion uses CSS 3D transforms only (no WebGL). Lenis enhances desktop wheel scrolling when available. Honour reduced motion and keep touch scrolling native.
- Keep JavaScript and animation costs proportionate to their visual benefit, especially on mobile.

## Decisions to confirm before final design

- Final colour palette and prominence of the supplied video.
- Whether to include a 3D accent and what it represents.
- Homepage sections and the main visitor action.
- Which IAPCON contact details are appropriate for APCON.
- Final venue and event copy, including which poster information is approved.

## Performance and responsiveness

- Fast loading and responsive behaviour are core project requirements.
- Optimize images and video for delivery. Use a video poster, avoid loading the full video eagerly when not needed, and provide a mobile fallback when appropriate.
- Avoid loading the 3D scene in the initial viewport unless it is demonstrably lightweight. Prefer dynamic loading and a poster fallback.
- Test narrow and wide screens, keyboard navigation, reduced motion, and realistic slower mobile connections.
- Monitor client-side JavaScript and animation cost. Avoid unnecessary hydration, render work, and layout shifts.

## Code quality and project organization

- Keep the folder structure clear and predictable. Group shared UI in `components/`, route-specific content in its route, and approved media in `public/assets/`.
- Use descriptive filenames and component names. Keep components focused, reuse shared patterns where doing so improves clarity, and avoid deeply nested or duplicate structures.
- Optimize code for readability, maintainability, and runtime performance. Avoid unnecessary client components, dependencies, effects, state, and repeated calculations.
- Use server components by default. Add client-side JavaScript only where interaction requires it.
- Keep design tokens and responsive rules centralized. Avoid scattering one-off styles or hard-coded values when a named token or shared component fits.
- Before adding a package, confirm that an existing platform feature or dependency cannot handle the need cleanly.

## Current repository status

- The Next.js app is scaffolded, with a workspace entry page, a style guide route and local media in public/assets, grouped as `logos` (APCON, hosts, SEM Events), `agra` (city and tour photographs), `photos` (other photographs), `video` (films and their posters), `people` (portraits, with unedited files in `people/originals`) and `partners` (APCON 2026 sponsor logos). Put new files in the matching folder, not in `public/assets` itself.
- Palettes (Royal Blue, the default, Sky Blue, Peacock, Sandstone), each with light and dark tokens, and the font pairings live in `app/theme.ts`, which generates the CSS variables. Gradients, typography, spacing, focus and motion live in `app/globals.css`. Show changes on `/style-guide`.
- Client direction: keep the blue bright, never near-black navy, including in dark mode. Gradients run between blue and white, with gold from the logo as the accent (`--accent`, `--gold-light` on blue, `--grad-gold`, `--grad-gold-deep` on white, `.button-gold` for the main action). Avoid flat section grounds: use `--grad-wash`, `--grad-wash-flip` or `--grad-band`. The client prefers the floating glass header, the blue footer with a call-to-action card, and card-based sections (programme cards, timeline, postcards). Keep these layouts. The footer opens with a blue-tinted Taj Mahal photograph and slides up over the page, which is pinned at its end (`app/footer.css`, `components/scroll-motion.tsx`). The hero carousel changes every 3 seconds. Its text follows the client's list, in order: name, Platinum Jubilee, edition, theme, venue, dates; the countdown is hidden on phones held sideways to make room. The user removed the slide box with the arrows and pause button: do not add it back. On phones the header holds only the APCON logo, Register and the menu button; the partner logos move into the menu, where the groups with sub links are accordions (one open at a time).
- The homepage hero (`components/hero-stage.tsx`) pins the film, then a pointed arch opens over it on scroll to show the photo carousel. `public/assets/video/hero-film.mp4` is a compressed copy, with its original sound, of the film the user supplied on 30 December 2026 (`Birds_flying_lion_roaring_water_14ebf803_1080p.mp4`), with the star watermark at the bottom right retouched out at the user's request; its poster matches. It always starts muted; the round button at the bottom right of the film turns the sound on and off. `jubilee-film.mp4` and `lion-hero.mp4` are earlier versions and are not used.
- Video messages, Organizing Committee and Office Bearers share `components/moving-backdrop.tsx` (CSS transforms only, paused off screen, no controls). Their styles are in `app/committee.css`. Add member names and photos in `components/conference.ts`.
- The site is always light: the user removed the dark mode switch and the floating Theme lab, so do not add them back. Saved choices from the old controls are ignored. The dark tokens and other palettes in `app/theme.ts` remain only for the local style guide.
- The visual theme is confirmed by the client; do not change it. The conference theme line shows "TBA" at the user's request (`conference.theme`) until they supply the final theme. The Organizing Secretary's message shows the same value in bold (`**` marks bold in `secretariatMessage`); the rest of it keeps the client's wording. Homepage order, set by the client: hero, Organizing Secretary's message, video messages, Organizing Committee, Jubilee milestone, highlights, plan your attendance, venue, registration fee table, hosts, Agra tours, then key dates, sponsors, save the date and the footer. The Office Bearers section is commented out in `app/page.tsx` in case it is needed again; its people and photographs show in the homepage section with the id `committee`, which the user retitled "Office Bearers". The client removed the updates, welcome ("Seventy-five years of pathology"), diagnostics and support desk sections from the homepage: do not add them back. Diagnostics stays on `/programme`. Highlights, the fee table, the venue and sponsors are styled in `app/home-sections.css`. The secretary's details, message and photo are in `components/conference.ts`. Sponsor tiers show empty logo boxes until the 2027 partners are confirmed: the user asked for the APCON 2026 logos (`public/assets/partners`) and names to be hidden, and they are commented out in `components/sponsors.tsx`.
- Event content (dates, slides, stats, schedule, programme, registration, committee roles, Agra places, travel) is in `components/conference.ts`. Fees and registration dates come from the client's "Registration Fee Structure - APCON 2027" spreadsheet and show through `FeeTable` (`components/fee-table.tsx`): the full table on `/registration`, and one category at a time on the homepage (`components/fee-picker.tsx`); fees exclude 18% GST. Messages and videos are placeholders until APCON supplies them.
- The client supplied the IAPM office bearers with photographs (`public/assets/people`), the Joint Organizing Secretary and nine committee names in "APCON 2027 website content.docx". The Vice President, Organizing Chairperson, conference Treasurer, patrons and committee members are still to come. That file also mentions PSG & Sons' Charities and PSG IMS&R, which belong to another host: do not publish them unless the client confirms.
- The client supplied the dates, theme, proposed venue, secretariat, professional conference organizer and ten-page menu in "APCON 2027 – Website Content". They live in `components/conference.ts`. Use the client's "Organizing" spelling. The venue is still proposed. The homepage venue section shows the client's university text (`university` in `components/conference.ts`); its address is Paliwal Park, while the auditorium is at Khandhari Campus, so confirm which campus the distances are measured from. The Organizing Secretary is Dr. Harendra Kumar, Principal & Dean, Autonomous State Medical College, Sultanpur; the details and message come from the client's "Welcom msg from Organising Secretary.docx" and replace Dr. S. Shanthakumari everywhere. `host` keeps the SNMC details.
- `iamm.jpg` is the International Academy of Pathology seal. The secretary's message expands IAP-ID as "International Academy of Pathology – Indian Division"; elsewhere keep "IAP-ID" until the client confirms the full name.
- Inner page copy in `components/page-content.ts` is our own draft, and the page says so where it could be taken as official. Never add invented fees, deadlines, names or hotels. The planners and contact form open the visitor's email app; nothing is stored or submitted.
- Work on the `develop` branch.
- The standalone review files in `preview/` predate the theme redesign and need regenerating before they are shared.
