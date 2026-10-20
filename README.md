# Lev Family Health — Design System

The versioned source of truth for Lev's visual identity. Mirrors the **Lev Family Health
Design System** in Claude Design, which is where day-to-day design work happens.

Colour and logo values come from the master vector file (`assets/source/Lev-logos-master.ai`,
1 Jul 2026), which is the authority. Type, scale, spacing and component patterns are measured
off the produced ad library.

Compiled by JAM Strategic Communications. Last synced from Claude Design: **20 Oct 2026**.

Open `reference/index.html` for the whole system on one page.

---

## What's in here

```
tokens.json                     canonical tokens: colour, type, spacing, radii, shadow
tokens.css                      generated from tokens.json, plus @font-face rules
styles.css                      link this one file: imports tokens.css + components/bundle.css
fonts/                          Graphik + Martina Plantijn (see Fonts below)

foundations/                    colour, typography, logo, shapes, layout & spacing
guidelines/                     brand rules, mission & values, page architecture, shapes,
                                iconography, illustration style, pattern run/repeat, stationery
components/*.html               standalone specimen pages, one per component
components/<Name>/              React component: README, props (.d.ts), live preview
components/src/                 the .jsx sources
components/bundle.js / .css     compiled components (window.LevFamilyHealthDesignSystem_985b4f)
subbrands/womens-health.html    blush ground, magenta accent, pill service list

ui_kits/ready-ads/              three full ad recreations: Summer Hours, HIB Alert, Women's Health
templates/new-patient-welcome/  welcome letter (HTML + .docx) and trifold brochure
ad-library.md                   patterns across the produced work, and where it breaks the rules
assets/                         13 vector lockups and marks (SVG)
assets/Ads, Signage, Collateral, Interiors   the 160 produced pieces
assets/reference/               stationery, icon, illustration and pattern references
assets/source/                  the master Lev logos.ai
docs/                           the Brand Guidelines deck
reference/index.html            the whole system as one self-contained page
skill/SKILL.md                  Agent Skills definition for building with this system
```

---

## Brand identity

**One practice.** Lev Family Health. **Two homes.** Monsey (Town Square Mall) and Pomona
(Evergreen Uptown Mall). Locations are modifiers, never separate brands.

**Who we are.** *Lev*: we bring heart to every interaction. *Family*: we treat patients like
family. *Health*: clinical excellence before all else.

**Mission.** Lev means heart, and that's the standard we hold ourselves to. Lev Family Health
cares for families in Rockland County across every stage of life, from a child's first checkup
through an adult's ongoing care. We care for mothers and children together, and we treat mind
and body as one. We are one practice with two homes, in Monsey and Pomona. We treat every
patient like family, which means we go the extra mile, we meet people where they are, and we
don't turn anyone away.

**Core values.**
1. **Heart in every interaction.** Every call, every check-in, every visit.
2. **Every patient is family.** If we wouldn't do it for our own, we don't do it here.
3. **We meet patients where they are.** Culturally fluent, communally present, accountable.

**Message order.** One practice for the whole family → mothers and children together → mind
and body as one → two locations, same record → walk-in availability → insurance access.

**Rules.** One name. One look. Primary care leads; walk-in is a convenience, not the headline.
No wait-time promises, no superlatives, no clinical claims.

---

## Visual foundations

- **Colour.** Cream `#F9F6DF` is the ground, never white. Navy `#091F3E` carries body text and
  the closing band. Royal `#2A50A3` carries display headlines, chips and the chevron. Sky
  `#55B7E7` carries shape accents and logo arcs. Black is for the wordmark only.
- **Women's Health** runs its own colourway: blush `#F7CADD` ground, magenta `#C2336A` and pink
  `#EE4385` accents, near-black display type. Launch pieces use a deeper pink ground
  (`lev-wh-pink-ground` `#F7BEDF`); the reversed lockup sits on berry (`lev-wh-berry` `#B2347D`).
  The master Lev Family Health lockup and navy band still close every piece.
- **Type.** Martina Plantijn Light for display: sentence case, line-height .95, two to four
  words per line, never bold, italic or caps. Graphik for everything else. Public-health alert
  headlines are the one exception: Graphik Semibold, all caps.
- **Layout.** Eyebrow → headline → standfirst → evidence → service chips → navy closing band.
  8% page margin, band at 13% of page height, 8pt spacing scale.
- **Shapes.** Quarter arc, square, chevron, lifted from the mark. Two per page at most, on
  opposite corners, bleeding off the edge.
- **No icons, no emoji.** Communication runs through type and the three shapes.

Full detail lives in `foundations/`, `guidelines/` and each component's README.

---

## Logo suite

Ten lockups are sanctioned: four Lev Family Health, five Lev Women's Health, and the short
**Lev Health** lockup (wordmark with no descender, Family Health colourways), approved
26 Aug 2026. Plus four marks. Clear space equals the chevron height on all sides; minimum
width 1.25 in print / 140 px on screen.

---

## Open items

1. **Lev Health lockup file.** Sanctioned as the tenth, but it is not in the master
   `Lev logos.ai` and there is no SVG in `assets/`. Add it to the master file, then export.
2. **Production fonts.** The files in `fonts/` are a Martina Plantijn trial cut and a Graphik
   set marked personal use only. JAM holds the real licences; swap in the purchased files
   before anything prints or ships. The Martina Plantijn trial is missing glyphs (the colon
   among them).
3. **Ad library conflicts.** Where produced work and the rules disagree, `ad-library.md`
   lists the conflict. Until someone rules on it, follow the rule, not the ad.

---

## Fonts

Graphik (Commercial Type) and Martina Plantijn (Klim Type Foundry) are licensed to JAM.
`tokens.css` loads the files in `fonts/`; Figtree and Spectral are fallbacks only.
