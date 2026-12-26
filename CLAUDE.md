# Jewellery landing page

Static HTML, CSS and vanilla JS. Built one prompt at a time: do only what the current prompt asks.

## Read before UI work
1. design.md and skill.md (project root): tokens, states, accessibility (WCAG 2.2 AA)
2. .claude/skills/ui-ux-pro-max: layout and UX guidance
3. .claude/skills/design-motion-principles: all animation (marketing page weighting: Jakub, then Jhey; Emil for nav and forms)

Where these conflict with this file, this file wins.
If ui-ux-pro-max disagrees with design.md or a reference screenshot, follow design.md first, then the screenshot.

## Project decisions
- This is a public marketing page, not the "dashboard web app" design.md describes.
- Own brand name, logo, copy and images. No Tanishq or Tata marks, photos or campaign text. Brand is Gehna until chosen.
- Colours and type come from styles/tokens.css. No raw hex in components.
- design.md spacing stops at 12px; --section-* tokens cover page layout.
- Every animation respects prefers-reduced-motion.

## Changes
Keep edits scoped. Don't break working sections. State assumptions.
