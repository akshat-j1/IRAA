# IRAA Bridal Page (`bridal.html`) — Phase 0 Motion Specification

Reference studied live at **1440×900** (desktop) and **390×844** (mobile). No forms were submitted, no other tabs were inspected, and no source code, text, images, video, fonts, or logos were copied.

Every value is marked **`measured`** (computed styles, Web Animations API keyframes, or DOM bounding rects from the reference) or **`estimated`** (visual observation / planned adaptation where interactive submit states were not triggered).

---

## Global Tokens & Implementation Strategy (for `bridal.html`)
- **Typography:** `Playfair Display` (headings/display serif), body `≥ 16px`, small labels `≥ 13px`.
- **Palette:** text `#222222`, soft text `#3b332d`, accent `#6c151c`, surfaces `#fffdf8` and `#fdfcf8`.
- **Radius:** `7px` to `18px`.
- **Measured durations and easings override the token list** — do not round them to `150/240/300/320/350/420/450ms`.
- **Global "Pause animations" button:** One accessible toggle button stops all ambient loops (petals, mood float, checklist drift) immediately.
- **Performance rules (overriding reference where needed):**
  - Animate `transform` and `opacity` **only** (never `max-height`, `filter`, `box-shadow`, or layout properties).
  - Desktop backdrop keeps the fixed look using a **`position: fixed` layer behind content** (never `background-attachment: fixed`); scrolls normally on mobile (`<= 767px`), using original art.
  - Pause all ambient loops (`petals`, `moodFloat`, `bcDrift`, `Bridal Bliss`) when off-screen via `IntersectionObserver` or when **"Pause animations"** is active.
  - Under `prefers-reduced-motion: reduce`: replace page turns, 3D envelope/card flips, drifting petals, and floating books with simple opacity fades or static states.
- **No forms send or store data.** All forms will be explicitly labelled as demos.
- **Placeholder assets:** Image quota is currently exhausted; new `assets/bridal/*` images will use labelled `.asset-missing` placeholders until generated.

---

## Global Background & Floating Petals

| Property | Reference Value | Basis | IRAA Adaptation |
|---|---|---|---|
| Backdrop attachment (1440px) | `fixed`, `cover`, `no-repeat` | `measured` | `position: fixed; inset: 0; z-index: -1;` layer behind content (no `background-attachment: fixed`) |
| Backdrop attachment (390px) | `scroll`, `900px auto` | `measured` | Scrolls normally (`position: absolute` on page wrapper) |
| Ambient petal count | Sec 1: 14 (8 animated, 6 static); Sec 2: 5 (3 animated, 2 static); Sec 6a: 5 settling | `measured` | Restraint: 6–8 animated petals per band max, paused off-screen |
| Drift A | `rotate(85deg) skew(12deg,0)` → `(-34px,46px) rot -70deg` → `(-70px,96px) rot -150deg scale(1.08)` → `(-26px,52px) rot -232deg` → `rot -360deg`; `7000ms`, delay `0ms`, `ease-in-out`, `infinite` | `measured` | `transform` only (no animated `drop-shadow` filter) |
| Drift B | `rotate(-35deg) skew(8deg,0)` → `(48px,-40px) rot 90deg` → `(96px,28px) rot 200deg scale(1.12)` → `rot 360deg`; `7500–8500ms`, delay `0–1200ms`, `ease-in-out`, `infinite` | `measured` | `transform` only |
| Drift C | `rotate(120deg) skew(15deg,0)` → midpoint `(44px,82px) rot 180deg scale(0.92)` → `rot 360deg`; `6000–9000ms`, delay `0–2000ms`, `ease-in-out`, `infinite` | `measured` | `transform` only |
| Drift D | `rotate(30deg) skew(10deg,0)` → `(-56px,60px) rot -110deg scale(1.06)` → `(30px,110px) rot -220deg scale(0.95)` → `rot -360deg`; `9000–10000ms`, delay `0–1600ms`, `ease-in-out`, `infinite` | `measured` | `transform` only |
| Drift E | `rotate(155deg) skew(8deg,0)` → `(70px,54px) rot 130deg` → `(18px,108px) rot 280deg scale(1.1)` → `rot 360deg`; `8000–11000ms`, delay `0–600ms`, `ease-in-out`, `infinite` | `measured` | `transform` only |
| Reduced motion | — | — | Static subtle petals (`animation: none`) |

---

## 1. "Explore the Traditions" — Book-Style Page-Turn Slider

- **Trigger:** Arrow click, swipe/drag, shelf spine click, or `ArrowLeft`/`ArrowRight` (keyboard actions snap with minimal/zero turn animation if preferred, or quick fade).
- **Stage & geometry:**
  - Perspective: `2600px` (`measured`), left spine origin `0 50%` (`measured`).
  - Desktop book container: `953×630` (`measured`); stepped shelf spines on right: `130px` wide, heights `580 / 542 / 504px` (`measured`).
  - Mobile (`390px`): column stack (`327×776` stage), book `327×560`, shelf becomes horizontal row below (`270×190`) (`measured`).
