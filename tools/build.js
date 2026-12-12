#!/usr/bin/env node
/* Build: copies site/ to dist/ and adds everything search engines and AI assistants read.
   - English page at /, Arabic page at /ar/ (own address, own title, hreflang between them)
   - JSON-LD structured data: business, guide, two stays, tours, Oman trips, places, FAQ
   - FAQ written into the HTML, so crawlers that don't run JavaScript still see it
   - sitemap.xml, robots.txt, llms.txt, llms-full.txt, 404.html
   The site's address comes from site/CNAME (custom domain) when that file exists,
   otherwise from SITE_URL, otherwise the GitHub Pages address.
   Run: node tools/build.js  (GitHub Actions runs it on every push to main). */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'site'), OUT = path.join(ROOT, 'dist');

const cnamePath = path.join(SRC, 'CNAME');
const CNAME = fs.existsSync(cnamePath) ? fs.readFileSync(cnamePath, 'utf8').trim() : '';
const URL0 = (CNAME ? `https://${CNAME}/` : (process.env.SITE_URL || 'https://juanius-ahos.github.io/Oman-with-ahmed/')).replace(/\/?$/, '/');
const TODAY = new Date().toISOString().slice(0, 10);
const abs = p => URL0 + String(p).replace(/^\.?\//, '');

/* ---------- load the site's own content ---------- */
global.window = {};
eval(fs.readFileSync(path.join(SRC, 'js/data.js'), 'utf8'));
const D = window.SITE;
const appSrc = fs.readFileSync(path.join(SRC, 'js/app.js'), 'utf8');
const T = (() => { const li = a => a.map(x => `<li>${x}</li>`).join('');
  const i = appSrc.indexOf('const T = {'); let d = 0, j = i + 10;
  for (; j < appSrc.length; j++) { if (appSrc[j] === '{') d++; else if (appSrc[j] === '}' && !--d) break; }
  return eval('(' + appSrc.slice(i + 10, j + 1) + ')'); })();
const ORDER = JSON.parse(appSrc.match(/const ORDER = (\[[^\]]+\])/)[1]);
const ALT = JSON.parse(appSrc.match(/const ALT\s+= (\[[^\]]+\])/)[1]);

