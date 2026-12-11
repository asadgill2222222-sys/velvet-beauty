# BRAND — Velvet Beauty Salon, Al Mowaihat 3, Ajman

## Brand idea
Oat-milk cream and almond with a rose-quartz pink and one rich note of deep mulberry velvet: soft, tactile and expensive, like a boutique with fluted curtains and a velvet stool. A neutral "nude" base (allowed by rule 28) that stays bright through lots of cream and a real mulberry accent. All light backgrounds, deep cocoa-black text.

## Palette: Oat Milk, Rose Quartz & Mulberry
| Token | Hex | Use |
|---|---|---|
| oat milk | #FAF6F0 | main page background, solid hero panel |
| almond | #F1E7DA | alternating section bands, cards |
| rose quartz | #F0DADD | soft accent bands, image mats |
| latte | #E6D2C2 | deeper bands, closing band, footer |
| taupe line | #B79F8A | DECORATIVE only: fine stitch lines, swag outlines, dividers (2.34:1 on oat) |
| deep mulberry | #7A2D49 | links, primary button fill, floating WhatsApp icon, step numerals |
| deep cocoa | #5A4032 | small eyebrow labels, secondary accents |
| ink | #2B1F1D | headings and body text |
| soft ink | #5B4743 | secondary text, descriptions |

Intent: light, soft and feminine. Mulberry is used sparingly as a rich accent (buttons, links, numerals), never as a large background; the base stays oat, almond and rose quartz so it reads bright. Never a dark section.

### Contrast (WCAG, calculated)
| Text colour | oat milk #FAF6F0 | almond #F1E7DA | rose quartz #F0DADD | latte #E6D2C2 |
|---|---:|---:|---:|---:|
| ink #2B1F1D | 14.82 | 13.05 | 11.98 | 10.91 |
| soft ink #5B4743 | 8.04 | 7.08 | 6.50 | 5.92 |
| deep mulberry #7A2D49 | 8.48 | 7.47 | 6.86 | 6.25 |
| deep cocoa #5A4032 | 8.81 | 7.76 | 7.13 | 6.49 |

- Light label oat milk #FAF6F0 on deep mulberry #7A2D49 button / floating WhatsApp icon: 8.48:1
All text pairs are above 4.5:1 (lowest 5.92:1). Decorative lines are under 3.5:1 on the light surfaces, so they are never used for text.

## Typography (Google Fonts, all checked HTTP 200)
- Display: **Prata** (high-contrast Didone-flavoured serif with a soft, luxurious feel; large headings, no italics needed).
- Body and UI: **Hanken Grotesk** (clean, modern, friendly sans, 16px minimum on phones).
- Arabic: optional. The business has no Arabic brand name; Fresha shows bilingual service names, but the site stays English with "ask us on WhatsApp". If any Arabic line is added, use **Noto Naskh Arabic**, subset, `dir="rtl"`, joined-letter check.

## Layout signature: "Velvet drape and tufted dots"
- Section edges are soft curtain swags (CSS/SVG scalloped-curve bottoms, wide and shallow) between oat and almond bands, with a faint vertical fluted-pleat texture (repeating-linear-gradient, almost invisible) on the rose-quartz bands. Not scallops, not arches, not ovals.
- Image frames: plain portrait rectangles with a thin taupe stitch line (dashed) 8px inside the edge and a small mulberry "tufted button" dot at each of two opposite corners.
- Home hero: 100svh bright warm salon image; Prata name and one short line on a solid oat panel at the lower left with a curtain-swag top edge, plus a quiet "Our story" link. No WhatsApp or rating in the hero.
- Services index: two-column grid of tall tufted cards on phones (each at least 44px tap area, name on an oat strip), becoming 3 columns on desktop.
- Process: zig-zag 4:5 images with text beside on desktop, stacked image-first on phones; mulberry step numerals inside small tufted-button circles.
- Closing: latte band with a curtain-swag top; WhatsApp, call, a "Read our reviews on Google" link and map; "Book online" link to the Fresha page.

## Brand story (verified facts only)
Velvet Beauty Salon is a women-only beauty salon in Al Mowaihat 3, Ajman. The site presents it as a soft, welcoming salon for hair, colour, styling and treatments, nails, lashes and brows, and threading, waxing and henna, with every detail confirmed by message. Visitors can message the salon on WhatsApp, call 050 456 0649, book on Fresha, or find it on Google Maps.

Verified: name, area (Al Mowaihat 3), city Ajman, phone 050 456 0649 (matches the ledger; the old number 058 563 0881 is NOT on the listing, do not use it; WhatsApp NOT yet confirmed by owner), Maps link, Fresha page (women only), Instagram velvetbeautysaloon (link only if it loads publicly when building).
**Rating is 4.0: do NOT feature it prominently.** Keep it out of the hero, the home page body and every slide; best is no number and a "Read our reviews on Google" link (rule 27: a number only if read live that day, never with a count).
Do NOT use: no founder names, years, prices, hours, awards, client numbers, quotes, specialities, licence/permit. No treatment brand names.

## Pages (14)
Home, Services index, the six service pages, Our process, Products & care, Style inspiration, About, FAQ & book, Contact.

## Services to feature (6 pages)
Source: **Fresha page for Velvet Beauty Salon (https://www.fresha.com/a/velvet-beauty-salon-ajman-al-muihat-3-ajman-fs6rng87), loaded and read 10 Dec 2026; categories only, no prices.** Fresha lists no bridal and no facial service, so those two slots become the real categories below (no bridal or facial claims).
1. Hair (haircuts incl. curly cut, wash, blow dry, straightening)
2. Hair colour (root and full colour, highlights, balayage/sombre, ombre)
3. Hair styling & treatments (chignon, braids, waves; hydration, detox, scalp care)
4. Nails (manicure, pedicure, gel, fiberglass, extensions, spa)
5. Lashes & brows (lash lift, strip lashes, brow lamination, tint)
6. Threading, waxing & henna (threading, waxing, full-hand and leg henna)
Image slot map: svc-hair, svc-colour, svc-bridal (= styling & treatments), svc-nails, svc-facials (= lashes & brows), svc-threading (= threading, waxing & henna). The builder must name pages by the real service names above, not by the slot names.
