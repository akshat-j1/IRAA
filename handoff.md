# IRAA Jewellery Landing & Bridal Page — Project Handoff

Updated 2026-12-27 IST. The static HTML, CSS, and vanilla JavaScript site is in [akshat-j1/IRAA](https://github.com/akshat-j1/IRAA) on `main`. The implementation baseline on GitHub is [`9808bea`](https://github.com/akshat-j1/IRAA/commit/9808bea660b751dbb35dc683d160bab2b51b8d0b), authored and committed as `akshat-j1`.

Both pages are implemented. All **44 approved image assets** in the current scope are integrated and pushed. That includes **39 originally scoped assets and five Bride’s Checklist cutouts**. No asset is pending in the approved generation manifest.

## Landing page

- [`index.html`](index.html) has a sticky header, expandable desktop mega menu, mobile drawer with nested categories, and a five-slide **5:2** hero carousel with swipe, keyboard arrows, and diamond navigation dots. The carousel advances through user controls.
- The first hero uses the clean IRAA bridal artwork with a live HTML headline and call to action. The first hero and the menu’s All Bridal card link to [`bridal.html`](bridal.html).
- All 16 mega-menu photos are installed, covering six promos, seven wedding cards, and three gifting cards. The main navigation also uses the existing product images and icons configured in [`js/menu-data.js`](js/menu-data.js).
- The landing sections cover IRAA Collections, Find Your Perfect Match, Trending Now, IRAA World, New Arrivals, Styling 101 With Diamonds, Exchange Programme, Curated For You, gifting, Old Gold Exchange, and IRAA Experience. The Exchange Programme displays the approved family poster and announces the demo preview state when activated.

## Bridal page

[The Bridal page](bridal.html) has a sticky header and section navigation, a global **Pause animations** control, and CSS and JavaScript support for reduced motion. The reference study and target timings are recorded in [`motion-spec.md`](motion-spec.md).

| Phase | Current implementation |
| --- | --- |
| 0 · Motion study | Recorded the reference behavior at desktop and mobile sizes and documented measured and estimated values. |
| 1 · Explore the Traditions | Four interactive book spreads for Bengali, South Indian, North Indian, and Marathi brides. Each has a portrait and two detail photos. The page supports arrow controls, keyboard navigation, swipe, and chapter buttons. Mobile clipping was fixed and the Marathi portrait uses the approved higher crop. |
| 2 · Save Your Date | Two alternating photographs, a demo date form, a wax seal and card flip, a live countdown, and a Change Date control. |
| 3 · Wedding Moodboard | All seven images are integrated across the initial board and the inspiration picker. Cards support dragging and move buttons, and the board supports adding notes and resetting. |
| 4 · Bride’s Checklist | All five transparent cutouts are installed for Attire, Makeup, Jewellery, Photography Poses, and Venue. The checklist includes an invitation pulse, selection ticks, a live counter, a summary, and reset. The mobile Makeup cutout was adjusted to clear the tick badge. |
| 5 · Bridal Bliss | A vertical loop reuses four existing IRAA photos. Category controls select each story, and the loop responds to local Pause/Play, global pause, reduced motion, and viewport visibility. |
| 6 · Community, Contact & Store Locator | A demo community form with settling CSS petals and a confirmation card, plus Book Appointment, Talk to Expert, and Find a Store tabs and the footer. |

The bridal forms are demos. They send and store no submissions.

## Image delivery and version history

- The 44 integrated images are the first hero, Exchange Programme poster, 16 menu photos, 12 bridal chapter photos, two Save Your Date photos, seven Moodboard photos, and five checklist cutouts. The approved exports are sRGB WebP under 400 KB. The checklist cutouts are 600 × 750 with alpha transparency.
- Anti Gravity produced and staged the imagery with Nano Banana. Codex reviewed the exports and mobile crops, wired the assets into the site, and verified them in Chrome. The local `iraa-image-delivery/` directory holds the source canvases, previews, and manifest. The local image brief and generation prompts document how the batches were produced. These materials are separate from the committed site assets.
- [`950461f`](https://github.com/akshat-j1/IRAA/commit/950461f) delivered the trimmed hero banners, landing imagery, and Bridal Phases 1–3. [`88a1079`](https://github.com/akshat-j1/IRAA/commit/88a1079) added Phases 4–6 and cross-page links. [`9808bea`](https://github.com/akshat-j1/IRAA/commit/9808bea660b751dbb35dc683d160bab2b51b8d0b) integrated the final image set and the associated responsive and accessibility fixes.

## Verification completed

- Both pages passed the local Chrome smoke pass at **1440 × 900** and **390 × 844**. The tested flows had zero JavaScript exceptions, failed requests, or automated axe violations.
- Checks covered the hero ratio and links, carousel and bridal book keyboard controls, desktop menu images, mobile touch opening the drawer and turning the bridal book, photo rendering, demo forms, Moodboard presets and move buttons, checklist progress and badge clearance, global pause, mobile reduced motion, Bridal Bliss categories, and the store tab.
- Verified the final 44 published image files against their approved local exports. The bridal book’s chapter button names and number contrast were corrected during QA.

## Deferred and open

- Six navigation thumbnail sheets were deferred. They would produce 54 dedicated crops under `assets/nav/`. This release uses the existing images and icons. The optional edits to the inactive sixth and seventh hero artworks were also deferred.
- A complete keyboard-only walkthrough and a fresh effect-by-effect comparison against the original reference are open if strict handoff acceptance is required. One known gap is the checklist counter’s 90 ms update delay in reduced-motion mode, where the spec calls for an immediate update.

## Local preview and key files

Run the static preview from the repo root.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/index.html` and `http://127.0.0.1:4173/bridal.html`. The landing interactions live in [`js/main.js`](js/main.js) and [`js/menu-data.js`](js/menu-data.js). Bridal behavior and styling live in [`js/bridal.js`](js/bridal.js) and [`styles/bridal.css`](styles/bridal.css). Use [`motion-spec.md`](motion-spec.md) and [`bridal-agent-prompt.md`](bridal-agent-prompt.md) for the original motion and interaction requirements.
