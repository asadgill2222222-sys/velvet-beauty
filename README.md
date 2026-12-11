# Velvet Beauty Salon

Static website for a ladies’ salon in Al Mowaihat 3, Ajman.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/hair-colour.html`
- `services/hair.html`
- `services/lashes-brows.html`
- `services/nails.html`
- `services/styling-treatments.html`
- `services/threading-waxing-henna.html`
- `services.html`

Vercel uses `404.html` for missing pages.

## Vercel deployment

Select the Other framework preset and the repository root. Leave the install and build commands empty and use `.` as the output directory. The site origin is https://velvet-beauty-salon-uae.vercel.app/.

To change domains, run this command from the repository and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

It updates the origin in HTML metadata, sitemap.xml, robots.txt and this README. Repeating the command with the same domain is safe.

## Mobile loading

Photos use responsive WebP variants with srcset, sizes, width and height. Each photographic hero has a matching responsive preload and high fetch priority. Images below the hero load lazily with asynchronous decoding. The shared stylesheet uses self-hosted WOFF2 fonts with font-display swap, and the script is deferred. Give replacement images and fonts new filenames for immutable caching.

## Owner notes

The owner still needs to confirm the WhatsApp number **050 456 0649**. By choice, the site links to “Read our reviews on Google” and omits the numeric star rating. Photos labelled “Style inspiration” are visual references, not the client’s work.
