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
- Plan an optimized, compressed, muted, looping, inline video with a poster image, visible mute/unmute control, and reduced-motion fallback. Never autoplay audio.
- The user is considering a small, tasteful 3D accent, such as a subtle 75th Jubilee emblem or microscope detail, possibly below the hero. Keep it secondary to the video and avoid two large competing animated scenes in the opening viewport.
- If approved, React Three Fiber and Drei are candidate libraries for the 3D element. Defer scene loading, provide a static fallback, and check mobile performance.
- GSAP is a candidate for a few intentional entrances and selected reveals. Lenis is optional and must feel good on touch screens. shadcn/ui may provide accessible interface building blocks styled to match APCON. Avoid overlapping animation tools without a clear need.
- The site should be responsive, readable, keyboard accessible, and respect reduced-motion preferences.

## Content sources

- Use https://ianconbhubaneswar.com/ as inspiration for homepage sections and interactions. Create original APCON layouts, copy and imagery. Source event facts from APCON-approved material.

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
- /contact — contact page with APCON-themed presentation and confirmed contact content
- /style-guide — internal visual reference for the approved theme, header/partner logo grouping, typography, colours, buttons, form controls, image treatment, and motion conventions.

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

- The style guide uses Next.js App Router, React, TypeScript and shared CSS. Use Manrope 800 for display titles and 700 for headings. Use Source Sans 3 for body copy, navigation and controls. The app and preview load both families from Google Fonts with system fallbacks.
- Use Radix for custom selects and dialogs. Use GSAP for entrances and the dimensional Jubilee accent. Lenis enhances desktop wheel scrolling when available. Honour reduced motion and keep touch scrolling native.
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

- The Next.js app is scaffolded, with a workspace entry page, a style guide route and local media in public/assets.
- Edit the palette in `app/theme.ts` and shared typography, spacing, focus and motion in `app/globals.css`. Show changes on `/style-guide`.
- The standalone review file is `preview/APCON 2027 - Style guide.html`. It includes the local artwork and film and can be opened without a development server.
