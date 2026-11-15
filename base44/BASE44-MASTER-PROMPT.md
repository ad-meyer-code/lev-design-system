# BASE44 MASTER PROMPT: Lev Family Health website upgrade

Paste STAGE 0 first, then one stage at a time. Wait for Base44 to finish and check the result before pasting the next stage. Never paste the API key into the prompt. It goes only in Base44's secrets.

---

## STAGE 0: Context (paste first)

You are upgrading the existing copy of levfamilyhealth.com in this app. Keep the current content as the starting point, then fix, restructure and redesign it as described in the stages I send. Do not rewrite everything at once. After each stage, stop and wait for me.

**ONE BRAND.** The practice is **Lev Family Health**. Tagline: **"Care with Lev."** Never use "Lev Pediatric", "Lev Health", "Urgent Care" or "Family Care" as a name or service. Rockland County, NY.

**Four service lines, plus Women's Health:**
1. Pediatrics
2. Adult Primary Care
3. Acute Care
4. Behavioral Health
5. Women's Health (its own sub-brand, see Stage 3)

**Locations**
- **Pomona:** Evergreen Uptown Mall, 1581 US-202, Pomona, NY 10970. Phone 845-579-5700.
- **Monsey:** Town Square Mall (Evergreen), 77 Route 59, Monsey, NY 10952. Phone 845-356-2273.
- General email: office@levfamilyhealth.com. Women's Health email: womenshealth@levfamilyhealth.com.
- Online booking and patient portal (Healow): https://healow.com/apps/practice/pomona-management-co-inc-29072?v=2&t=2

**Hours are never typed in by hand.** See "LIVE HOURS" in Stage 4. Until then, show "Call for today's hours" and do not display static hours anywhere.

**Insurance accepted:** Fidelis Care, MVP, Molina, HealthPlus. Fidelis and Molina are the largest, so show them first and biggest. Do not claim any other plans.

**Privacy and compliance.** No patient data, billing data or internal numbers in this app. No medical claims beyond what is written here. No fake reviews, no invented statistics, no stock testimonials. Any form that collects health information must say "Do not include sensitive medical details. Call us or use the patient portal."

---

## STAGE 1: FIXES

Audit the current site and fix what is broken before designing anything:
- Broken links, dead buttons, missing images, console errors.
- Mobile layout: every page must work at 375px wide. Tap targets at least 44px.
- Every page gets a unique title, meta description and a single H1.
- Alt text on every image.
- Phone numbers are tap-to-call. Addresses open Maps.
- Remove any mention of "Urgent Care", "Lev Pediatric", "Lev Health", or any provider not on the Care Team list below.
- Fast loading: compress images, lazy-load below the fold.
- Accessibility: contrast AA minimum, visible focus states, keyboard navigation.

Report what you fixed as a short list. Then stop.

---

## STAGE 2: BRAND

Apply the Lev Family Health design system.

**Colors**
- Cream `#F9F6DF` (page background)
- Navy `#091F3E` (text, dark sections)
- Royal `#2A50A3` (primary buttons, links)
- Sky `#55B7E7` (accents, highlights)
- Women's Health bright pink `#EE4385` (Women's Health page ONLY)

**Type.** The brand fonts are Martina Plantijn Light (headlines) and Graphik (body). They are not licensed for web use yet. Use stand-ins: **Cormorant Garamond** for headlines and **Inter** for body. Set them as CSS variables `--font-display` and `--font-body` so the real fonts can be swapped in later with one change.

**Logos.** Uploaded SVG files, use them as-is. Never redraw, recolor, stretch or add effects:
- `lev-family-health-primary.svg`: header on cream
- `lev-family-health-white.svg` and `lev-family-health-navy.svg`: on dark or navy backgrounds
- `lev-family-health-black.svg`: print and one-color use
- `lev-mark.svg` and `lev-mark-reversed.svg`: favicon, small spaces
- Women's Health: `lev-womens-health-primary.svg`, `-light.svg`, `-deep.svg`, `-figure.svg`, `-figure-light.svg`, and the marks `lev-mark-womens.svg`, `lev-mark-womens-figure.svg`
- Clear space around the logo equals the chevron height. Minimum width 140px on screen.

**Look and feel.** Calm, warm, trustworthy, premium but approachable. Generous whitespace, large serif headlines, soft rounded cards, subtle motion (fade and rise on scroll, gentle hover lifts). Respect "reduce motion." No stock-photo clichés.

Apply to header, footer, buttons, cards, forms. Then stop.

---

## STAGE 3: PAGES

Build or rebuild exactly these pages, in this navigation order. No others.

1. **Home:** Hero with "Care with Lev", Book Now and Call buttons, today's hours for both locations (live, from Stage 4), the four service lines plus Women's Health, insurance strip, care team preview, and a short "Welcome" section.
2. **Pediatrics**
3. **Adult Primary Care**
4. **Acute Care:** same-day visits for non-emergency illness and injury. Add: "For emergencies call 911."
5. **Behavioral Health**
6. **Women's Health:** its own sub-brand page. Pink `#EE4385` accents, Women's Health logos. **Gynecology care only.** Include GYN ultrasound (ultrasound is GYN-only, never offered as a general service). Do NOT mention any "bodeket" or similar claim. Contact: womenshealth@levfamilyhealth.com.
7. **Care Team**
8. **Locations & Hours:** both locations, map, directions, live hours.
9. **Insurance:** the four logos, "Call to verify your plan."
10. **Welcome Mama:** keep the existing content and update it to the new design.
11. **Ask Dr. Hirsch:** keep the existing content and update it to the new design.
12. **Book:** the Healow link as the main button, plus phone.
13. **Contact**

