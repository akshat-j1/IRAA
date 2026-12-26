# Task: build the IRAA bridal page (bridal.html)
Reference for layout and motion: https://www.tanishq.co.in/rivaah?lang=en_IN

## Skills to read first
- .claude/skills/design-motion-principles (create mode), including accessibility and performance
- .claude/skills/ui-ux-pro-max (layout, forms, accessibility)
- CLAUDE.md, design.md, skill.md and the existing CSS and JS

## Phase 0: study the motion (no code yet)
Open the reference in your browser at 1440px and 390px. Scroll slowly and use every control. Record it. In motion-spec.md, note for each effect: trigger, what moves, distance or angle, duration, delay, easing, and how the background behaves. Read computed styles for timings where possible. Mark each value "measured" or "estimated". If you cannot open or record the page, stop and ask me for a screen recording. Show me the spec and wait.

## Rules
- Match layout, pacing and motion. Write your own code and art. Do not copy their source, images, video, fonts files, text, logos or the names Tanishq, Rivaah or Tata. Brand is IRAA.
- New page and new CSS/JS files. Link it from the Wedding nav item. Do not change other sections.
- Tokens, scoped to this page: font Playfair Display; text #222222; soft text #3b332d; accent #6c151c; surfaces #fffdf8 and #fdfcf8; radius 7 to 18px; durations 150, 240, 300, 320, 350, 420, 450ms. Body text at least 16px and small labels at least 13px (the supplied 9 to 13px scale is too small to read).
- No forms send or store data. Label them as a demo.

## Sections, one phase each (show me after every phase)
1. "Explore the Traditions": book-style page-turn slider with bride photos; arrows, swipe, keyboard.
2. "Save Your Date": date and optional names, envelope with wax seal that opens to a card with a live countdown.
3. "Wedding Moodboard": journal-paper background, pinned photos with handwritten captions, add, drag and reset. Provide buttons as an alternative to dragging.
4. "Bride's Checklist": Attire, Makeup, Jewellery, Photography Poses, Venue; ticking updates an "x of 5" counter.
5. "Bridal Bliss": looping visual from our own images, with a pause button.
6. Community block over a rose-petal background, then three contact buttons, store locator and footer.

## Images
Generate originals with Nano Banana into assets/bridal/. Invented people, no logos or lettering.

## Motion and quality
Animate transform and opacity only, aim for 60fps, start effects when in view, pause off-screen loops. With prefers-reduced-motion, replace page turns, envelope opening and drifting backgrounds with simple fades or stills.

## Verify
Compare your recording with the reference effect by effect and fix differences against motion-spec.md. Test keyboard, touch, 390px and 1440px, console errors and layout shift. Report what matches, what differs and what you couldn't measure.