- **Motion choreography:**
  - Book shell (`#bookOpen`): `transform: none` → `rotateY(-16deg) translateX(-1%) scale(0.985)` and return; `900ms`, delay `0ms`, `cubic-bezier(0.22, 0.8, 0.2, 1)` (`measured`).
  - Turning page sheet: `rotateY(0deg)` → `rotateY(-172deg)`, `opacity: 1` until `99%` then `0`; `850ms`, delay `0ms`, `cubic-bezier(0.22, 0.8, 0.2, 1)` (`measured`).
  - Outgoing left/right page content: `opacity: 1 → 0`, `250ms` (`measured`). Outgoing polaroid accents: `opacity: 1 → 0`, `200ms` (`measured`).
  - Incoming page content & polaroids: `opacity: 0 → 1`, `450ms`, delay `120ms` (`measured`).
  - Closed shelf spines hover: `transform` lift, `600ms cubic-bezier(0.22, 0.8, 0.2, 1)` (`measured`).
  - Arrow buttons (`46×46`): `300ms` (`measured`).
- **Reduced motion:** Simple `150ms` crossfade, zero `rotateY`.

---

## 2. "Save Your Date" — Envelope, Wax Seal & Live Countdown Card

- **Trigger:** Click "Seal / Reveal" button (demo-only — no data sent or stored).
- **Stage & geometry:**
  - 3D flip container: `perspective: 2400px` (`measured`), desktop `1240×938`, mobile `339×676` (`measured`).
  - Resting envelope tilt: `rotate(1.6deg)` (`measured`), settle transition `1100ms cubic-bezier(0.22, 1, 0.36, 1)` (`measured`).
  - Alternating photo strips: two stacked cards swapping `.at-front` / `.at-back` with tilt `~-3.2deg` vs `+3.6deg` and scale `1.0` vs `0.93`; `1500ms cubic-bezier(0.62, 0.01, 0.24, 1)` (`measured`).
  - Mobile (`390px`): strip stack becomes compact horizontal banner (`315×164`) above envelope; same `perspective: 2400px` (`measured`).
