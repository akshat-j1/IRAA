# Task: build the IRAA header mega menu

## Before writing code
1. Read CLAUDE.md, design.md, skill.md, index.html, the CSS and JS files, and list assets/ (note real file extensions).
2. Read .claude/skills/ui-ux-pro-max (navigation, accessibility) and .claude/skills/design-motion-principles (create mode).
3. Run the site and screenshot the header at 1440px and 390px as the baseline.
4. Write a short plan, then carry it out without waiting. Stop only if a step would delete or rewrite existing sections.

## Layout (desktop, 1024px and up)
Full-width white panel under the nav, 1px dividers, soft shadow, in three parts:
- Left rail (about 20%): vertical tabs. The active tab has a pale brand tint, rounded border, bold serif label.
- Middle (about 56%): content for the active tab, then an optional promo strip (three overlapping thumbnails, heading, one line, pill "View All" button).
- Right (about 24%): rounded promo image, serif caption, underlined link with an arrow.
The open nav item is brand colour with a 3px underline.
Standard link item: 60px circular thumbnail plus serif label, in 3 columns. Reuse assets/cat-* images for thumbnails where they match; otherwise a simple inline SVG.

## Content (keep it in one JS data object)
- All Jewellery. Tabs: Category, Price, Occasion, Gender. Links: All Jewellery, Finger Rings, Nose Pin, Bangles, Earrings, Mangalsutra, Necklaces, Bracelets, Pendants, Chains, Necklace Set, Pendants & Earring Set. Strip: "Jewellery for every moment". Image: menu-promo-all. Caption: "Timeless handcrafted gold".
- Gold. Tabs: Category, Price, Occasion, Gold Coin, Men, Metal. Links: All Gold, Gold Earrings, Gold Rings, Gold Nose Pins, Gold Bangles, Gold Chains, Gold Engagement Rings, Gold Kadas, Gold Bracelets, Gold Pendants, Gold Necklaces, Gold Mangalsutras. Strip: "From classic to contemporary". Image: menu-promo-gold. Caption: "Jewellery for every wedding story".
- Diamond. Tabs: Category, Price, Occasion, Gender. Links: All Diamond, Diamond Earrings, Diamond Necklace Set, Diamond Pendants, Diamond Bangles, Diamond Rings, Diamond Necklaces, Diamond Bracelets, Diamond Mangalsutra, Diamond Nose Pins. Strip: "Diamonds for every sparkle". Image: menu-promo-diamond. Caption: "Natural diamonds".
- Earrings. Tabs: Category, Price, Occasion, Gender, Metal & Stones. Links: All Earrings, Jhumkas, Drop & Danglers, Studs & Tops, Hoop & Huggies. Strip: "Earrings made for you". Image: menu-promo-earrings. Caption: "Singular brilliance, endless charm".
- Daily Wear. Tabs: Category, Price, Style, Gender. Links: Dailywear Jewellery, Rings, Chains, Mangalsutra, Earrings, Pendants. Strip: "Everyday glow". Image: menu-promo-daily. Caption: "Easy style for every day".
- Gemstone. Tab: Category. Links: Gemstone, Gemstone Rings, Gemstone Earrings, Emerald, Gemstone Pendants, Ruby. No strip. Image: menu-promo-gemstone. Caption: "Vibrant natural gemstones".
- Wedding. Tabs: Category, Community, Metal, Kannada Bride. No right column. Image-card grid, 6 per row: All Bridal, Wedding Choker, Wedding Haram, Wedding Bangles, Wedding Diamond, Wedding Mangalsutra, Accessories (menu-wed-*).
- Gifting. Tabs: Gifts for, Gift Card, Price, Occasion, Corporate Gifting. Three image cards: Her, Him, Kids (menu-gift-*). Strip: "Celebrate life's joys". Right column: a gift card drawn in HTML/CSS (cream, maroon ribbon, "IRAA Gift Card").
- Under 50K and More: plain links, no panel.
Other tabs: short sample link lists (for example Price: Under 25K, 25K to 50K, 50K to 1L, Above 1L).

## Behaviour and accessibility
- Disclosure pattern: each nav item with a panel is a button with aria-expanded and aria-controls. Do not use role="menu".
- Open on hover after about 100ms, close about 200ms after the pointer leaves both trigger and panel. Click and Enter/Space toggle. Escape closes and returns focus. Focus leaving closes.
- Left rail: tabs pattern with up/down arrow keys.
- Only one panel open. The panel overlays the page, causes no layout shift, and scrolls inside itself if taller than the viewport.
- Pause hero autoplay while a panel is open. The header must not hide on scroll while open.
- Below 1024px: drawer with nested accordions, 44px minimum targets, scroll lock, focus trap.

## Motion
Fade plus at most 8px slide, 150ms in, faster out. No animation when switching between open panels, or for keyboard actions. Honour prefers-reduced-motion.

## Rules
Tokens only, no raw hex. IRAA branding only: no Tanishq, Rivaah or Tata names or logos, and no design counts. No frameworks. Change only header, nav and their CSS/JS. Missing images show the labelled placeholder.

## Verify before reporting
Screenshot every panel at 1440px and 1024px and the drawer at 390px. Test hover, keyboard only, Escape and reduced motion. Check for text overlap, clipped labels, horizontal scroll and console errors. Check the rest of the page matches the baseline. Fix failures and re-check.
Report: files changed, what was tested, what could not be tested, assumptions.
