# Task: generate the remaining IRAA images with Nano Banana

## Already done and placed: do not regenerate, rename or re-wire
logo, hero-1 to hero-5, Bangles, Bracelets, Chains, earring, finger-ring, Mangalsutra, pendents (category cards),
wedding, gold, diamond, dailywear (IRAA World), Diamond Pendant in IRAA Gift Box, Gold Temple Pendant,
Rose Gold Pendant & Earrings Set (trending), gold-coin, stunning-ear, under-50k (collections). All are .webp in assets/.

## Generate these (prompt and ratio for each are in image-prompts.md)
Page (12): hero-6-dressing, hero-7-earrings, diamond-test-poster, new-bg, new-silver-idols, new-mangalsutra,
gender-women, gender-men, gender-kids, panel-gifting, panel-exchange, panel-family

Nav panels (16): menu-promo-all, menu-promo-gold, menu-promo-diamond, menu-promo-earrings, menu-promo-daily,
menu-promo-gemstone, menu-wed-all, menu-wed-choker, menu-wed-haram, menu-wed-bangles, menu-wed-diamond,
menu-wed-mangalsutra, menu-wed-accessories, menu-gift-her, menu-gift-him, menu-gift-kids

## Nav round thumbnails (6 sheets)
For each sheet generate ONE 1:1 image with this prompt:
"A 3 by 3 grid of nine separate jewellery product photos on a plain off-white background, each piece centred in an equal cell with wide margin, consistent soft lighting. No lines, text, logos or people. In reading order: <items>."
1. thumb-all: all-jewellery earrings, finger ring, nose pin, bangle, earrings, mangalsutra, layered necklace, bracelet, pendant
2. thumb-mix: chain, necklace set, pendant and earring set, ruby pendant, emerald ring, gemstone ring, gemstone earrings, gemstone pendant, loose round gemstone
3. thumb-gold: all-gold earrings, gold earrings, gold ring, gold nose pin, gold bangles, gold chain, gold engagement ring, gold kada, gold bracelet
4. thumb-diamond: diamond ring cluster, diamond earrings, diamond necklace set, diamond pendant, diamond bangle, diamond rings, diamond necklace, diamond bracelet, diamond mangalsutra
5. thumb-earrings: all earrings pair, jhumkas, drop danglers, studs, hoop huggies, dailywear pendant, dailywear ring, dailywear chain, dailywear earrings
6. thumb-extra: gold pendant, gold necklace, gold mangalsutra, diamond nose pin, dailywear mangalsutra, dailywear small pendant, solitaire ring, pearl drop earrings, simple nose stud
Slice each sheet into nine 240x240 files at assets/nav/<sheet>-<number>.webp with a script. Check every crop holds one whole piece and matches its label; regenerate the sheet if not.
Map each nav link to the matching thumbnail in the nav data.

## Steps
1. Skip any listed name that already exists in assets/.
2. Use the newest Nano Banana model. If refs/<name>.jpg exists, attach it for lighting and composition only and design a clearly different piece. Never copy a ref into assets/.
3. Work in batches of 5. Check ratio, no text or logos, no real-person likeness, natural hands. Retry at most twice.
4. Save as real .webp at assets/<name>.webp (under 400 KB, longest side 2400px).
5. Wire each new file into its place, changing only image paths. Run the site and check every section and nav panel at 1440px and 390px.
6. If you hit a quota, stop and report what is left. Report generated, failed and remaining names.