Write copy plainly and warmly. Do not invent services, procedures, statistics or credentials. If a section needs information I haven't provided, use a clearly marked placeholder: `[TO CONFIRM]`.

**Care Team page.** Photos are in the uploaded files. Use initials in a circle for anyone without a photo. Never use stock photos or AI-generated faces. Do not list any other staff.

| Provider | Credentials | Photo |
|---|---|---|
| Dr. Shari Hirsch | MD | `Shari-Hirsch.jpg` |
| Levine | FNP-BC | initials |
| Dr. Chesner | MD. Monsey, Fridays | initials |
| Chait-Huppert | FNP | initials |
| Shaina Rosenwasser-Selzer | FNP, WHNP | `Shaina-Rosenwasser-Selzer.jpg` |
| Jeremy Bienenfeld | PA-C | `Jeremy-Bienenfeld.jpg` (use `_small` for thumbnails) |
| Caban | PA-C | initials |
| Natalie Zenou | PA-C | initials. Bio `[TO CONFIRM]` |

Use only the names, titles and credentials above. Do not invent first names, bios or specialties. If a field says `[TO CONFIRM]`, leave that marker visible so I can fill it in.

Build one page at a time if needed. After Women's Health and Care Team, stop.

---

## STAGE 4: FEATURES

### LIVE HOURS (from Google, not typed by hand)

Hours change often. Google Business Profile is the master. The site must read from Google and never store hours itself.

**Backend function** `getHours`, server-side only:
- Calls Google **Places API (New)** Place Details: `GET https://places.googleapis.com/v1/places/{PLACE_ID}`
- Header `X-Goog-Api-Key` from secret `GOOGLE_MAPS_API_KEY`
- Header `X-Goog-FieldMask: regularOpeningHours,currentOpeningHours,displayName`
- Place IDs from secrets `PLACE_ID_POMONA` and `PLACE_ID_MONSEY` (set these exactly as secrets, not in code):
  - Pomona: `ChIJj-QSbOPdwokReksLfx3MpNE`
  - Monsey: `ChIJkxP5GJrnwokROdiITnedNUc`
- Cache each result for about 60 minutes. If Google fails or times out, serve the last good copy and show "Hours last updated [time]". If there is no cached copy, show "Call for hours" and the phone number.
- The API key never reaches the browser.

**Display**
- A reusable Hours component: a weekly list for each location, today highlighted, plus an "Open now / Closed" badge from `currentOpeningHours.openNow`.
- Use it on Home, Locations & Hours and the footer.
- If Google returns special or holiday hours (`currentOpeningHours`), show them in a notice banner for the date range.
- Never display a hard-coded schedule. If a location's hours look wrong, the fix is in the Google Business Profile, not in this app.

**Expected result today (for testing only, do not hard-code):**
- Pomona: Sun–Thu 10:00 AM–8:00 PM, Fri 10:00 AM–12:30 PM, Sat closed.
- Monsey: Mon–Thu 9:00 AM–9:00 PM, Fri 9:00 AM–2:00 PM, Sun 11:00 AM–9:00 PM, plus a Motzei Shabbos opening. Google currently lists Sat 7:00–11:00 PM, which is a placeholder. The real rule is one hour after Shabbos ends.

### Other features
- **Book:** every "Book" button goes to the Healow link. Open it in a new tab.
- **Contact form:** name, phone, preferred location, message. No medical details (use the warning text above). Sends to office@levfamilyhealth.com. Spam protection (honeypot plus rate limit).
- **Click-to-call and directions** on every location card.
- **Insurance strip** component reused on Home and Insurance.
- **Sticky mobile bar** with Call, Directions, Book.
- **SEO:** LocalBusiness / MedicalClinic structured data for each location (name, address, phone; hours read from the same live source), sitemap, Open Graph images.
- **Google reviews:** do not copy review text. Link to the Google listing only.

Stop after the hours function works. I will test it.

---

## RULES FOR EVERY STAGE
- Do only what the stage says. Don't add pages, services, staff or claims.
- Anything unknown: `[TO CONFIRM]`, never a guess.
- No emojis in copy. Short sentences. Warm, direct tone.
- After each stage, give a short summary and the list of any `[TO CONFIRM]` items, then wait.

---

## ASSET FILES TO UPLOAD (attach to the chat)
- **Logos:** all 13 SVGs from `logos-svg/`.
- **Insurance:** `insurance-logos/`. Use the "color" versions on cream and the "on-navy" versions on navy. HealthPlus is low-resolution, so keep it small.
- **Photos:** `staff-photos/`: Shari-Hirsch.jpg, Shaina-Rosenwasser-Selzer.jpg, Jeremy-Bienenfeld.jpg, Jeremy-Bienenfeld_small.jpg
- **Reference:** `Brand-Guidelines-2026-08-25.pdf`

Repo with all assets: https://github.com/Jampr-media/lev-design-system (the `base44/` folder, plus `assets/` for the SVGs).

## STILL TO CONFIRM (not for Base44, for you)
- Photos: Temima, Victoria, Blimie, Dr. Chesner, Natalie Zenou. Natalie's bio comes later.
- Full first names for Levine, Chait-Huppert and Caban.
- Monsey Google hours: Friday closing (Google says 2:00 PM, you said 2:45) and Motzei Shabbos.
- Duplicate empty Google listing at 1581 US-202. Claim and merge it.
- Real brand fonts (JAM holds the licences).