/* same mapping app.js uses from content paths to the optimised files */
const P = p => { let n = String(p || '');
  if (n.includes('578fc7cd')) n = 'guide'; else if (n.includes('83d209c7')) n = 'misfat';
  else if (/^video\//.test(n)) n = 'video_' + n.replace(/^video\/|\.webp$/g, '');
  else n = n.replace(/^.*\/(img_)?/, '').replace(/\.\w+$/, '');
  return `img/${n}.webp`; };
const fill = s => String(s).replace(/\{(\w+)\}/g, (m, k) => ({ hut: D.prices.hut_per_night, room: D.prices.room_per_night,
  meal: D.prices.meals_per_person_night, rooms: D.inn.rooms })[k] ?? m);
const strip = s => fill(s).replace(/<\/li>\s*<li>/g, '; ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const escA = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escH = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---------- facts shared by both languages ---------- */
const C = D.contact, TEL = '+' + C.whatsapp, WA = 'https://wa.me/' + C.whatsapp, IG = `https://www.instagram.com/${C.instagram}/`;
const TR = D.trips, HAMRA = TR.stops.hamra.ll, SHAMS = TR.stops.shams.ll;
const rating = (stay) => D.ratings.filter(r => r.stay === stay);
const BRAND = { en: 'Oman with Ahmed', ar: 'عُمان مع أحمد' };
const GUIDE = { en: 'Ahmed Alabri', ar: D.guide.name_ar };
const STAY = { hut: { en: T.en.names.cabin, ar: T.ar.names.cabin }, inn: { en: T.en.names.inn, ar: T.ar.names.inn } };

const PAGES = {
  en: { url: URL0, locale: 'en_US', dir: 'ltr',
    title: 'Oman with Ahmed | Local Guide, Tours & Stays in Al Hamra and Misfat, Oman',
    desc: 'Hike Jebel Shams and the Balcony Walk, walk Misfat Al Abriyeen and stay in a village hut or heritage guesthouse with local guide Ahmed in Al Hamra, Oman.',
    ogTitle: 'Oman with Ahmed: local guide, tours and stays in Al Hamra, Oman',
    ogDesc: 'Jebel Shams hikes, Misfat village walks, Wadi Nakhr, cycling and camping with local guide Ahmed. Stay at Almuzon Hut or Bait Baityn guesthouse.',
    imgAlt: 'Misfat Al Abriyeen, a mountain village among palm groves in Al Hamra, Oman' },
  ar: { url: URL0 + 'ar/', locale: 'ar_OM', dir: 'rtl',
    title: 'عُمان مع أحمد | مرشد سياحي وجولات وإقامة في الحمراء ومسفاة العبريين',
    desc: 'امشِ على ممشى الشرفة في جبل شمس، وتجوّل في مسفاة العبريين، وأقم في كوخ ريفي أو نزل تراثي مع المرشد المحلي أحمد في الحمراء، سلطنة عُمان.',
    ogTitle: 'عُمان مع أحمد: مرشد محلي وجولات وإقامة في الحمراء، عُمان',
    ogDesc: 'جولات جبل شمس ومسفاة العبريين ووادي النخر والدراجات والتخييم مع المرشد المحلي أحمد. أقم في كوخ المزن أو نزل بيت البيتين.',
    imgAlt: 'مسفاة العبريين، قرية جبلية بين بساتين النخيل في الحمراء، عُمان' },
};

/* ---------- structured data (schema.org JSON-LD) ---------- */
function jsonLd(L) {
  const t = T[L], pg = PAGES[L], id = h => URL0 + '#' + h, txt = (o, k) => o[k + '_' + L] || o[k + '_en'];
  const address = { '@type': 'PostalAddress', streetAddress: L === 'ar' ? 'مسفاة العبريين' : 'Misfat Al Abriyeen',
    addressLocality: L === 'ar' ? 'الحمراء' : 'Al Hamra', addressRegion: L === 'ar' ? 'محافظة الداخلية' : 'Ad Dakhiliyah Governorate', addressCountry: 'OM' };
  const geo = { '@type': 'GeoCoordinates', latitude: HAMRA[1], longitude: HAMRA[0] };
  const langs = [{ '@type': 'Language', name: 'English', alternateName: 'en' }, { '@type': 'Language', name: 'Arabic', alternateName: 'ar' }];

  const tours = ORDER.map((src, i) => { const a = D.activities[src];
    return { '@type': 'TouristTrip', '@id': id('tour-' + src), name: txt(a, 'title'),
      description: `${txt(a, 'desc')} ${L === 'ar' ? 'المدة' : 'Duration'}: ${txt(a, 'duration')}. ${L === 'ar' ? 'المستوى' : 'Level'}: ${txt(a, 'level')}. ${L === 'ar' ? 'الارتفاع التقريبي' : 'Approximate altitude'}: ${ALT[i]} m.`,
      image: abs(P(a.photo)), touristType: L === 'ar' ? ['المشي الجبلي', 'السياحة الثقافية', 'المغامرة'] : ['Hiking', 'Cultural tourism', 'Adventure travel'],
      provider: { '@id': id('business') }, inLanguage: ['en', 'ar'],
      offers: { '@type': 'Offer', url: pg.url + '#tours', availability: 'https://schema.org/InStock', seller: { '@id': id('business') } } }; });

  const trips = TR.programmes.map(p => ({ '@type': 'TouristTrip', '@id': id('oman-trip-' + p.days),
    name: L === 'ar' ? `رحلة خاصة حول عُمان لمدة ${p.days} أيام` : `${p.days}-day private trip around Oman`,
    description: strip(t.oP) + ' ' + [t.oF1, t.oF2, t.oF3].map(x => strip(x).replace(/\.$/, '')).join('. ') + '.',
    provider: { '@id': id('business') }, touristType: L === 'ar' ? 'رحلة خاصة' : 'Private road trip',
    itinerary: { '@type': 'ItemList', numberOfItems: p.plan.length, itemListElement: p.plan.map((day, k) => ({ '@type': 'ListItem', position: k + 1,
      item: { '@type': 'TouristDestination', name: `${L === 'ar' ? 'اليوم' : 'Day'} ${k + 1}: ` + day.map(s => TR.stops[s][L]).join(', '),
        description: day.map(s => (p.notes && p.notes[s] && p.notes[s][L]) || TR.stops[s]['note_' + L]).join('; '),
        geo: { '@type': 'GeoCoordinates', latitude: TR.stops[day[0]].ll[1], longitude: TR.stops[day[0]].ll[0] } } })) } }));

  const stay = (key, o, extra) => ({ '@type': 'LodgingBusiness', '@id': id(key), name: STAY[key][L],
    description: txt(o, 'desc'), url: pg.url + '#stays', image: o.photos.map(p => abs(P(p))), address, geo,
    telephone: TEL, email: C.email, hasMap: key === 'hut' ? C.map_hut : C.map_inn, currenciesAccepted: 'OMR',
    amenityFeature: (o['features_' + L] || []).map(f => ({ '@type': 'LocationFeatureSpecification', name: f, value: true })),
    sameAs: rating(key === 'hut' ? 'hut' : 'inn').map(r => r.url), parentOrganization: { '@id': id('business') },
    containedInPlace: { '@type': 'Place', name: L === 'ar' ? 'مسفاة العبريين' : 'Misfat Al Abriyeen' }, ...extra });

  const graph = [
    { '@type': 'WebSite', '@id': id('website'), url: URL0, name: BRAND.en, alternateName: [BRAND.ar, 'Explore Al Hamra', 'omanwithahmed.com'],
      inLanguage: ['en', 'ar'], publisher: { '@id': id('business') } },
    { '@type': 'WebPage', '@id': pg.url + '#webpage', url: pg.url, name: pg.title, description: pg.desc, inLanguage: L,
      isPartOf: { '@id': id('website') }, about: { '@id': id('business') }, primaryImageOfPage: { '@type': 'ImageObject', url: abs('img/share.jpg'), width: 1200, height: 630 },
      dateModified: TODAY, mainEntity: { '@id': pg.url + '#faq' } },
    { '@type': ['TravelAgency', 'LocalBusiness'], '@id': id('business'), name: BRAND[L], alternateName: L === 'ar' ? [BRAND.en, 'Explore Al Hamra'] : [BRAND.ar, 'Explore Al Hamra'],
      description: L === 'ar' ? 'مرشد سياحي محلي في الحمراء ومسفاة العبريين بسلطنة عُمان: جولات جبل شمس وممشى الشرفة ووادي النخر والقرى والدراجات والخيول والتخييم، ورحلات خاصة حول عُمان، وإقامة في كوخ المزن ونزل بيت البيتين.'
        : 'Local tour guide in Al Hamra and Misfat Al Abriyeen, Oman: Jebel Shams and Balcony Walk hikes, Wadi Nakhr, village walks, cycling, horse riding and camping, private trips around Oman, and stays at Almuzon Hut and Bait Baityn guesthouse.',
      url: pg.url, logo: abs('icon-512.png'), image: [abs('img/share.jpg'), abs('img/guide.webp')], telephone: TEL, email: C.email,
      address, geo, hasMap: C.map_hut, sameAs: [IG], founder: { '@id': id('ahmed') }, employee: { '@id': id('ahmed') },
      areaServed: (L === 'ar' ? ['الحمراء', 'مسفاة العبريين', 'جبل شمس', 'الجبل الأخضر', 'نزوى', 'سلطنة عُمان'] : ['Al Hamra', 'Misfat Al Abriyeen', 'Jebel Shams', 'Jebel Akhdar', 'Nizwa', 'Oman']).map(n => ({ '@type': 'Place', name: n })),
      knowsLanguage: langs, currenciesAccepted: 'OMR', paymentAccepted: 'Cash', priceRange: `OMR ${D.prices.meals_per_person_night}–${D.prices.hut_per_night}`,
      contactPoint: { '@type': 'ContactPoint', contactType: 'reservations', telephone: TEL, email: C.email, url: WA, availableLanguage: ['English', 'Arabic'] },
      makesOffer: [...tours, ...trips].map(x => ({ '@type': 'Offer', itemOffered: { '@id': x['@id'] } })),
      subOrganization: [{ '@id': id('hut') }, { '@id': id('inn') }] },
    { '@type': 'Person', '@id': id('ahmed'), name: GUIDE[L], alternateName: L === 'ar' ? GUIDE.en : GUIDE.ar, jobTitle: L === 'ar' ? 'مرشد سياحي محلي' : 'Local tour guide',
      description: txt(D.guide, 'bio'), image: abs('img/guide.webp'), worksFor: { '@id': id('business') }, knowsLanguage: langs, sameAs: [IG],
      homeLocation: { '@type': 'Place', name: L === 'ar' ? 'مسفاة العبريين، الحمراء، عُمان' : 'Misfat Al Abriyeen, Al Hamra, Oman' },
      knowsAbout: L === 'ar' ? ['جبل شمس', 'ممشى الشرفة W6', 'وادي النخر', 'مسفاة العبريين', 'الأفلاج'] : ['Jebel Shams', 'Balcony Walk W6', 'Wadi Nakhr', 'Misfat Al Abriyeen', 'Falaj irrigation'] },
    stay('hut', D.hut, { priceRange: `OMR ${D.prices.hut_per_night} / ${L === 'ar' ? 'ليلة' : 'night'}`, numberOfRooms: 1,
      occupancy: { '@type': 'QuantitativeValue', maxValue: D.hut.max_guests } }),
    stay('inn', D.inn, { priceRange: `OMR ${D.prices.room_per_night} / ${L === 'ar' ? 'غرفة / ليلة' : 'room / night'}`, numberOfRooms: D.inn.rooms }),
    ...tours, ...trips,
    { '@type': 'ItemList', '@id': pg.url + '#places', name: strip(t.gH), description: strip(t.gP) + ' ' + strip(t.gNote),
      itemListElement: D.places.map((p, k) => ({ '@type': 'ListItem', position: k + 1, item: { '@type': 'TouristAttraction', name: txt(p, 'name'),
        description: `${txt(p, 'desc')} ${t.tipW}: ${txt(p, 'tip')} (${p.km} km)` } })) },
    { '@type': 'FAQPage', '@id': pg.url + '#faq', inLanguage: L, mainEntity: t.qa.map(([q, a]) => ({ '@type': 'Question', name: strip(q),
      acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/<\//g, '<\\/');
}

function headBlock(L) {
  const pg = PAGES[L], o = L === 'en' ? 'ar' : 'en';
  return [
    `<title>${escH(pg.title)}</title>`,
    `<meta name="description" content="${escA(pg.desc)}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`,
    `<meta name="author" content="${escA(BRAND[L])}">`,
    `<link rel="canonical" href="${pg.url}">`,
    `<link rel="alternate" hreflang="en" href="${PAGES.en.url}">`,
    `<link rel="alternate" hreflang="ar" href="${PAGES.ar.url}">`,
    `<link rel="alternate" hreflang="x-default" href="${PAGES.en.url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escA(BRAND[L])}">`,
    `<meta property="og:title" content="${escA(pg.ogTitle)}">`,
    `<meta property="og:description" content="${escA(pg.ogDesc)}">`,
    `<meta property="og:url" content="${pg.url}">`,
    `<meta property="og:locale" content="${pg.locale}">`,
    `<meta property="og:locale:alternate" content="${PAGES[o].locale}">`,
    `<meta property="og:image" content="${abs('img/share.jpg')}">`,
    `<meta property="og:image:type" content="image/jpeg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${escA(pg.imgAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escA(pg.ogTitle)}">`,
    `<meta name="twitter:description" content="${escA(pg.ogDesc)}">`,
    `<meta name="twitter:image" content="${abs('img/share.jpg')}">`,
    `<meta name="geo.region" content="OM-DA">`,
    `<meta name="geo.placename" content="${L === 'ar' ? 'الحمراء، مسفاة العبريين' : 'Al Hamra, Misfat Al Abriyeen'}">`,
    `<meta name="geo.position" content="${HAMRA[1]};${HAMRA[0]}">`,
    `<meta name="ICBM" content="${HAMRA[1]}, ${HAMRA[0]}">`,
    `<link rel="alternate" type="text/plain" title="LLM summary" href="${abs('llms.txt')}">`,
    `<script type="application/ld+json">${jsonLd(L)}</script>`,
  ].join('\n');
}

/* the FAQ markup app.js writes, put into the HTML ahead of time (app.js rewrites it the same way) */
const faqHtml = L => T[L].qa.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${fill(a)}</p></details>`).join('');

/* static copy in the Arabic page: replace each data-t element's text with the Arabic, as app.js would */
function translate(html, L) {
  return html.replace(/<(\w+)([^>]*\sdata-t="(\w+)"[^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attrs, key, inner) => {
    const v = T[L][key]; if (typeof v !== 'string' || inner.includes('<' + tag)) return m;
    return `<${tag}${attrs}>${fill(v)}</${tag}>`; });
}

function page(L) {
  let h = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  const rep = (a, b) => { if (!h.includes(a)) throw new Error('build: marker not found: ' + a); h = h.replace(a, b); };
  h = h.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => headBlock(L));
  rep('<div class="qa" id="qa"></div>', `<div class="qa" id="qa">${faqHtml(L)}</div>`);
  if (L === 'ar') {
    rep('<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">');
    rep('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="../">');
    h = h.replace(/\/\*lang:start\*\/[\s\S]*?\/\*lang:end\*\//, '');
    rep('href="fonts/kufam-latin.woff2" as="font"', 'href="fonts/kufam-arabic.woff2" as="font"');
    h = translate(h, 'ar');
  }
  return h;
}

/* ---------- llms.txt: a plain summary for AI assistants ---------- */
function llms(full) {
  const t = T.en, a = T.ar, out = [];
  const tours = ORDER.map((src, i) => { const x = D.activities[src];
    return `- **${x.title_en}** (${x.title_ar}): ${x.desc_en} Duration: ${x.duration_en}. Level: ${x.level_en}. Approx. altitude ${ALT[i]} m.`; });
  const rate = D.ratings.map(r => `${STAY[r.stay].en} on ${r.source}: ${r.rating}/${r.scale} from ${r.count} reviews${r.note_en ? ` ("${r.note_en}")` : ''} (${r.url})`);
  out.push(`# ${BRAND.en} (${BRAND.ar})`, '',
    `> Local guide Ahmed Alabri (${D.guide.name_ar}) runs guided hikes, village walks and adventure tours in Al Hamra and Misfat Al Abriyeen, Ad Dakhiliyah, Sultanate of Oman, private 5- and 6-day trips around Oman, and two places to stay in Misfat Al Abriyeen: Almuzon Hut and Bait Baityn heritage guesthouse. Bookings are made on WhatsApp (${TEL}).`, '',
    `Website: ${URL0} (English) and ${URL0}ar/ (Arabic). Formerly known as Explore Al Hamra.`, '',
    '## Contact and booking', '',
    `- WhatsApp / phone: ${TEL} (${WA})`, `- Email: ${C.email}`, `- Instagram: @${C.instagram} (${IG})`,
    `- Almuzon Hut on Google Maps: ${C.map_hut}`, `- Bait Baityn on Google Maps: ${C.map_inn}`,
    `- How to book: ${strip(t.qa[0][1])}`, `- Languages: English and Arabic`, '',
    '## Stays (both in Misfat Al Abriyeen, Al Hamra)', '',
    `- **Almuzon Hut** (${STAY.hut.ar}): private hut with a garden courtyard, up to ${D.hut.max_guests} guests, OMR ${D.prices.hut_per_night} per night. ${D.hut.desc_en} Features: ${D.hut.features_en.join(', ')}.`,
    `- **Bait Baityn** (${STAY.inn.ar}): heritage guesthouse with ${D.inn.rooms} rooms, OMR ${D.prices.room_per_night} per room per night. ${D.inn.desc_en} Features: ${D.inn.features_en.join(', ')}.`,
    `- Breakfast and dinner: OMR ${D.prices.meals_per_person_night} per person per night, at both stays. Rooms are otherwise room-only.`,
    `- Guest ratings: ${rate.join('; ')}.`, '',
    '## Guided tours in Al Hamra', '', ...tours, '',
    '## Private trips around Oman', '',
    `${strip(t.oP)} ${strip(t.oF1)}. ${strip(t.oF2)}. ${strip(t.oF3)}`, '',
    ...TR.programmes.map(p => `- **${p.days}-day trip**: ` + p.plan.map((d, k) => `Day ${k + 1}: ${d.map(s => TR.stops[s].en).join(', ')}`).join('; ') + '.'), '',
    '## Places near Al Hamra', '',
    ...D.places.map(p => `- **${p.name_en}** (${p.name_ar}), about ${p.km} km: ${p.desc_en} Tip: ${p.tip_en}`), '',
    '## Three days in Al Hamra (suggested plan)', '',
    `- Day 1, ${t.d1}: ${strip(t.d1l)}`, `- Day 2, ${t.d2}: ${strip(t.d2l)}`, `- Day 3, ${t.d3}: ${strip(t.d3l)}`, '',
    '## Frequently asked questions', '', ...t.qa.flatMap(([q, ans]) => [`### ${strip(q)}`, '', strip(ans), '']));
  if (full) out.push('## بالعربية', '', `${BRAND.ar}: ${strip(a.lead)}`, '', ...a.qa.flatMap(([q, ans]) => [`### ${strip(q)}`, '', strip(ans), '']),
    ...D.activities.map(x => `- **${x.title_ar}**: ${x.desc_ar} المدة: ${x.duration_ar}. المستوى: ${x.level_ar}.`), '',
    '## Guest reviews (selection)', '', ...D.reviews.map(r => `- ${r.name}, ${STAY[r.stay].en}${r.source ? ', ' + r.source : ''}${r.date ? ', ' + r.date : ''}: "${r.text}"`), '');
  else out.push('## More', '', `- [Full text for AI assistants](${abs('llms-full.txt')})`, `- [English page](${URL0})`, `- [Arabic page](${URL0}ar/)`, `- [Sitemap](${abs('sitemap.xml')})`, '');
  return out.join('\n');
}

function sitemap() {
  const imgs = ['img/share.jpg', 'img/guide.webp', ...D.gallery.slice(0, 12).map(P)];
  const u = L => `  <url>\n    <loc>${PAGES[L].url}</loc>\n    <lastmod>${TODAY}</lastmod>\n` +
    ['en', 'ar'].map(x => `    <xhtml:link rel="alternate" hreflang="${x}" href="${PAGES[x].url}"/>\n`).join('') +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${PAGES.en.url}"/>\n` +
    imgs.map(i => `    <image:image><image:loc>${abs(i)}</image:loc></image:image>\n`).join('') + '  </url>\n';
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${u('en')}${u('ar')}</urlset>\n`;
}

const robots = () => ['# Search engines and AI assistants are welcome.', 'User-agent: *', 'Allow: /', '',
  ...['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot',
    'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'CCBot', 'DuckAssistBot', 'meta-externalagent'].flatMap(b => [`User-agent: ${b}`, 'Allow: /', '']),
  `Sitemap: ${abs('sitemap.xml')}`, ''].join('\n');

const notFound = () => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found | ${BRAND.en}</title><meta name="robots" content="noindex"><link rel="icon" href="${URL0}favicon.svg" type="image/svg+xml">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:14px;text-align:center;font:600 1.1rem/1.5 system-ui,sans-serif;background:#f7c61b;color:#14171c;padding:24px}a{color:inherit}h1{margin:0;font-size:2rem}</style></head>
<body><h1>Page not found</h1><p>This page doesn't exist. <a href="${URL0}">Go to ${BRAND.en}</a> · <a href="${URL0}ar/" lang="ar" dir="rtl">الصفحة الرئيسية</a></p></body></html>\n`;

/* ---------- write dist/ ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, { recursive: true });
fs.mkdirSync(path.join(OUT, 'ar'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), page('en'));
fs.writeFileSync(path.join(OUT, 'ar/index.html'), page('ar'));
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemap());
fs.writeFileSync(path.join(OUT, 'robots.txt'), robots());
fs.writeFileSync(path.join(OUT, 'llms.txt'), llms(false));
fs.writeFileSync(path.join(OUT, 'llms-full.txt'), llms(true));
fs.writeFileSync(path.join(OUT, '404.html'), notFound());
console.log(`built dist/ for ${URL0}`);