- **Motion choreography:**
  - Card flip (front form → back countdown): `rotateY(0deg → 180deg)` (`backface-visibility: hidden`); `1150ms`, delay `0ms`, `cubic-bezier(0.45, 0.05, 0.15, 1)` (`measured`).
  - Back-face reveal items (eyebrow, date, divider, 4 countdown tiles, footer): start `opacity: 0; transform: translateY(14px)` (`measured`). Settle to `opacity: 1; transform: translateY(0)` over `420ms` with `~70ms` stagger starting around `350ms` into flip (`estimated` — form submission was prohibited).
  - Wax seal stamp: starts `scale(2.6); opacity: 0` (`measured` on `#rcSeal` pattern), stamps to `scale(1); opacity: 1` over `350ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`estimated`).
  - Date tiles: hover/focus `transform` settle, `420–500ms cubic-bezier(0.25, 1, 0.5, 1)` (`measured`).
  - Primary seal button: `350ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`).
  - **Envelope & flip (approved):** No hinged flap. Use the static envelope graphic inside the measured 3D card flip (`rotateY(180deg)`, `1150ms`, `cubic-bezier(0.45, 0.05, 0.15, 1)`).
- **Reduced motion:** Instant swap + `150ms` opacity fade, no 3D flip.

---

## 3. "Wedding Moodboard" — Journal Paper, Pinned Photos & Controls

- **Trigger:** Scroll into view (settle), add/reset/move button clicks, pointer drag (with accessible button alternatives for keyboard/touch users).
- **Stage & geometry:**
  - Stage: `perspective: 1600px`, transition `650ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`).
  - Floating journal book: `moodFloat` loop `9000ms ease-in-out infinite`, `rotate(-1.2deg) translateY(0)` ↔ `rotate(-0.7deg) translateY(-10px)`, `opacity: 0.96` (`measured`).
  - Desktop pinned items: 14 items (7 photos, 5 memos, 2 labels) rotated `-5.0deg` to `+6.0deg` (`measured`). Mobile (`390px`): 10 visible items on `331×624` stage (`measured`).
- **Motion choreography:**
  - Scroll settle: `.awaiting` (`opacity: 0`) → `.settled` (`opacity: 1`), `450ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`).
  - Drag/position/reset item transition: `transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`); direct `transform` updates during active drag (`transition: none`).
  - Photo placeholder reveal: `scale(0.96) → 1`, `opacity: 0 → 1`, `280–300ms` (`measured`).
  - Asset picker drawer: `translate(28px, 14px) scale(0.96); opacity: 0` → `none; opacity: 1`, `opacity 420ms`, `transform 580ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`).
  - Action buttons: `350ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`).
- **Reduced motion:** Stop `moodFloat`; instant position updates on move/reset; `150ms` opacity fade for drawer.

---

## 4. "Bride's Checklist" — 5 Interactive Categories & `"x of 5"` Counter

- **Trigger:** Scroll into view, clicking/toggling any of the 5 items (`Attire`, `Makeup`, `Jewellery`, `Photography Poses`, `Venue`).
- **Motion choreography:**
  - Floating category cutouts: `transform` transition `550ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`). Ambient `bcDrift` loop `9000–11000ms` (delays `0, 400, 700, 1000, 1300ms`), `ease-in-out` (`measured`), paused off-screen.
  - Label tag: `350–400ms` (`measured`).
  - Checkbox tick: `350ms` (`measured`). Invite pulse (`bcInvite`): runs **twice** (`animation-iteration-count: 2`, `2600ms ease-in-out`) and then stops.
  - Counter (`"x of 5"`): crisp `150ms` opacity/transform tick (`estimated` — hidden initially in reference).
  - Results panel reveal: reference uses `max-height 900ms, opacity 700ms` (`measured`); IRAA will use `transform + opacity` (`420ms`) instead of layout-thrashing `max-height`.
  - Controls/arrows: `350ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`).
- **Reduced motion:** Stop `bcDrift`; instant tick & counter update.

---

## 5. "Bridal Bliss" — Looping Visual & Category Rail

- **Trigger:** Enters viewport (starts/resumes), click Pause/Play button, select category tile.
- **Stage & geometry:**
  - Looping visual frame: `281×516` desktop → `199×370` mobile (`measured`). Reference uses autoplaying muted `<video>`; IRAA will render an image-based looping crossfade/pan visual from our own images **with a clear Pause/Play button** (no unpausable autoplay!).
  - Category rail tiles: active tile scales to `scale(1.09)` over `320ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`).
  - Label color transition: `200ms` (mapped to `240ms` token) (`measured`).
- **Reduced motion:** Loop starts paused on still frame; active tile swaps cleanly without scale zoom.

---

## 6. Community (Rose-Petal Background) & Contact / Store Locator

### 6a. Community & Seal Card
- **Settling petals (5 petals on scroll into view):** `rcSettle` `1500ms cubic-bezier(0.22, 1, 0.32, 1)`, 1 iteration: `translateY(-90px) rotate(-25deg) opacity: 0` → `60%: opacity: 0.9` → `translateY(0) rotate(6deg) opacity: 0.82` (`measured`).
- **3D confirmation flip:** `perspective: 2400px`, `rotateY(180deg)` over `1150ms cubic-bezier(0.45, 0.05, 0.15, 1)` (`measured`).
- **Wax seal stamp:** `scale(2.6) opacity: 0` → `scale(1) opacity: 1` (`measured` start state; `350ms` settle `estimated`).
- **Buttons:** `300–350ms cubic-bezier(0.2, 0.8, 0.2, 1)` (`measured`).

### 6b. Contact / Store Locator Tabbed Card (3 contact actions + locator)
- **Trigger:** Tab switch click (`Book Appointment`, `Talk to Expert`, `Find a Store`).
- **Motion choreography:**
  - Container: `perspective: 1500px` (`1080×577` desktop; `323×669` mobile) (`measured`).
  - Tab button: `240ms` (`translateY(7.5px) → 0px` on active tab) (`measured`).
  - Outgoing flip sheet (`gtFlipPageUp`): `680ms` (`rotateX(0deg → 34deg → 76deg → 96deg)`, `opacity: 1 → 0`) (`measured`).
  - Shade overlay (`gtFlipShade`): `680ms` (`opacity: 0 → 0.34 → 0.62 → 0.2`) (`measured`).
  - Backing card subtle dip (`gtBackingReact`): `680ms` (`translateY(0 → 2px → 0)`) (`measured`).
  - Incoming content settle (`gtIncomingSettle`): `520ms` (`translateY(5px → 2px → 0)`, `opacity: 0.76 → 0.92 → 1`) (`measured`).
  - Mobile (`390px`): collapses to single column (`321.2px`), retains `perspective: 1500px` (`measured`).
- **Reduced motion:** Instant tab swap + `150ms` opacity fade, zero `rotateX` flip.

---

## Shared Easing Palette (`measured` from reference)
- Book / spine / page settle: `cubic-bezier(0.22, 0.8, 0.2, 1)` (`600–900ms`)
- 3D flip (card / envelope): `cubic-bezier(0.45, 0.05, 0.15, 1)` (`1150ms`)
- Alternating photo strip swap: `cubic-bezier(0.62, 0.01, 0.24, 1)` (`1500ms`)
- Envelope tilt / settling petals: `cubic-bezier(0.22, 1, 0.36, 1)` / `cubic-bezier(0.22, 1, 0.32, 1)` (`1100–1500ms`)
- Interactive micro-lifts (buttons, mood items, checklist cuts, tiles): `cubic-bezier(0.2, 0.8, 0.2, 1)` (`240–650ms`)
- Ambient loops (petals, mood float, checklist drift): `ease-in-out` (`6000–11000ms` infinite, paused off-screen)
