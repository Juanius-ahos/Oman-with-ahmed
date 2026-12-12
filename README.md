# Oman with Ahmed

The website for Ahmed, a local guide in Al Hamra and Misfat Al Abriyeen, Oman: tours, trips around Oman and two stays, in English and Arabic. Formerly "Explore Al Hamra".

Live: https://omanwithahmed.com/ (English) and https://omanwithahmed.com/ar/ (Arabic). DNS is at Dynadot. Every push to `main` publishes it through GitHub Actions (`.github/workflows/pages.yml`).

## Run it

```
node serve.js
```

Then open http://localhost:4173 (English) or http://localhost:4173/ar/ (Arabic). It runs the build first, then serves `dist/`. Nothing to install.

## Build

`node tools/build.js` copies `site/` to `dist/` and adds what search engines and AI assistants read. The deploy runs it too, so `dist/` is never committed.

- `ar/index.html`: the Arabic page at its own address, with Arabic title, description and static text
- Per page: canonical, hreflang (en, ar, x-default), Open Graph and Twitter tags, robots and geo meta
- JSON-LD structured data built from `data.js` and `app.js`: the business (TravelAgency), Ahmed (Person), both stays (LodgingBusiness), the 8 tours and 2 Oman trips (TouristTrip), the places (ItemList) and the FAQ (FAQPage)
- The FAQ written into the HTML, so crawlers that don't run JavaScript see it
- `sitemap.xml`, `robots.txt` (search and AI crawlers allowed), `llms.txt` and `llms-full.txt` (plain summaries for AI assistants), `404.html`

Change content in `site/` only; the build picks it up.

## Custom domain (omanwithahmed.com)

Done on 12 December 2026. The site's address in every tag comes from `site/CNAME`. For reference, the steps were:

1. At the registrar, add DNS records: four `A` records for `@` to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a `CNAME` for `www` to `juanius-ahos.github.io`.
2. Create `site/CNAME` containing `omanwithahmed.com`, commit and push. The build then uses https://omanwithahmed.com/ everywhere.
3. In the repo's Settings → Pages, enter the custom domain and tick Enforce HTTPS once the certificate is ready.
4. Add the domain in Google Search Console and Bing Webmaster Tools and submit `https://omanwithahmed.com/sitemap.xml`.

`robots.txt` only counts at the root of a domain, so it takes effect after the switch.

## Where things are

| Path | What it is |
|---|---|
| `site/` | The website. This folder is what goes online, on any static host. |
| `site/index.html` | The page, section by section. The build makes the Arabic copy from it. The search tags sit between `<!--seo:start-->` and `<!--seo:end-->` and are replaced by the build. |
| `site/js/data.js` | Ahmed's content: tours, trips, stays, places, reviews, prices, contact details. |
| `site/js/app.js` | All other text in both languages (`T.en` and `T.ar`, from line 28), then one block per section, then the motion. |
| `site/css/site.css` | All the styles. A phone is up to 699 px wide, desktop starts at 1000 px. The latest phone rules sit between `START` and `END` comments at the end of the file. |
| `site/vendor/` | GSAP 3.13.0 and its plugins. |
| `tools/build.js` | The build (see above), including the search titles and descriptions for both languages. |
| `source/` | What his current site held on 10 December 2026: `content.json` and the pictures at full size. Most of `site/img` is smaller copies of these. |

No framework, no database, no backend, and the page loads nothing from outside servers. The booking form writes a WhatsApp message to Ahmed's number. Nothing is stored.

**Changing English text:** most of it is in two places. When the page loads, the script replaces the words in `index.html` with the ones in `T.en`. Change both, or the edit disappears.

**Language:** English lives at `/`, Arabic at `/ar/`. The button switches between them and remembers the choice; a visitor who chose Arabic is sent to `/ar/` on their next visit.

## Waiting on Ahmed

- Four cards in "Your guide to Al Hamra" show his own photos, but not of the place they name: Al Hoota Cave, Nizwa Fort and Souq, Jabrin Castle, Bilad Sayt and Wadi Bani Awf. Nothing on the page says so. Their alt text is left empty on purpose until real photos replace them.
- The other photos in that section were matched to places from his captions. He hasn't confirmed them.
- The heights shown in the tours are approximate.
- The short notes under each stop in "Trips around Oman" are ours, not his.
- Four FAQ answers added on 12 December 2026 (where the stays are, prices, the Balcony Walk, trips around Oman) use facts already on the site. He should read them, in both languages.

## Licences

Fonts: Kufam and Vazirmatn, SIL Open Font License. GSAP: its own standard licence, https://gsap.com/standard-license.
