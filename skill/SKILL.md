---
name: lev-family-health-design
description: Use this skill to generate well-branded interfaces and assets for Lev Family Health, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and components for prototyping print ads and marketing collateral.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

Lev Family Health is a multi-specialty medical practice (Pediatrics, Adult Primary, Family
Care, Women's Health) in Rockland County, NY. This design system is built almost entirely
from **print advertising** — there is no app or website in the source material — so most
work here is full-page ad and collateral composition, not screen UI.

If creating visual artifacts (ads, flyers, social posts, mocks), copy assets out of
`assets/` and compose from the components in `components/` and the patterns in
`ui_kits/ready-ads/`. If working on production code, copy assets and read `README.md` and
`tokens.css` and `tokens.json` to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to
build or design, ask some questions (what's the piece — an ad, a hours notice, an alert,
a Women's Health piece? which locations? is there a photo to use?), and act as an expert
designer who outputs HTML artifacts or production code depending on the need.

Hard rules to carry into anything you build: cream (never white) is the page ground;
navy carries body text and the closing band; royal carries display headlines; the closing
band with the navy lockup and both locations ends every full-page piece; no icons, no
emoji; testimonials are initials-only and verbatim; community terms (zman, Motzei
Shabbos, voch) run without translation; never promise wait times or make a clinical claim.
