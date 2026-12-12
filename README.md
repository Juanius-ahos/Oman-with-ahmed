# Explore Al Hamra

The new website for Ahmed, a local guide in Al Hamra and Misfat Al Abriyeen, Oman: tours, trips around Oman and two stays, in English and Arabic.

This is the working copy of 12 December 2026. It isn't online yet. His current site is explorealhamra.com.

## Run it

```
node serve.js
```

Then open http://localhost:4173. There is nothing to install and no build step.

Double-clicking `site/index.html` works too. The browser console then shows one font warning, which does no harm.

## Where things are

| Path | What it is |
|---|---|
| `site/` | The website. This folder is what goes online, on any static host. |
| `site/index.html` | The page, section by section. There is only one page. |
| `site/js/data.js` | Ahmed's content: tours, trips, stays, places, reviews, prices, contact details. |
| `site/js/app.js` | All other text in both languages (`T.en` and `T.ar`, from line 28), then one block per section, then the motion. |
| `site/css/site.css` | All the styles. A phone is up to 699 px wide, desktop starts at 1000 px. The latest phone rules sit between `START` and `END` comments at the end of the file. |
| `site/vendor/` | GSAP 3.13.0 and its plugins. |
| `source/` | What his current site held on 10 December 2026: `content.json` and the pictures at full size. Most of `site/img` is smaller copies of these. |

No framework, no database, no backend, and the page loads nothing from outside servers. The booking form writes a WhatsApp message to Ahmed's number. Nothing is stored.

**Changing English text:** most of it is in two places. When the page loads, the script replaces the words in `index.html` with the ones in `T.en`. Change both, or the edit disappears.

**Known small bug:** line 580 of `app.js` reads the browser's storage without a guard (`labFx`, left over from the design stage). If a browser blocks storage, the page still shows, but the script stops there and the section motion never starts.

## SEO today

In place:

- Title and description, each with English and Arabic in one line
- One h1, with h2 and h3 under it
- Open Graph title, description and image
- `lang` and `dir` follow the language the visitor picks

Still to do:

- Most of the text is written by the script. The page arrives with about 390 words and has about 1,390 once the script has run. Tours, trip days, reviews, places and the FAQ only exist after that.
- Arabic has no address of its own. The language button saves the choice in the browser and reloads the same page, so a search engine only meets the English one.
- No canonical, hreflang, robots.txt, sitemap, structured data or Twitter card.
- The share image is a relative address to a WebP file (`img/1550.webp`). It needs the full https address once the domain is settled, and a JPG is safer in chat apps.
- On a desktop, 25 of the 44 pictures have an empty alt text.
- The description is 333 characters long.

## Waiting on Ahmed

- Four cards in "Your guide to Al Hamra" show his own photos, but not of the place they name: Al Hoota Cave, Nizwa Fort and Souq, Jabrin Castle, Bilad Sayt and Wadi Bani Awf. Nothing on the page says so.
- The other photos in that section were matched to places from his captions. He hasn't confirmed them.
- The heights shown in the tours are approximate.
- The short notes under each stop in "Trips around Oman" are ours, not his.

## Licences

Fonts: Kufam and Vazirmatn, SIL Open Font License. GSAP: its own standard licence, https://gsap.com/standard-license.
