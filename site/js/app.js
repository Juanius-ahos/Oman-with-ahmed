/* Oman with Ahmed. Vanilla JS + GSAP. Content lives in data.js (window.SITE). */
(() => {
const D = window.SITE;
const $ = id => document.getElementById(id);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const L = document.documentElement.lang === 'ar' ? 'ar' : 'en';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const li = a => a.map(x => `<li>${x}</li>`).join('');

/* live-site image paths -> local optimised copies */
const P = (p, small) => {
  let n = String(p || '');
  if (n.includes('578fc7cd')) n = 'guide';
  else if (n.includes('83d209c7')) n = 'misfat';
  else if (/^video\//.test(n)) n = 'video_' + n.replace(/^video\/|\.webp$/g, '');
  else n = n.replace(/^.*\/(img_)?/, '').replace(/\.\w+$/, '');
  return `img/${n}${small ? '-s' : ''}.webp`;
};
/* Phones (max-width:699px, read once at load) take a 720-wide copy (-m) of a photo shown in a card; the lightbox and
   every wider screen keep the full file. HAS_M lists the photos that have one. */
const PHONE = matchMedia('(max-width:699px)').matches;
const HAS_M = new Set('0111 0115 0116 0118 0195 0251 0955 1260 1442 1491 1492 1493 1494 1495 1496 1497 1499 1500 1501 1544 1550 2120 2508 2512 2646 2959 4128 9861 guide'.split(' '));
const PM = f => { const n = f.slice(4, -5); return PHONE && HAS_M.has(n) ? `img/${n}-m.webp` : f; };
const note = p => (D.photo_notes?.[p]?.[L]) || '';

/* ---------- copy ---------- */
const T = {
en:{nO:"Oman trips",oK:"Private trips with Ahmed",oH:"Trips around <em>Oman</em>",
 oP:"Five or six days on the road: Muscat, the coast and its wadis, the edge of the sands at Bidiyah, Nizwa, then up to Al Hamra and Jebel Shams.",
 oMapC:"The route is approximate.",oF1:"Private: only your group",oF2:"Up to 3 guests per car",oF3:"You book your own accommodation. Ahmed can help you search.",
 oCtaP:"Ask for dates and price on WhatsApp.",oDw:"days",oAsk:n=>`Ask about the ${n}-day trip`,oQ:n=>`Hello, I would like to ask about the ${n}-day trip around Oman`,
 oSea:"Sea of Oman",oMapL:"Map of the route",oLen:"Trip length",
 nP:"Places",dayW:"Day",planP:"Want it shorter, longer or slower? Ahmed sets the days around you.",planB:"Plan these days with Ahmed",seeOn:"Read reviews on",tipW:"Tip",n1:"Stays",n6:"Tours",n2:"Local guide",n7:"Gallery",n8:"FAQ",
 region:"Al Dakhiliyah · Sultanate of Oman",h1a:"Wake in the village.",h1b:"Follow the falaj.",h1c:"Walk the rim.",
 lead:"Walk the rim of Jebel Shams, follow the falaj through Misfat, and spend the night in an Omani village.",
 ctaGuide:"Explore the tours",seeStays:"Find a stay",ctaBook:"Book a stay",ctaWa:"WhatsApp us",
 s1:"Misfat Al Abriyeen",s2:"The falaj paths",s3:"Jebel Shams rim",
 tK:"Out with a local guide",tH:"Eight ways up the <em>mountain</em>",tP:"Choose a trail or a village walk. Ask your guide about dates, meeting points and prices.",
 alt:"Altitude",m:"m",inquire:"Ask about this tour",question:"Hello, I would like to ask about ",book:"Add to booking",feat:"Featured",
 cuP:"Want something different, or a full-day mix? Tell us your plan.",cuB:"Plan a custom trip",
 gmK:"Meet your guide",gmB:"Message {n} on WhatsApp",
 stK:"Two places to stay",stH:"Stay in <em>Al Hamra</em>",stP:"A garden courtyard or a room in the old village. Choose where to wake up.",
 cabK:"Private hut, garden courtyard",cabPr:"OMR {hut}",night:"per night",cabBtn:"Book the hut",map:"View on map",
 innK:"Heritage guesthouse, {rooms} rooms",innPr:"OMR {room}",room:"per room, per night",innBtn:"Book a room",tap:"Tap for the next photo",
 adH:"Add breakfast and dinner",adP:"Home-cooked Omani meals, available at both the hut and the guesthouse.",adPr:"OMR {meal} / person / night",
 rvK:"Airbnb and Booking.com",rvH:"What our <em>guests</em> say",rvOf:"reviews",hutN:"Almuzon Hut",innN:"Bait Baityn",
 gK:"From your door",gH:"Your guide to <em>Al Hamra</em>",gP:"Places worth the drive, with distance from your stay and a tip for each.",gNote:"Distances are approximate from Al Hamra town centre.",km:"km",
 itinerary:"Itinerary",pH:"Three days in <em>Al Hamra</em>",pP:"A first-visit plan that mixes the mountain, the villages and the souq.",
 d1:"Arrive and settle in",d1l:li(["Check in in the afternoon","Coffee and dates in the majlis","Walk Al Hamra old town and Bait Al Safah","Dinner at your stay"]),
 d2:"Mountain and canyon",d2l:li(["Early breakfast","Jebel Shams and the Balcony Walk","Lunch in Al Hamra","Misfat Al Abriyeen before sunset"]),
 d3:"Heritage and souq",d3l:li(["Jabrin Castle in the morning","Nizwa Souq and Omani halwa","Pick up Omani crafts and keepsakes","Check out"]),
 gaH:"Al Hamra in <em>pictures</em>",vidH:"Videos",
 qH:"Good to <em>know</em>",qP:"Still unsure? Message us on WhatsApp and we'll answer quickly.",
 qa:[["How do I book?","Fill in the booking form and press Send on WhatsApp. We confirm availability and price in the same chat."],
 ["Are meals included?","Rooms are room-only. You can add breakfast and dinner for OMR {meal} per person, per night."],
 ["Do I need a 4x4?","Not to reach the hut or the guesthouse. Some mountain roads, like Bilad Sayt, need a 4x4; ask us and we'll advise."],
 ["When is the best time to visit?","October to April is cool and clear. Jebel Shams can be cold at night in winter, so bring a warm layer."],
 ["Can you arrange a guide?","Yes. Every activity on this page is guided. Add one to your booking or ask for a custom plan."],
 ["Where are the hut and the guesthouse?","Both are in Misfat Al Abriyeen, a mountain village about 8 km from Al Hamra town in Ad Dakhiliyah, Oman. Each has a Google Maps link at the bottom of this page."],
 ["How much does a night cost?","Almuzon Hut is OMR {hut} per night for up to 6 guests. A room at Bait Baityn is OMR {room} per night. Breakfast and dinner are OMR {meal} per person, per night."],
 ["How long is the Balcony Walk (W6) on Jebel Shams?","About 8 km there and back, from Al Khitaym to the abandoned village of As Sab, in 3 to 4 hours. Some stretches are narrow and exposed."],
 ["Do you run trips around Oman?","Yes. Ahmed runs private 5- or 6-day trips: Muscat, the coast and Wadi Shab, Sur, the sands at Bidiyah, Nizwa, then Al Hamra and Jebel Shams. Up to 3 guests per car; you book your own accommodation."]],
 bH:"Book your <em>stay</em>",bP:"Choose your dates and extras. Your request opens in WhatsApp, ready to send, and we reply with confirmation.",
 fStay:"Stay",fIn:"Check-in",fOut:"Check-out",fG:"Guests",fPh:"Mobile number",fAct:"Activity (optional)",none:"No activity",
 meal:"Add breakfast and dinner (OMR {meal} / person / night)",mealY:"Breakfast and dinner: yes",fN:"Notes",est:"Stay & meals estimate",fSend:"Send on WhatsApp",
 optC:"Almuzon Hut (OMR {hut} / night)",optI:"Bait Baityn (OMR {room} / room / night)",
 nights:n=>`${n} night${n===1?'':'s'}`,errD:"Check-out must be after check-in.",errP:"Please enter a valid mobile number.",
 ok:"Your request is ready. Press the button to send it to us on WhatsApp.",actL:"Activity",
 ft1:"A private hut and a heritage guesthouse in Al Hamra, Ad Dakhiliyah, Sultanate of Oman.",madeBy:"This website was made by",mapC:"Hut on Google Maps",mapI:"Guesthouse on Google Maps",
 names:{cabin:"Almuzon Hut",inn:"Bait Baityn"},cats:{all:"All",nat:"Nature",her:"Heritage",adv:"Adventure",food:"Food and souqs"},
 albums:{villages:'Villages & terraces',mountains:'Mountains & wadis',rides:'Cycling & horse riding',camping:'Camping',stays:'Stays'},btn:"العربية"},
ar:{nO:"رحلات عُمان",oK:"رحلات خاصة مع أحمد",oH:"رحلات حول <em>عُمان</em>",
 oP:"خمسة أو ستة أيام على الطريق: مسقط، والساحل وأوديته، وطرف الرمال في بدية، ونزوى، ثم الحمراء وجبل شمس.",
 oMapC:"المسار تقريبي.",oF1:"رحلة خاصة لمجموعتك فقط",oF2:"حتى 3 أشخاص في كل سيارة",oF3:"السكن تحجزه بنفسك، وأحمد يساعدك في البحث عنه.",
 oCtaP:"اسأل عن المواعيد والسعر عبر واتساب.",oDw:"أيام",oAsk:n=>`استفسر عن رحلة ${n} أيام`,oQ:n=>`السلام عليكم، أود الاستفسار عن رحلة ${n} أيام حول عُمان`,
 oSea:"بحر عُمان",oMapL:"خريطة المسار",oLen:"مدة الرحلة",
 nP:"الأماكن",dayW:"اليوم",planP:"تبغاها أقصر أو أطول أو على مهلك؟ أحمد يرتّب الأيام على راحتك.",planB:"رتّب هذه الأيام مع أحمد",seeOn:"اقرأ التقييمات على",tipW:"نصيحة",n1:"الإقامة",n6:"الجولات",n2:"المرشد",n7:"الصور",n8:"أسئلة",
 region:"محافظة الداخلية · سلطنة عُمان",h1a:"اصحُ في القرية.",h1b:"تتبّع الفلج.",h1c:"امشِ على الشرفة.",
 lead:"امشِ على شرفة جبل شمس، وتتبع الفلج بين بساتين مسفاة العبريين، واقضِ ليلتك في ضيافة أهل الحمراء.",
 ctaGuide:"اكتشف الجولات",seeStays:"تصفّح الإقامات",ctaBook:"احجز إقامتك",ctaWa:"راسلنا واتساب",
 s1:"مسفاة العبريين",s2:"دروب الفلج",s3:"شرفة جبل شمس",
 tK:"جولات مع مرشد محلي",tH:"ثماني طرق لصعود <em>الجبل</em>",tP:"اختَر المسار أو القرية اللي تود تزورها، واسأل المرشد عن الموعد ونقطة اللقاء والسعر.",
 alt:"الارتفاع",m:"م",inquire:"استفسر عن الجولة",question:"السلام عليكم، أود الاستفسار عن ",book:"أضفه للحجز",feat:"جولة مختارة",
 cuP:"تريد شيئًا مختلفًا أو يومًا كاملًا بعدة أنشطة؟ أخبرنا بخطتك.",cuB:"صمّم رحلتك",
 gmK:"تعرّف على مرشدك",gmB:"كلّم {n} على واتساب",
 stK:"مكانان للإقامة",stH:"وين تحب <em>تقيم؟</em>",stP:"اختَر بين كوخ يفتح على حديقة خاصة وغرفة في نزل تراثي وسط الحارة.",
 cabK:"كوخ خاص بحديقة داخلية",cabPr:"{hut} ر.ع",night:"لليلة",cabBtn:"احجز الكوخ",map:"الموقع على الخريطة",
 innK:"نزل تراثي، {rooms} غرف",innPr:"{room} ر.ع",room:"للغرفة لليلة",innBtn:"احجز غرفة",tap:"اضغط للصورة التالية",
 adH:"أضف الفطور والعشاء",adP:"وجبات عُمانية منزلية، متوفرة في الكوخ والنزل.",adPr:"{meal} ر.ع للشخص في الليلة",
 rvK:"Airbnb و Booking.com",rvH:"وش يقولون <em>ضيوفنا</em>",rvOf:"تقييم",hutN:"كوخ المزن",innN:"نزل بيت البيتين",
 gK:"من باب إقامتك",gH:"دليلك في <em>الحمراء</em>",gP:"أماكن تستحق الزيارة، مع المسافة من مكان إقامتك ونصيحة لكل مكان.",gNote:"المسافات تقريبية من مركز ولاية الحمراء.",km:"كم",
 itinerary:"برنامج الزيارة",pH:"ثلاثة أيام في <em>الحمراء</em>",pP:"برنامج للزيارة الأولى يجمع الجبل والقرى والسوق.",
 d1:"الوصول والراحة",d1l:li(["تسجيل الدخول بعد الظهر","قهوة وتمر في المجلس","جولة في حارة الحمراء وبيت الصفاه","العشاء في مكان إقامتك"]),
 d2:"الجبل والأخدود",d2l:li(["فطور مبكر","جبل شمس وممشى الشرفة","غداء في الحمراء","مسفاة العبريين قبل الغروب"]),
 d3:"التراث والسوق",d3l:li(["حصن جبرين صباحًا","سوق نزوى والحلوى العُمانية","اقتناء التحف والهدايا التذكارية العُمانية","تسجيل الخروج"]),
 gaH:"الحمراء <em>بالصور</em>",vidH:"فيديوهات",
 qH:"معلومات <em>مفيدة</em>",qP:"عندك سؤال آخر؟ راسلنا على واتساب ونرد عليك بسرعة.",
 qa:[["كيف أحجز؟","املأ نموذج الحجز واضغط إرسال عبر واتساب. نؤكد لك التوفر والسعر في نفس المحادثة."],
 ["هل الوجبات مشمولة؟","السعر للإقامة فقط. يمكنك إضافة الفطور والعشاء بـ {meal} ر.ع للشخص في الليلة."],
 ["هل أحتاج سيارة دفع رباعي؟","ليس للوصول إلى الكوخ أو النزل. بعض الطرق الجبلية مثل بلد سيت تحتاجها، اسألنا وننصحك."],
 ["ما أفضل وقت للزيارة؟","من أكتوبر إلى أبريل الجو معتدل وصافٍ. جبل شمس بارد في ليالي الشتاء، فاحمل ملابس دافئة."],
 ["هل توفرون مرشدًا؟","نعم، كل الأنشطة في هذه الصفحة مع مرشد. أضف نشاطًا لحجزك أو اطلب برنامجًا خاصًا."],
 ["أين يقع الكوخ والنزل؟","كلاهما في مسفاة العبريين، قرية جبلية على بعد نحو ٨ كم من مدينة الحمراء في محافظة الداخلية بسلطنة عُمان. تجد رابط خرائط جوجل لكل منهما أسفل هذه الصفحة."],
 ["كم سعر الليلة؟","كوخ المزن بسعر {hut} ر.ع لليلة ويتسع حتى 6 ضيوف. والغرفة في نزل بيت البيتين بسعر {room} ر.ع لليلة. الفطور والعشاء {meal} ر.ع للشخص في الليلة."],
 ["كم طول ممشى الشرفة W6 في جبل شمس؟","نحو ٨ كم ذهابًا وإيابًا، من الخطيم إلى قرية الساب المهجورة، في ٣ إلى ٤ ساعات. بعض أجزائه ضيقة ومكشوفة."],
 ["هل تنظمون رحلات حول عُمان؟","نعم. ينظم أحمد رحلات خاصة لمدة ٥ أو ٦ أيام: مسقط، والساحل ووادي شاب، وصور، ورمال بدية، ونزوى، ثم الحمراء وجبل شمس. حتى ٣ ضيوف في السيارة، وتحجز إقامتك بنفسك."]],
 bH:"احجز <em>إقامتك</em>",bP:"اختر التواريخ والإضافات. يُفتح طلبك في واتساب جاهزًا للإرسال، ونرد عليك بالتأكيد.",
 fStay:"الإقامة",fIn:"تاريخ الوصول",fOut:"تاريخ المغادرة",fG:"عدد الضيوف",fPh:"رقم الجوال",fAct:"النشاط (اختياري)",none:"بدون نشاط",
 meal:"أضف الفطور والعشاء ({meal} ر.ع للشخص في الليلة)",mealY:"الفطور والعشاء: نعم",fN:"ملاحظات",est:"تقدير الإقامة والوجبات",fSend:"أرسل عبر واتساب",
 optC:"كوخ المزن ({hut} ر.ع لليلة)",optI:"بيت البيتين ({room} ر.ع للغرفة لليلة)",
 nights:n=>n===1?'ليلة واحدة':n===2?'ليلتان':`${n} ${n<=10?'ليالٍ':'ليلة'}`,errD:"تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول.",errP:"أدخل رقم جوال صحيح.",
 ok:"طلبك جاهز. اضغط الزر لإرساله لنا عبر واتساب.",actL:"النشاط",
 ft1:"كوخ خاص ونزل تراثي في ولاية الحمراء، محافظة الداخلية، سلطنة عُمان.",madeBy:"صمّم هذا الموقع",mapC:"الكوخ على خرائط جوجل",mapI:"النزل على خرائط جوجل",
 names:{cabin:"كوخ المزن",inn:"نزل بيت البيتين"},cats:{all:"الكل",nat:"طبيعة",her:"تراث",adv:"مغامرة",food:"أكل وتسوق"},
 albums:{villages:'القرى والمدرجات',mountains:'الجبال والأودية',rides:'الدراجات والخيول',camping:'التخييم',stays:'الإقامات'},btn:"English"}};
const t = T[L];
const fill = s => typeof s === 'string' ? s.replace(/\{(hut|room|meal|rooms)\}/g, (m, k) => esc({hut:D.prices.hut_per_night,room:D.prices.room_per_night,meal:D.prices.meals_per_person_night,rooms:D.inn.rooms}[k])) : s;
const WA = String(D.contact.whatsapp).replace(/\D/g, '');
const num = n => n.toLocaleString('en-US');

/* ---------- static copy + contact ---------- */
$$('[data-t]').forEach(el => { const v = t[el.dataset.t]; if (v != null) el.innerHTML = fill(v); });
$('lang').textContent = t.btn;
$('lang').addEventListener('click', () => { try { localStorage.setItem('lang', L === 'en' ? 'ar' : 'en'); } catch (e) {} location.href = (L === 'en' ? 'ar/' : './') + location.hash; });
const c = D.contact;
$$('.x-wa').forEach(a => a.href = 'https://wa.me/' + WA);
$$('.x-ig').forEach(a => a.href = 'https://www.instagram.com/' + encodeURIComponent(c.instagram) + '/');
$$('.x-igh').forEach(e => e.textContent = '@' + c.instagram);
$$('.x-mail').forEach(a => a.href = 'mailto:' + c.email);
$$('.x-email').forEach(e => e.textContent = c.email);
$$('.x-phone').forEach(e => e.textContent = c.phone_display);
$$('.x-map-hut').forEach(a => a.href = c.map_hut);
$$('.x-map-inn').forEach(a => a.href = c.map_inn);

/* ---------- tours: eight panels in a row, one open ---------- */
/* Altitudes are approximate and still to be confirmed with Ahmed. */
const ORDER = [5, 4, 2, 3, 6, 1, 0, 7];
const ALT   = [700, 700, 800, 950, 2000, 1900, 3009, 2000];
const A = ORDER.map((src, i) => { const a = D.activities[src]; return { id:'a'+src, i, alt:ALT[i], photo:a.photo, feat:a.featured, price:a.price,
  name:a['title_'+L], desc:a['desc_'+L], dur:a['duration_'+L], lvl:a['level_'+L] }; });
const LO = Math.min(...ALT), HI = Math.max(...ALT), two = n => String(n).padStart(2, '0');
const altLabel = a => `${a.alt === HI ? '' : '~'}${num(a.alt)} ${t.m}`;

$('tourList').innerHTML = A.map(a => `<li class="peak${a.i ? '' : ' is-on'}" data-i="${a.i}">
  <img class="peak__img" src="${PM(P(a.photo))}" alt="${esc(a.name)}" loading="lazy">
  <button class="peak__open" type="button" aria-expanded="${!a.i}" aria-controls="pk${a.i}" aria-label="${esc(a.name)}"><span class="peak__tab" aria-hidden="true">${esc(a.name)}</span></button>
  <span class="peak__n" aria-hidden="true">${two(a.i + 1)}</span>
  <div class="peak__body" id="pk${a.i}"><div class="peak__meta"><span class="alt">${altLabel(a)}</span>${a.dur ? `<span>${esc(a.dur)}</span>` : ''}${a.lvl ? `<span>${esc(a.lvl)}</span>` : ''}${a.price ? `<span>${esc(a.price)}</span>` : ''}${a.feat ? `<span class="feat">${t.feat}</span>` : ''}</div>
  <h3>${esc(a.name)}</h3><p>${esc(a.desc)}</p>
  <div class="peak__links"><a class="btn btn--way" href="https://wa.me/${WA}?text=${encodeURIComponent(t.question + a.name)}"><svg><use href="#i-wa"/></svg>${t.inquire}</a><a class="peak__add" href="#book" data-act="${a.id}">${t.book}</a></div></div></li>`).join('');

const peaksEl = $('tourList'), tourEls = $$('.peak', peaksEl), GROW = 6.5, rowMq = matchMedia('(min-width:700px)');
const alt = { v: A[0].alt };
const drawAlt = () => { const k = (alt.v - LO) / (HI - LO || 1);
  $('altN').textContent = num(HI - alt.v < 6 ? HI : Math.round(alt.v / 10) * 10);
  $('altMark').style.left = k * 100 + '%'; $('altFill').style.transform = `scaleX(${k})`; };
/* the open panel's width: photos and text are set to it, so nothing reflows while a panel grows */
const sizePeaks = () => { const cs = getComputedStyle(peaksEl), gap = parseFloat(cs.columnGap) || 0, w = peaksEl.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  peaksEl.style.setProperty('--pw', Math.max(240, Math.round((w - gap * (A.length - 1)) * GROW / (GROW + A.length - 1))) + 'px');
  if (!rowMq.matches) { peaksEl.style.removeProperty('--ph'); return; }
  let tall = 0; tourEls.forEach(el => { tall = Math.max(tall, el.querySelector('.peak__body').offsetHeight); });
  peaksEl.style.setProperty('--ph', tall + 54 + 'px'); };
sizePeaks(); addEventListener('resize', sizePeaks);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizePeaks);

let active = 0;
const setActive = i => {
  if (i === active) return; active = i; const a = A[i];
  $('altPre').textContent = a.alt === HI ? '' : '~';
  tourEls.forEach((el, k) => { el.classList.toggle('is-on', k === i); el.querySelector('.peak__open').setAttribute('aria-expanded', k === i); });
  if (!window.gsap || reduce) { alt.v = a.alt; drawAlt(); tourEls.forEach((el, k) => { el.style.flexGrow = k === i ? GROW : 1; }); return; }
  gsap.to(alt, { v: a.alt, duration: .9, ease: 'power3.inOut', overwrite: true, onUpdate: drawAlt });
  if (!rowMq.matches) { tourEls.forEach((el, k) => { el.style.flexGrow = k === i ? GROW : 1; }); return; }
  gsap.to(tourEls, { flexGrow: k => k === i ? GROW : 1, duration: .8, ease: 'power3.inOut', overwrite: 'auto' });
  gsap.fromTo(tourEls[i].querySelectorAll('.peak__body > *'), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out', stagger: .06, delay: .22, overwrite: true });
};
tourEls.forEach((el, k) => { el.style.flexGrow = k ? 1 : GROW; });
$('altPre').textContent = A[0].alt === HI ? '' : '~'; drawAlt();
/* crossing between the phone row and the wide row: start the swipe row at the first tour */
rowMq.addEventListener('change', () => { sizePeaks(); peaksEl.scrollLeft = 0; if (!rowMq.matches) setActive(0); });
peaksEl.addEventListener('click', e => { const el = e.target.closest('.peak'); if (el && !e.target.closest('a')) setActive(+el.dataset.i); });
/* on a phone the panels are one swipe row: the panel in view drives the altitude */
if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !rowMq.matches) setActive(+e.target.dataset.i); }), { root: peaksEl, threshold: .6 });
  tourEls.forEach(el => io.observe(el)); }

/* ---------- trips around Oman: Ahmed's programmes, drawn on a map ---------- */
const TR = D.trips, omLive = !!(window.gsap && !reduce);
if (window.gsap) gsap.registerPlugin(...[window.DrawSVGPlugin, window.Flip].filter(Boolean));
/* Web Mercator at zoom 9 around 58.4E 23N: the same frame the places were checked in against OpenStreetMap */
const MZ = 2 ** 9 * 256, merc = lat => { const s = Math.sin(lat * Math.PI / 180); return (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * MZ; };
const MY0 = (merc(21.9) + merc(24.1)) / 2, mp = ([lon, lat]) => [+(700 + (lon - 58.4) / 360 * MZ).toFixed(1), +(500 + merc(lat) - MY0).toFixed(1)];
const COAST = [[56.75,24.36],[56.89,24.17],[57.10,23.98],[57.44,23.85],[57.63,23.76],[57.89,23.70],[58.19,23.68],[58.48,23.62],[58.57,23.62],[58.60,23.615],[58.73,23.51],[58.79,23.42],[58.92,23.26],[59.06,23.08],[59.09,23.04],[59.21,22.93],[59.27,22.82],[59.37,22.70],[59.53,22.58],[59.814,22.498],[59.85,22.422],[59.842,22.32],[59.801,22.218],[59.76,22.117],[59.705,22.015],[59.663,21.926],[59.622,21.837],[59.581,21.735]];
const SANDS = [[58.4,22.0],[58.4,22.3],[58.524,22.498],[58.647,22.528],[58.785,22.467],[58.872,22.579],[58.916,22.589],[58.949,22.498],[59.018,22.371],[59.073,22.244],[59.15,22.0]];
const ORDER_S = TR.programmes[0].plan.flat();   /* every stop, in the order the road meets them */
const SIDE = { muscat:'l', qurayyat:'l', najm:'l', shab:'l', sur:'b', khalid:'t', bidiyah:'b', nizwa:'b', hamra:'l', shams:'t' };
const SIDE_P = { hamra: 'r' }, MS_P = 1.9;
const VB = { wide: '150 190 1100 620', phone: '140 212 1025 594' }, phoneMq = matchMedia('(max-width:699px)'), fineP = matchMedia('(hover:hover) and (pointer:fine)');
/* the road: a smooth line through every stop (and the towns it bends through), cut into one leg per stop-to-stop drive */
const RP = []; ORDER_S.forEach((id, i) => { RP.push({ p: mp(TR.stops[id].ll), s: i }); (TR.via?.[id] || []).forEach(ll => RP.push({ p: mp(ll), s: -1 })); });
const legD = ORDER_S.slice(1).map(() => ''), f1 = n => n.toFixed(1);
for (let i = 0, lg = 0; i < RP.length - 1; i++) { if (RP[i].s >= 0) lg = RP[i].s;
  const p0 = RP[Math.max(0, i - 1)].p, p1 = RP[i].p, p2 = RP[i + 1].p, p3 = RP[Math.min(RP.length - 1, i + 2)].p;
  legD[lg] += (legD[lg] ? '' : `M${f1(p1[0])},${f1(p1[1])}`) + `C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`; }
const ptsOf = a => a.map(ll => mp(ll).join(',')).join(' ');
const landD = 'M' + [...COAST, [59.5, 21], [56, 21], [56, 24.36]].map(ll => mp(ll).join(',')).join('L') + 'Z';
const omMap = $('omMap');
omMap.insertAdjacentHTML('afterbegin', `<svg viewBox="${phoneMq.matches ? VB.phone : VB.wide}" dir="ltr" role="img" aria-label="${esc(t.oMapL + ': ' + ORDER_S.map(id => TR.stops[id][L]).join(L === 'ar' ? '، ' : ', '))}">
  <defs><pattern id="omDune" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#ecd2a2"/><circle cx="4" cy="4" r="1.7" fill="#d6b273"/><circle cx="12" cy="12" r="1.7" fill="#d6b273"/></pattern></defs><rect class="om-sea" x="0" y="0" width="1400" height="1000"/><path class="om-land" d="${landD}"/><polygon class="om-sand" points="${ptsOf(SANDS)}"/>
  <text class="om-sea-l" x="1035" y="300" text-anchor="middle">${esc(t.oSea)}</text>
  ${legD.map(d => `<path class="om-halo" d="${d}"/>`).join('')}${legD.map(d => `<path class="om-leg" d="${d}"/>`).join('')}${legD.map(d => `<path class="om-hl" d="${d}"/>`).join('')}
  <circle class="om-head" r="9" cx="-50" cy="-50"/>
  ${ORDER_S.map(id => { const [x, y] = mp(TR.stops[id].ll); return `<g class="ost" data-s="${id}" transform="translate(${x} ${y})"><g class="ost__z"><g class="ost__mk"><circle class="ost__dot" r="7"/><g class="ost__b"><circle r="19"/><text text-anchor="middle" dominant-baseline="central"></text></g></g><text class="ost__l">${esc(TR.stops[id][L])}</text></g></g>`; }).join('')}
</svg>`);
const omSvg = omMap.querySelector('svg'), stEls = $$('.ost', omMap), hlEls = $$('.om-hl', omMap);
const sizeMap = () => { omSvg.setAttribute('viewBox', phoneMq.matches ? VB.phone : VB.wide); omMap.querySelector('.om-sea-l').setAttribute('x', phoneMq.matches ? 995 : 1035); $$('.ost__z', omMap).forEach(z => z.setAttribute('transform', `scale(${phoneMq.matches ? MS_P : 1})`)); markMap(prog); };
const pickEl = $('omPick'), dayList = $('omDays'), MAXD = Math.max(...TR.programmes.map(p => p.plan.length));
pickEl.setAttribute('aria-label', t.oLen);
pickEl.innerHTML = TR.programmes.map((p, i) => `<button type="button" class="opick__b" data-p="${i}" aria-pressed="${!i}"><b>${p.days}</b><span>${t.oDw}</span></button>`).join('');
dayList.innerHTML = Array.from({ length: MAXD }, (_, k) => `<li class="leg" data-d="${k + 1}" data-flip-id="om${k + 1}"><button type="button" class="leg__b" aria-pressed="false"><span class="leg__n"><small>${t.dayW}</small><b>${k + 1}</b></span><span class="leg__s"></span></button></li>`).join('');
const dayEls = $$('.leg', dayList);
let prog = 0, oDay = -1;
const fillDays = p => { const pr = TR.programmes[p], nt = pr.notes || {};
  dayEls.forEach((li, k) => { const day = pr.plan[k]; li.hidden = !day; if (!day) return;
    li.querySelector('.leg__s').innerHTML = day.map(id => `<span class="leg__p"><b>${esc(TR.stops[id][L])}</b><em>${esc(nt[id]?.[L] || TR.stops[id]['note_' + L])}</em></span>`).join(''); }); };
/* a yellow day number where each day starts, a dot for the other stops; labels sit on the side with room */
const markMap = p => { const first = new Map(TR.programmes[p].plan.map((d, k) => [d[0], k + 1]));
  stEls.forEach(g => { const n = first.get(g.dataset.s), o = n ? 31 : 17, l = g.querySelector('.ost__l');
    g.classList.toggle('has-b', !!n); g.querySelector('.ost__b text').textContent = n || '';
    const [x, y, a, b] = { l: [-o, 0, 'end', 'central'], r: [o, 0, 'start', 'central'], t: [0, -o, 'middle', 'auto'], b: [0, o, 'middle', 'hanging'] }[(phoneMq.matches && SIDE_P[g.dataset.s]) || SIDE[g.dataset.s] || 'r'];
    l.setAttribute('x', x); l.setAttribute('y', y); l.setAttribute('text-anchor', a); l.setAttribute('dominant-baseline', b); }); };
const daySpan = d => { const pl = TR.programmes[prog].plan; let a = 0; for (let k = 0; k < d - 1; k++) a += pl[k].length; return [a, a + pl[d - 1].length - 1]; };
/* one day lit: its stops, and the drive into them in red */
const setDay = (d, force) => { if (d === oDay && !force) return; oDay = d;
  dayEls.forEach(li => { const on = +li.dataset.d === d; li.classList.toggle('is-on', on); li.firstElementChild.setAttribute('aria-pressed', on); });
  omMap.classList.toggle('has-on', d > 0);
  const [a, z] = d > 0 ? daySpan(d) : [0, -1], ids = new Set(ORDER_S.slice(a, z + 1)), on = [];
  for (let k = Math.max(0, a - 1); k <= z - 1; k++) on.push(k);
  stEls.forEach(g => g.classList.toggle('is-on', ids.has(g.dataset.s)));
  /* Al Hamra and Jebel Shams sit close together: the lit day's stops are drawn on top */
  stEls.forEach(g => { if (g.classList.contains('is-on')) omSvg.appendChild(g); });
  hlEls.forEach((h, k) => { const lit = on.includes(k); h.classList.toggle('is-on', lit);
    if (omLive && window.DrawSVGPlugin) { gsap.killTweensOf(h); if (lit) gsap.fromTo(h, { drawSVG: '0%' }, { drawSVG: '100%', duration: .55, ease: 'power2.inOut', delay: on.indexOf(k) * .22 }); } });
  if (omLive && d > 0) { const mk = omMap.querySelector(`.ost[data-s="${ORDER_S[a]}"] .ost__mk`);
    if (mk && gsap.getProperty(mk, 'scale') > .5) gsap.fromTo(mk, { scale: 1.35 }, { scale: 1, duration: .6, ease: 'back.out(3)', transformOrigin: '50% 50%' }); } };
const setAsk = () => { const n = TR.programmes[prog].days; $('omAskT').textContent = t.oAsk(n); $('omAsk').href = `https://wa.me/${WA}?text=${encodeURIComponent(t.oQ(n))}`; };
/* the list keeps the taller programme's height, so switching never moves the page */
const holdH = () => { dayList.style.minHeight = ''; if (phoneMq.matches) return; let h = 0;
  TR.programmes.forEach((_, p) => { fillDays(p); h = Math.max(h, dayList.offsetHeight); }); fillDays(prog); dayList.style.minHeight = h + 'px'; };
const setProg = p => { if (p === prog) return;
  const state = omLive && window.Flip ? Flip.getState(dayEls) : null, had = stEls.map(g => g.classList.contains('has-b'));
  prog = p; $$('.opick__b', pickEl).forEach(b => b.setAttribute('aria-pressed', +b.dataset.p === p));
  fillDays(p); markMap(p); setAsk();
  if (phoneMq.matches) dayList.scrollLeft = 0;
  setDay(phoneMq.matches ? 1 : 0, true);
  if (!omLive) return;
  stEls.forEach((g, i) => { if (had[i] !== g.classList.contains('has-b') && gsap.getProperty(g.querySelector('.ost__mk'), 'scale') > .5) gsap.fromTo(g.querySelector('.ost__mk'), { scale: .2 }, { scale: 1, duration: .7, ease: 'back.out(2.4)', transformOrigin: '50% 50%' }); });
  if (state) Flip.from(state, { duration: .6, ease: 'power3.inOut', onEnter: els => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .5, delay: .15, ease: 'power3.out' }), onLeave: els => gsap.to(els, { opacity: 0, duration: .2 }) }); };
fillDays(0); sizeMap(); setAsk(); holdH(); setDay(phoneMq.matches ? 1 : 0, true);
pickEl.addEventListener('click', e => { const b = e.target.closest('.opick__b'); if (b) setProg(+b.dataset.p); });
dayList.addEventListener('pointerover', e => { const li = e.target.closest('.leg'); if (li && fineP.matches && !phoneMq.matches) setDay(+li.dataset.d); });
dayList.addEventListener('pointerleave', () => { if (fineP.matches && !phoneMq.matches && !dayList.contains(document.activeElement)) setDay(0); });
dayList.addEventListener('focusin', e => { const li = e.target.closest('.leg'); if (li) setDay(+li.dataset.d); });
dayList.addEventListener('focusout', e => { if (!phoneMq.matches && !dayList.contains(e.relatedTarget)) setDay(0); });
dayList.addEventListener('click', e => { const li = e.target.closest('.leg'); if (li) setDay(+li.dataset.d); });
let holdT; addEventListener('resize', () => { clearTimeout(holdT); holdT = setTimeout(holdH, 150); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(holdH);
phoneMq.addEventListener('change', () => { sizeMap(); dayList.scrollLeft = 0; holdH(); setDay(phoneMq.matches ? 1 : 0, true); });
/* on a phone the days are one swipe row: the day in view lights its part of the map */
if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && phoneMq.matches && !e.target.hidden) setDay(+e.target.dataset.d); }), { root: dayList, threshold: .6 });
  dayEls.forEach(el => io.observe(el)); }
/* the road draws itself from Muscat to Jebel Shams, each day's number planted as the line arrives (motion only) */
const omIntro = PLANT => { if (!window.DrawSVGPlugin || !window.ScrollTrigger) return;
  const legs = $$('.om-leg', omMap), halos = $$('.om-halo', omMap), head = omMap.querySelector('.om-head'),
    marks = stEls.map(g => g.querySelector('.ost__mk')), labels = stEls.map(g => g.querySelector('.ost__l'));
  gsap.killTweensOf(marks); gsap.set([...legs, ...halos], { drawSVG: '0%' }); gsap.set(marks, { scale: 0, transformOrigin: '50% 50%' }); gsap.set(labels, { opacity: 0 });
  const tl = gsap.timeline({ paused: true }); let at = .15;
  const pop = (k, t0) => tl.to(marks[k], { scale: 1, duration: .55, ease: PLANT }, t0).to(labels[k], { opacity: 1, duration: .35, clearProps: 'opacity' }, t0 + .08);
  pop(0, at); at += .3;
  tl.fromTo(head, { opacity: 0 }, { opacity: 1, duration: .2 }, at);
  legs.forEach((lg, k) => { const len = lg.getTotalLength(), d = Math.max(.16, len / 640);
    tl.to([lg, halos[k]], { drawSVG: '100%', duration: d, ease: 'none', onUpdate() { const pt = lg.getPointAtLength(len * this.progress()); head.setAttribute('cx', pt.x); head.setAttribute('cy', pt.y); } }, at);
    at += d; pop(k + 1, at - .04); });
  tl.to(head, { opacity: 0, duration: .3 }, at);
  let ran = false; const go = () => { if (ran) return; ran = true; gsap.to(tl, { progress: 1, duration: tl.duration(), ease: 'power1.inOut' }); };
  ScrollTrigger.create({ trigger: omMap, start: 'top 75%', onEnter: go, onEnterBack: go, onLeave: go }); };

/* ---------- guide ---------- */
const g = D.guide, gName = g['name_'+L] || g.name_en;
$('heroGuide').textContent = g['tagline_'+L] || '';
$('gmName').textContent = gName; $('gmBio').textContent = g['bio_'+L] || '';
$('gmBtn').textContent = t.gmB.replace('{n}', gName.split(' ')[0]);

/* ---------- stays ---------- */
for (const [id, o] of [['cab', D.hut], ['inn', D.inn]]) {
  $(id + 'P').textContent = o['desc_'+L]; $(id + 'Loc').textContent = o['location_'+L] || '';
  $(id + 'F').innerHTML = (o['features_'+L] || []).map(x => `<li>${esc(x)}</li>`).join('');
}
if (L === 'ar') { document.querySelector('#cabin .stay__n').textContent = t.names.cabin; document.querySelector('#inn .stay__n').textContent = t.names.inn; }
const FAN = { hut: ['img/img_9257.jpg','img/img_9267.jpg','img/img_9263.jpg','img/img_9266.jpg'], inn: D.inn.photos };
const POSE = [{ r:0, x:0, s:1 }, { r:-9, x:-24, s:.93 }, { r:9, x:24, s:.93 }, { r:-15, x:-34, s:.86 }];
$$('[data-fan]').forEach(fan => {
  const list = FAN[fan.dataset.fan];
  fan.innerHTML = list.map(p => `<div class="fan__c"><img src="${P(p, PHONE)}" alt="${esc(t.names[fan.dataset.fan === 'hut' ? 'cabin' : 'inn'])}" loading="lazy"></div>`).join('') + `<span class="fan__hint">${t.tap}</span>`;
  let order = $$('.fan__c', fan);
  const lay = (dur = .7) => order.forEach((el, d) => { const p = POSE[Math.min(d, POSE.length - 1)]; el.style.zIndex = 8 - d;
    if (window.gsap && !reduce) gsap.to(el, { rotation: p.r, xPercent: p.x, scale: p.s, duration: dur, ease: 'back.out(1.5)', overwrite: 'auto' });
    else el.style.transform = `translateX(${p.x}%) rotate(${p.r}deg) scale(${p.s})`; });
  fan._lay = lay; lay(0);
  fan.addEventListener('click', () => { const top = order.shift(); order.push(top);
    if (window.gsap && !reduce) gsap.fromTo(top, { xPercent: 0 }, { xPercent: 70, rotation: 16, duration: .28, ease: 'power2.in', onComplete: () => lay() }); else lay(); });
});

/* ---------- reviews: a pile of guest notes, one on top ---------- */
const R = (D.reviews || []).filter(r => r && String(r.text || '').trim()), S = (D.ratings || []).filter(x => x && x.rating);
$('rvSum').innerHTML = S.map(x => `<a class="mark" href="${esc(x.url)}" target="_blank" rel="noopener" title="${t.seeOn} ${esc(x.source)}"><b>${esc(x.rating)}<small>/ ${+x.scale || 5}</small></b><span>${esc(x.stay === 'inn' ? t.innN : t.hutN)} · ${esc(x.source)}</span><em>${x['note_'+L] ? esc(x['note_'+L]) + ' · ' : ''}${esc(x.count)} ${t.rvOf}</em><svg aria-hidden="true"><use href="#i-arrow"/></svg></a>`).join('');
$('rvList').innerHTML = R.map(r => `<figure class="gnote"><blockquote dir="auto">“${esc(r.text)}”</blockquote><figcaption><b dir="auto">${esc(r.name)}</b><span>${esc(r.stay === 'inn' ? t.innN : t.hutN)}${r.source ? ' · ' + esc(r.source) : ''}${r.date ? ' · ' + esc(r.date) : ''}</span></figcaption></figure>`).join('');

const deck = (() => { const el = $('rvList'), cards = $$('.gnote', el), n = cards.length, dirS = document.documentElement.dir === 'rtl' ? -1 : 1, live = window.gsap && !reduce;
  const POSE = [{ y: 0, r: 0, s: 1 }, { y: 16, r: 2.4, s: .965 }, { y: 32, r: -2, s: .93 }];
  let top = 0, fanned = !live;
  const depth = i => (i - top + n) % n;
  const pose = d => { const p = POSE[Math.min(d, 2)]; return { y: fanned ? p.y : 0, rotation: fanned ? p.r * dirS : 0, scale: fanned ? p.s : 1, xPercent: 0, autoAlpha: d < 3 ? 1 : 0 }; };
  const put = (c, d, dur) => { c.style.zIndex = n - d; c.dataset.d = Math.min(d, 3); c.classList.toggle('is-top', d === 0); c.setAttribute('aria-hidden', d !== 0);
    if (live && dur) gsap.to(c, { ...pose(d), duration: dur, ease: 'back.out(1.5)', overwrite: true });
    else if (window.gsap) gsap.set(c, { ...pose(d), overwrite: true });
    else { const p = pose(d); c.style.transform = `translateY(${p.y}px) rotate(${p.rotation}deg) scale(${p.scale})`; c.style.visibility = p.autoAlpha ? 'visible' : 'hidden'; } };
  const lay = (dur, skip) => cards.forEach((c, i) => { if (c !== skip) put(c, depth(i), dur); });
  const count = () => { $('rvCount').textContent = `${two(top + 1)} / ${two(n)}`; };
  const go = d => { if (n < 2) return;
    if (d > 0) { const out = cards[top]; top = (top + 1) % n; count();
      if (!live) { lay(0); return; }
      lay(.6, out); out.style.zIndex = n + 1; out.dataset.d = 0; out.classList.remove('is-top'); out.setAttribute('aria-hidden', true);
      gsap.to(out, { xPercent: 118 * dirS, rotation: 11 * dirS, autoAlpha: 0, duration: .38, ease: 'power2.in', overwrite: true, onComplete: () => put(out, depth(cards.indexOf(out)), 0) });
    } else { top = (top - 1 + n) % n; count(); const inc = cards[top];
      if (!live) { lay(0); return; }
      lay(.6, inc); inc.style.zIndex = n + 1; inc.dataset.d = 0; inc.classList.add('is-top'); inc.setAttribute('aria-hidden', false);
      gsap.fromTo(inc, { xPercent: 118 * dirS, rotation: 11 * dirS, autoAlpha: 0, y: 0, scale: 1 }, { xPercent: 0, rotation: 0, autoAlpha: 1, duration: .55, ease: 'power3.out', overwrite: true, onComplete: () => { inc.style.zIndex = n; } }); } };
  lay(0); count();
  $('rvPrev').addEventListener('click', () => go(-1)); $('rvNext').addEventListener('click', () => go(1));
  el.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(dirS); if (e.key === 'ArrowLeft') go(-dirS); });
  let x0 = null;
  el.addEventListener('pointerdown', e => { if (!e.button) x0 = e.clientX; });
  el.addEventListener('pointerup', e => { if (x0 === null) return; const dx = (e.clientX - x0) * dirS; x0 = null; go(dx > 36 ? -1 : 1); });
  el.addEventListener('pointercancel', () => { x0 = null; });
  return { fan: () => { if (fanned) return; fanned = true; lay(.9); } };
})();

/* ---------- places: road signs ---------- */
const PL = [...D.places].sort((a, b) => a.km - b.km), maxKm = Math.max(...PL.map(p => p.km));
let cat = 'all';
const drawChips = () => { $('chips').innerHTML = Object.keys(t.cats).map(k => `<button type="button" class="chip" aria-pressed="${k === cat}" data-c="${k}">${t.cats[k]}</button>`).join(''); };
/* Photo matches are my reading of Ahmed's captions and still need his confirmation. */
const PPH = { 'Al Hamra date farms': '1442', 'Misfat Al Abriyeen': '2512', 'Wadi Ghul old village': '1496', 'Jebel Shams': '1260',
  'Al Hamra old town and Bait Al Safah': 'place-alhamra', /* Al Hamra from the air after rain, from his reel: the town, not the old quarter itself */
  'Al Hoota Cave': '2959', 'Nizwa Fort and Souq': 'place-khanjar', 'Jabrin Castle': 'place-ceiling', 'Bilad Sayt and Wadi Bani Awf': 'place-road' };
/* STAND-INS: Ahmed's own pictures, but NOT of the place named on the card. Swap each for a real photo of that place before launch. */
const PSTAND = new Set(['Al Hoota Cave', 'Nizwa Fort and Souq', 'Jabrin Castle', 'Bilad Sayt and Wadi Bani Awf']);
const PBAN = new Set(['Bilad Sayt and Wadi Bani Awf']);
$('placeList').innerHTML = PL.map(p => { const ph = PPH[p.name_en];
  return `<li class="place${ph ? ' place--photo' : ''}${PBAN.has(p.name_en) ? ' place--banner' : ''}" data-cat="${esc(p.category)}"${PSTAND.has(p.name_en) ? ' data-standin' : ''}>${ph ? `<img class="place__img" src="${PM(`img/${ph}.webp`)}"${PHONE && HAS_M.has(ph) ? ` srcset="img/${ph}-s.webp 540w, img/${ph}-m.webp 720w" sizes="calc(50vw - 24px)"` : ''} alt="${PSTAND.has(p.name_en) ? '' : esc(p['name_' + L])}" loading="lazy">` : ''}
  <div class="place__top"><div class="place__km"><b>${p.km}</b><small>${t.km.toUpperCase()}</small></div><span class="cat">${t.cats[p.category] || ''}</span>${PHONE ? `<button type="button" class="place__open" aria-label="${esc(p['name_'+L])}">+</button>` : ''}</div>
  <h3>${esc(p['name_'+L])}</h3><p>${esc(p['desc_'+L])}</p>
  <p class="tip"><i class="way" aria-hidden="true"></i><span>${esc(p['tip_'+L])}</span></p></li>`; }).join('');
const placeEls = $$('.place');
/* Phones show the guide as a grid two cards wide (css: LAYOUT-GUIDE); when the filter leaves an odd number, the first
   card takes the full width so the grid ends square. A tap anywhere on a card lands on its + button (stretched over the
   card), which opens the card in the viewer (below). A half-width card takes the 540-wide copy of its photo, the
   full-width one the 720-wide copy. */
const leadPlace = () => { const vis = placeEls.filter(el => !el.hidden); placeEls.forEach(el => { const lead = el === vis[0] && vis.length % 2 === 1, im = el.querySelector('img[srcset]');
  el.classList.toggle('is-lead', lead); if (im) im.sizes = lead ? 'calc(100vw - 40px)' : 'calc(50vw - 24px)'; }); };
leadPlace();
let filtTl, filtH, placesDone = () => {};
const filterPlaces = () => {
  const list = $('placeList'), show = el => cat === 'all' || el.dataset.cat === cat;
  const apply = () => { placeEls.forEach(el => { el.hidden = !show(el); }); leadPlace(); list.scrollLeft = 0; };
  if (!window.gsap || reduce) { apply(); return; }
  if (filtTl) filtTl.kill(); if (filtH) filtH.kill();
  placesDone(); gsap.killTweensOf(placeEls);
  const row = getComputedStyle(list).display === 'flex';   /* a swipe row has no height to move (phones now get a grid: css LAYOUT-GUIDE) */
  const h0 = list.offsetHeight;
  if (!row) gsap.set(list, { height: h0, overflow: 'hidden' });   /* the page holds still while the cards change */
  filtTl = gsap.timeline()
    .to(placeEls.filter(el => !el.hidden), { opacity: 0, y: -12, duration: .16, ease: 'power2.in' })
    .add(() => { apply(); gsap.set(placeEls, { clearProps: 'transform,opacity' });
      if (!row) { gsap.set(list, { height: 'auto' }); const h1 = list.offsetHeight;
        filtH = gsap.fromTo(list, { height: h0 }, { height: h1, duration: .45, ease: 'power3.inOut', clearProps: 'height,overflow', onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh() }); }
      gsap.fromTo(placeEls.filter(el => !el.hidden), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out', stagger: .05, clearProps: 'transform,opacity', onComplete: () => row && window.ScrollTrigger && ScrollTrigger.refresh() }); });
};
drawChips();
$('chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b && b.dataset.c !== cat) { cat = b.dataset.c; $$('#chips .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); filterPlaces(); } });

/* ---------- gallery + lightbox ---------- */
const HUT = new Set([...FAN.hut, ...D.hut.photos]), INN = new Set(D.inn.photos);
const groupOf = k => D.photo_notes?.[k]?.group || 'stays';
const capOf = k => note(k) || (INN.has(k) ? t.names.inn : HUT.has(k) ? t.names.cabin : '');
const ALL = D.gallery || [];
let album = 'villages', seq = [], idx = 0;
const ALBUMS = Object.keys(t.albums).filter(k => ALL.some(p => groupOf(p) === k));
$('albums').innerHTML = ALBUMS.map(k => `<button class="chip" type="button" data-album="${k}" aria-pressed="${k === album}">${t.albums[k]}</button>`).join('');
/* Phones show an album as a grid three pictures wide (css: LAYOUT-GAL). So that no album leaves a hole, one or two
   pictures stand two rows tall: which ones is worked out by laying the album out the way the grid will (dense, three
   wide) and keeping the first choice that ends square. The first picture always leads; a second tall one goes as far
   down as still fits. Wider screens ignore data-tall. */
const tallsFor = n => { const k = (3 - n % 3) % 3; if (!k || n < 2) return [];
  const square = ts => { const g = []; const free = (r, c) => !(g[r] && g[r][c]), take = (r, c) => { (g[r] = g[r] || [])[c] = 1; };
    for (let i = 0; i < n; i++) { const tall = ts.includes(i); let done = false;
      for (let r = 0; !done && r < 99; r++) for (let c = 0; !done && c < 3; c++) if (free(r, c) && (!tall || free(r + 1, c))) { take(r, c); if (tall) take(r + 1, c); done = true; } }
    for (let r = 0; r < g.length; r++) for (let c = 0; c < 3; c++) if (free(r, c)) return false;
    return true; };
  const tries = k === 1 ? [[0]] : []; for (let j = n - 1; j > 0; j--) tries.push(k === 1 ? [j] : [0, j]);
  return tries.find(square) || []; };
const fillGal = eager => { seq = ALL.filter(p => groupOf(p) === album); const tall = tallsFor(seq.length);
  $('gal').innerHTML = seq.map((p, i) => `<button type="button" data-k="${i}"${tall.includes(i) ? ' data-tall' : ''}><img src="${P(p, true)}" alt="${esc(capOf(p))}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"></button>`).join(''); };
fillGal(false);
let galTl, galH;
const swapGal = () => { const gal = $('gal');
  if (!window.gsap || reduce) { fillGal(true); return; }
  if (galTl) galTl.kill(); if (galH) galH.kill();
  const h0 = gal.offsetHeight; gal.style.height = h0 + 'px'; gal.style.overflow = 'hidden';   /* hold the page still while the photos change */
  galTl = gsap.timeline()
    .to('#gal button', { opacity: 0, scale: .96, duration: .15, ease: 'power2.in' })
    .add(() => { fillGal(true); gal.style.height = ''; const h1 = gal.offsetHeight;
      galH = gsap.fromTo(gal, { height: h0 }, { height: h1, duration: .45, ease: 'power3.inOut', onComplete: () => { gal.style.height = gal.style.overflow = ''; if (window.ScrollTrigger) ScrollTrigger.refresh(); } });
      gsap.fromTo('#gal button', { y: 28, opacity: 0, scale: .94 }, { y: 0, opacity: 1, scale: 1, duration: .5, ease: 'power3.out', stagger: .035, clearProps: 'transform,opacity' }); });
};
$('albums').addEventListener('click', e => { const b = e.target.closest('[data-album]'); if (!b || b.dataset.album === album) return;
  album = b.dataset.album; $$('#albums .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); swapGal(); });
$('vids').innerHTML = (D.videos || []).map((v, i) => `<button class="vid" type="button" data-v="${i}"><img src="${P(v.poster, true)}" alt="${esc(v[L] || '')}" loading="lazy"><i></i><span>${esc(v[L])}</span></button>`).join('');
const lb = $('lb'), lbImg = $('lbImg'), lbVid = $('lbVid');
const openLb = () => { try { lb.showModal(); } catch (e) { lb.setAttribute('open', ''); } };
const lbIn = (el, dir = 0) => { if (window.gsap && !reduce) gsap.fromTo(el, { xPercent: dir * 8, opacity: 0, scale: dir ? .97 : .86 }, { xPercent: 0, opacity: 1, scale: 1, duration: dir ? .45 : .6, ease: 'power3.out', overwrite: true }); };
const show = (i, dir = 0) => { idx = (i + seq.length) % seq.length; lbIn(lbImg, dir); lbVid.hidden = true; lbVid.pause(); lbImg.hidden = false; lbImg.src = P(seq[idx]); lbImg.alt = $('lbCap').textContent = capOf(seq[idx]); $$('.pv,.nx', lb).forEach(b => b.hidden = false); };
/* the viewer shows either the gallery's pictures or, on a phone, the guide's cards (name, distance, description, tip) */
let lbMode = 'gal', pidx = 0;
const showPlace = (i, dir = 0) => { const vis = placeEls.filter(el => !el.hidden); if (!vis.length) return; pidx = (i + vis.length) % vis.length;
  const p = PL[placeEls.indexOf(vis[pidx])], ph = PPH[p.name_en];
  lbIn(lbImg, dir); lbVid.hidden = true; lbVid.pause(); lbImg.hidden = !ph; if (ph) lbImg.src = `img/${ph}.webp`; lbImg.alt = p['name_' + L];
  $('lbCap').innerHTML = `<span class="lb__cat">${esc(t.cats[p.category] || '')}</span><span class="lb__h"><b>${esc(p['name_' + L])}</b><span class="lb__km">${p.km} ${esc(t.km)}</span></span><span>${esc(p['desc_' + L])}</span><span class="lb__tip"><i class="way" aria-hidden="true"></i><span>${esc(p['tip_' + L])}</span></span>`;
  $$('.pv,.nx', lb).forEach(b => b.hidden = vis.length < 2); };
const step = d => lbMode === 'place' ? showPlace(pidx + d, d) : show(idx + d, d);
$('gal').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { lbMode = 'gal'; lb.classList.remove('is-place'); show(+b.dataset.k); openLb(); } });
$('placeList').addEventListener('click', e => { const li = e.target.closest('.place'); if (!li || !matchMedia('(max-width:699px)').matches) return;
  lbMode = 'place'; lb.classList.add('is-place'); showPlace(placeEls.filter(el => !el.hidden).indexOf(li)); openLb(); });
$('vids').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; const v = D.videos[+b.dataset.v]; lb.classList.remove('is-place');
  lbImg.hidden = true; lbVid.hidden = false; lbVid.poster = P(v.poster); lbVid.src = v.src; $('lbCap').textContent = v[L]; $$('.pv,.nx', lb).forEach(x => x.hidden = true); openLb(); lbIn(lbVid); lbVid.play().catch(() => {}); });
lb.querySelector('.x').addEventListener('click', () => lb.close());
lb.querySelector('.pv').addEventListener('click', () => step(-1));
lb.querySelector('.nx').addEventListener('click', () => step(1));
/* on phones a finger swipes to the next or previous one; the click a swipe ends with does not close the viewer */
let swX = null, swY = 0, swiped = false;
lb.addEventListener('pointerdown', e => { swiped = false; if (e.pointerType !== 'mouse' && lbVid.hidden && !e.target.closest('.lb__b') && matchMedia('(max-width:699px)').matches) { swX = e.clientX; swY = e.clientY; } });
lb.addEventListener('pointerup', e => { if (swX === null) return; const dx = e.clientX - swX, dy = e.clientY - swY; swX = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2 && !lb.querySelector('.nx').hidden) { swiped = true; step((dx < 0 ? 1 : -1) * (L === 'ar' ? -1 : 1)); } });
lb.addEventListener('pointercancel', () => { swX = null; });
lb.addEventListener('click', e => { if (swiped) { swiped = false; return; } if (e.target === lb) lb.close(); });
lb.addEventListener('close', () => { lbVid.pause(); lbVid.removeAttribute('src'); lb.classList.remove('is-place'); lbMode = 'gal'; });
lb.addEventListener('keydown', e => { if (lbVid.hidden) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); } });

/* ---------- FAQ ---------- */
$('qa').innerHTML = t.qa.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${fill(a)}</p></details>`).join('');
{ const fc = $('faqCap'), cap = note('img/field/1499.webp'); if (fc && cap) { fc.textContent = cap; const fi = document.querySelector('.faq__pic img'); if (fi) fi.alt = cap; } }

$$('#qa details').forEach(d => { const s = d.querySelector('summary'), p = d.querySelector('p'); let next;
  /* The page is re-measured at the tap, in the layout the box will end in, so nothing is re-measured where the motion
     ends (that showed as a stutter on phones). The motion itself starts on the following frame, so the time the
     re-measure took is not made up in one big first step. Opening grows to the answer's real height, padding included:
     growing to 'auto' with the padding at 0 left the last 22 px to snap in at the end. */
  const then = f => { if (next) next.kill(); next = gsap.delayedCall(.001, f); };
  s.addEventListener('click', e => { if (reduce || !window.gsap) return; e.preventDefault();
    if (d.classList.contains('is-closing')) return;
    if (d.open) { d.classList.add('is-closing');
      d.open = false; ScrollTrigger.refresh(); d.open = true;   /* same task, so the closed state is never painted */
      then(() => gsap.to(p, { height: 0, opacity: 0, paddingBottom: 0, duration: .4, ease: 'power3.inOut', overwrite: true, onComplete: () => { d.open = false; d.classList.remove('is-closing'); gsap.set(p, { clearProps: 'all' }); } })); }
    else { gsap.killTweensOf(p); gsap.set(p, { clearProps: 'all' }); d.open = true; const h = p.offsetHeight, pb = parseFloat(getComputedStyle(p).paddingBottom) || 0;
      ScrollTrigger.refresh(); gsap.set(p, { height: 0, opacity: 0, paddingBottom: 0 });
      then(() => gsap.to(p, { height: h, opacity: 1, paddingBottom: pb, duration: .5, ease: 'power3.out', overwrite: true, clearProps: 'all' })); } }); });

/* ---------- booking -> WhatsApp ---------- */
const sel = $('stay'), act = $('act'), inEl = $('in'), outEl = $('out'), gu = $('guests'), meal = $('meal');
const rate = { cabin: +D.prices.hut_per_night, inn: +D.prices.room_per_night }, MEAL = +D.prices.meals_per_person_night;
sel.options[0].text = fill(t.optC); sel.options[1].text = fill(t.optI);
act.innerHTML = `<option value="">${t.none}</option>` + A.map(a => `<option value="${a.id}">${esc(a.name)}</option>`).join('');
const nightsN = () => Math.round((new Date(outEl.value) - new Date(inEl.value)) / 864e5);
const total = () => { const n = nightsN(); if (!(n > 0)) return null; const gN = Math.max(1, parseInt(gu.value) || 1); return n * (rate[sel.value] + (meal.checked ? MEAL * gN : 0)); };
const fmt = v => v === null ? '–' : (L === 'ar' ? `${v} ر.ع` : `OMR ${v}`), totS = { v: 0 };
const showTot = () => { gu.max = sel.value === 'cabin' ? D.hut.max_guests : 12; const v = total(), el = $('tot');
  if (v === null || reduce || !window.gsap) { totS.v = v || 0; el.textContent = fmt(v); return; }
  gsap.to(totS, { v, duration: .6, ease: 'power3.out', overwrite: true, onUpdate: () => { el.textContent = fmt(Math.round(totS.v)); } });
  gsap.fromTo(el, { scale: 1.14 }, { scale: 1, duration: .5, ease: 'back.out(3)', overwrite: true }); };
const iso = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
const today = new Date(), d1 = new Date(today); d1.setDate(d1.getDate() + 7); const d2 = new Date(d1); d2.setDate(d2.getDate() + 2);
inEl.value = iso(d1); outEl.value = iso(d2); inEl.min = outEl.min = iso(today);
[sel, inEl, outEl, gu, meal].forEach(x => x.addEventListener('input', showTot)); showTot();
document.addEventListener('click', e => { const p = e.target.closest('[data-pick]'); if (p) { sel.value = p.dataset.pick; showTot(); } const a = e.target.closest('[data-act]'); if (a) act.value = a.dataset.act; });
new MutationObserver(() => { const res = $('res'); if (!window.gsap || reduce || !res.firstChild) return;
  if (res.querySelector('.err')) gsap.fromTo(res, { x: -10 }, { x: 0, duration: .6, ease: 'elastic.out(1,.3)', overwrite: true });
  else gsap.fromTo(res, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out', overwrite: true }); }).observe($('res'), { childList: true });
$('f').addEventListener('submit', e => { e.preventDefault(); const res = $('res'), n = nightsN(), ph = $('phone').value.trim();
  if (!inEl.value || !outEl.value || inEl.value < inEl.min || !(n > 0)) { res.innerHTML = `<span class="err">${t.errD}</span>`; return; }
  if (!gu.value || !gu.checkValidity()) { gu.reportValidity(); return; }
  if (ph.replace(/\D/g, '').length < 8) { res.innerHTML = `<span class="err">${t.errP}</span>`; return; }
  const ax = A.find(x => x.id === act.value);
  const msg = [t.names[sel.value], `${t.fIn}: ${inEl.value}`, `${t.fOut}: ${outEl.value} (${t.nights(n)})`, `${t.fG}: ${gu.value}`, meal.checked ? t.mealY : '', ax ? `${t.actL}: ${ax.name}` : '', `${t.est}: ${fmt(total())}`, `${t.fPh}: ${ph}`, $('notes').value.trim()].filter(Boolean).join('\n');
  res.innerHTML = `${t.ok}<br><a class="btn btn--wa" href="https://wa.me/${WA}?text=${encodeURIComponent(msg)}"><svg><use href="#i-wa"/></svg>${t.fSend}</a>`; });

/* ---------- chrome ---------- */
const menuB = $('menu');
const setMenu = on => { if (on && window.gsap && !reduce) gsap.fromTo('#navLinks a', { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .7, ease: 'power4.out', stagger: .055, delay: .18, overwrite: true, clearProps: 'all' });
  $('bar').classList.toggle('is-open', on); menuB.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; };
menuB.addEventListener('click', () => setMenu(!$('bar').classList.contains('is-open')));
$('navLinks').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
const bar = $('bar'), dock = document.querySelector('.dock');
let dockUp = false, pastBook = false; const narrow = matchMedia('(max-width:699px)');
const onScroll = () => { bar.classList.toggle('is-solid', scrollY > 30); const up = scrollY > innerHeight * .5 && !(pastBook && narrow.matches); dock.classList.toggle('is-up', up);
  if (up && !dockUp && window.gsap && !reduce) gsap.fromTo('.dock .btn', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'back.out(1.8)', stagger: .09, delay: .12, overwrite: true });
  dockUp = up; };
addEventListener('scroll', onScroll, { passive: true }); onScroll();
/* On phones the bottom bar steps aside once the booking card fills most of the screen, and stays away through the
   footer below it, so it never covers the form (tablets keep it as before). Read from where the card's top is. */
if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { const past = e.isIntersecting || e.boundingClientRect.top < 0;
  if (past !== pastBook) { pastBook = past; onScroll(); } }, { rootMargin: '0px 0px -40% 0px' }).observe($('book'));
let glide;
/* the landing spot is read again on every frame, so a picture that loads on the way cannot throw it off */
const glideTo = el => { const dest = () => Math.max(0, Math.min(el.getBoundingClientRect().top + scrollY - bar.offsetHeight + 1, document.documentElement.scrollHeight - innerHeight));
  if (!window.gsap || reduce) { scrollTo(0, dest()); return; }
  const from = scrollY, o = { p: 0 }; if (glide) glide.kill();
  glide = gsap.to(o, { p: 1, duration: Math.min(1.2, .5 + Math.abs(dest() - from) / 5000), ease: 'power3.inOut', onUpdate: () => scrollTo(0, from + (dest() - from) * o.p) }); };
['wheel', 'touchstart'].forEach(ev => addEventListener(ev, () => { if (glide) glide.kill(); }, { passive: true }));
addEventListener('keydown', e => { if (glide && /^(Arrow|Page|Home|End| )/.test(e.key)) glide.kill(); });
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const el = a.getAttribute('href').length > 1 && document.getElementById(a.getAttribute('href').slice(1)); if (!el) return;
  e.preventDefault(); glideTo(el); });

/* ---------- hero headline: one line lit at a time ---------- */
const lines = $$('.hl');
let hi = 0, timer;
const pick = i => { hi = i; lines.forEach((l, k) => l.classList.toggle('is-on', k === i)); };
const cycle = () => { clearInterval(timer); if (!reduce && lines.length) timer = setInterval(() => pick((hi + 1) % lines.length), 4200); };
lines.forEach((l, i) => l.addEventListener('mouseenter', () => { pick(i); cycle(); }));
pick(0); cycle();

/* ---------- motion ---------- */
const rootEl = document.documentElement;
if (!window.gsap) { rootEl.classList.remove('intro'); return; }
gsap.registerPlugin(...[window.ScrollTrigger, window.SplitText, window.DrawSVGPlugin, window.Flip, window.CustomEase].filter(Boolean));
/* tour tracking is state, not decoration: it runs with reduced motion too */
if (reduce) { rootEl.classList.remove('intro'); return; }

/* house eases: "trail" settles long and soft, "plant" lands like a boot */
const TRAIL = window.CustomEase ? CustomEase.create('trail', 'M0,0 C0.16,1 0.3,1 1,1') : 'expo.out';
const PLANT = window.CustomEase ? CustomEase.create('plant', 'M0,0 C0.3,1.5 0.55,1 1,1') : 'back.out(1.6)';
const rtl = rootEl.dir === 'rtl', sx = rtl ? -1 : 1;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
/* no once:true: a self-killed trigger breaks later refreshes when the page loads mid-scroll */
const once = (trigger, start = 'top 85%') => ({ trigger, start });
const first = fn => { let done = false; return (...a) => { if (!done) { done = true; fn(...a); } }; };

/* intro: the waymark opens, then the hero arrives */
lines.forEach(l => { l.innerHTML = `<span class="hl__in" style="display:block">${l.innerHTML}</span>`; });
const hasCurtain = rootEl.classList.contains('intro'), t0 = hasCurtain ? .75 : 0;
const intro = gsap.timeline({ defaults: { ease: TRAIL } });
if (hasCurtain) intro.to('.curtain i', { xPercent: i => (i % 2 ? -101 : 101) * sx, duration: .95, ease: 'power4.inOut', stagger: .1 }, .15)
  .add(() => rootEl.classList.remove('intro'), 1.35);
intro.from('.hl__in', { yPercent: 115, duration: 1.2, stagger: .12 }, t0)
  .from('.hero .eyebrow, .hero__lead, .hero__cta, .hero__guide', { y: 24, opacity: 0, duration: .9, stagger: .08 }, t0 + .35)
  .from('.bar > *:not(.prog):not(nav)', { y: -24, opacity: 0, duration: .7, stagger: .06, clearProps: 'all' }, t0 + .2);

/* hero leaves with depth */
gsap.to('#heroH', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
/* headings and quotes rise line by line */
document.fonts.ready.then(() => {
  $$('.split, .guide__q').forEach(el => {
    SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: self => gsap.from(self.lines, { yPercent: 110, duration: 1.1, ease: TRAIL, stagger: .1, scrollTrigger: once(el, 'top 88%') }) });
  });
  ScrollTrigger.refresh();
});

/* eyebrows: the waymark paints itself, then the label */
$$('.eyebrow').forEach(el => { if (el.closest('.hero')) return; const w = el.querySelector('.way');
  const tl = gsap.timeline({ scrollTrigger: once(el, 'top 90%') });
  if (w) tl.from(w, { scaleX: 0, transformOrigin: rtl ? 'right center' : 'left center', duration: .5, ease: PLANT });
  tl.from(el, { opacity: 0, x: -14 * sx, duration: .6, ease: TRAIL }, 0); });
$$('.head__p').forEach(el => gsap.from(el, { y: 22, opacity: 0, duration: .9, ease: TRAIL, delay: .15, scrollTrigger: once(el, 'top 90%') }));

const FX = ({ off: 0, soft: .45 })[(() => { try { return localStorage.getItem('labFx'); } catch (e) { return null; } })()] ?? 1;
if (FX) {
/* section transitions: zoom in, parallax, cards that grow to full width */
gsap.to('.hero__film', { yPercent: 24 * FX, scale: 1 + .2 * FX, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 } });
gsap.to('.hero__text', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '25% top', end: '85% top', scrub: .6 } });
const grow = (sel, x) => $$(sel).forEach(el => gsap.fromTo(el, { clipPath: 'inset(0% ' + x * FX + '% 0% ' + x * FX + '% round ' + 44 * FX + 'px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: .6 } }));
grow('.tours', 7); grow('.stays', 9); grow('.gallery', 9);
gsap.fromTo('.tours', { '--ps': 1.05 + .4 * FX, '--py': '-6%' }, { '--ps': 1.05, '--py': '0%', ease: 'none', scrollTrigger: { trigger: '.tours', start: 'top bottom', end: 'top top', scrub: .6 } });
gsap.fromTo('.tours', { '--py': '0%' }, { '--py': '14%', ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.tours', start: 'top top', end: 'bottom top', scrub: .6 } });
$$('.bookcard, .gal, #qa').forEach(el => gsap.fromTo(el, { scale: 1 - .1 * FX, y: 70 * FX }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 62%', scrub: .6 } }));
gsap.fromTo('.faq__pic img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.faq', start: 'top bottom', end: 'bottom top', scrub: .6 } });
$$('.day__pic img').forEach(img => gsap.fromTo(img, { yPercent: -8, scale: 1.2 }, { yPercent: 8, scale: 1.2, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: .6 } }));
}

/* the eight ways */
gsap.from('.peak', { y: 70, opacity: 0, duration: .9, ease: TRAIL, stagger: .06, clearProps: 'transform,opacity', scrollTrigger: once('#tourList', 'top 88%') });
gsap.from('.peak__n', { scale: 0, duration: .5, ease: PLANT, stagger: .06, delay: .3, scrollTrigger: once('#tourList', 'top 88%') });
gsap.from('.altim', { y: 18, opacity: 0, duration: .8, ease: TRAIL, scrollTrigger: once('.altim', 'top 94%') });
const mm = gsap.matchMedia();
gsap.from('.custom', { y: 50, opacity: 0, rotation: -1.5 * sx, duration: 1, ease: TRAIL, scrollTrigger: once('.custom') });

/* trips around Oman: the road draws itself, the days rise beside it */
omIntro(PLANT);
gsap.from('.opick', { y: 24, opacity: 0, duration: .8, ease: TRAIL, clearProps: 'transform,opacity', scrollTrigger: once('.opick', 'top 92%') });
gsap.from('#omDays .leg:not([hidden])', { y: 30, opacity: 0, duration: .8, ease: TRAIL, stagger: .07, clearProps: 'transform,opacity', scrollTrigger: once('#omDays', 'top 88%') });
gsap.from('.ofacts li, .oman__cta', { y: 24, opacity: 0, duration: .8, ease: TRAIL, stagger: .08, clearProps: 'transform,opacity', scrollTrigger: once('.ofacts', 'top 92%') });

/* guide and guests */
gsap.fromTo('.host__frame img', { yPercent: -5, scale: 1.14 }, { yPercent: 5, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.host', start: 'top bottom', end: 'bottom top', scrub: true } });
gsap.from('.host__pic', { y: 70, rotation: -9 * sx, opacity: 0, duration: 1.1, ease: TRAIL, scrollTrigger: once('.host__pic', 'top 88%') });
gsap.from('.host__bio, .host__who .btn', { y: 26, opacity: 0, duration: .9, ease: TRAIL, stagger: .12, scrollTrigger: once('.host__bio', 'top 92%') });
$$('.hello__track').forEach((t, i) => { t.innerHTML += t.innerHTML; const back = i === 1; gsap.set(t, { xPercent: back ? -50 : 0 });
  const tw = gsap.to(t, { xPercent: back ? 0 : -50, duration: 46, ease: 'none', repeat: -1 });
  ScrollTrigger.create({ trigger: '.hello', start: 'top bottom', end: 'bottom top', onUpdate: s => { const v = Math.min(6, Math.abs(s.getVelocity()) / 260); gsap.timeline({ overwrite: true }).to(tw, { timeScale: 1 + v, duration: .2 }).to(tw, { timeScale: 1, duration: 1.2 }, '+=.2'); } }); });
gsap.from('.way--tape', { scale: 0, rotation: -40, duration: .6, ease: PLANT, delay: .6, scrollTrigger: once('.host__pic', 'top 88%') });

/* counting numbers */
const countUp = (el, trigger) => { const node = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.nodeValue)); if (!node) return;
  const m = node.nodeValue.match(/^(\D*)(\d+(?:\.\d+)?)([\s\S]*)$/); if (!m) return;
  const end = +m[2], dec = (m[2].split('.')[1] || '').length, o = { v: 0 }, put = () => { node.nodeValue = m[1] + o.v.toFixed(dec) + m[3]; };
  put(); return gsap.to(o, { v: end, duration: 1.3, ease: 'power2.out', onUpdate: put, scrollTrigger: once(trigger || el, 'top 88%') }); };

/* stays */
$$('[data-fan]').forEach(fan => { gsap.set($$('.fan__c', fan), { rotation: 0, xPercent: 0, scale: .9 });
  ScrollTrigger.create({ trigger: fan, start: 'top 72%', onEnter: first(() => fan._lay(1)) });
  if (fine) { const cards = $$('.fan__c', fan), tx = gsap.quickTo(cards, 'x', { duration: .6, ease: 'power3.out' });
    fan.addEventListener('pointermove', e => { const r = fan.getBoundingClientRect(); tx(((e.clientX - r.left) / r.width - .5) * 26); });
    fan.addEventListener('pointerleave', () => tx(0)); } });
$$('.stay').forEach(el => {
  gsap.from(el.querySelectorAll('.stay__body > *'), { y: 30, opacity: 0, duration: .8, ease: TRAIL, stagger: .07, scrollTrigger: once(el.querySelector('.stay__body'), 'top 86%') });
  gsap.from(el.querySelectorAll('.feat li'), { scale: .5, opacity: 0, duration: .5, ease: PLANT, stagger: .04, delay: .25, scrollTrigger: once(el.querySelector('.feat'), 'top 92%') });
  const pr = el.querySelector('.stay__price b'); if (pr) countUp(pr); });

/* reviews */
gsap.from('.mark', { y: 30, opacity: 0, scale: .9, duration: .7, ease: PLANT, stagger: .1, scrollTrigger: once('#rvSum', 'top 92%') });
$$('.mark b').forEach(b => countUp(b, '#rvSum'));
gsap.from('#rvList, .deck__nav', { y: 50, opacity: 0, duration: .9, ease: TRAIL, stagger: .1, scrollTrigger: once('#rvList', 'top 90%') });
ScrollTrigger.create({ trigger: '#rvList', start: 'top 78%', onEnter: first(() => deck.fan()) });

/* places */
gsap.from('#chips .chip, #albums .chip', { y: 16, opacity: 0, duration: .5, ease: TRAIL, stagger: .05, scrollTrigger: once('#chips', 'top 92%') });
const seen = new WeakSet();
ScrollTrigger.batch(placeEls, { start: 'top 90%', onEnter: all => { const els = all.filter(e => !seen.has(e)); els.forEach(e => seen.add(e)); if (!els.length) return;
  gsap.from(els, { y: 60, opacity: 0, rotation: i => (i % 2 ? 2 : -2) * sx, duration: .9, ease: PLANT, stagger: .09, clearProps: 'transform,opacity' });
  gsap.from(els.map(e => e.querySelector('.place__km')), { scale: 0, rotation: -12, duration: .6, ease: PLANT, stagger: .09, delay: .3 }); } });
const pcu = placeEls.map(el => countUp(el.querySelector('.place__km b'), el)).filter(Boolean);
placesDone = () => { placeEls.forEach(e => seen.add(e)); pcu.forEach(tw => { const st = tw.scrollTrigger; if (st) st.kill(false, true); tw.progress(1, false); });
  const kms = $$('.place__km'); gsap.killTweensOf(kms); gsap.killTweensOf(placeEls); gsap.set(kms, { clearProps: 'transform' }); gsap.set(placeEls, { clearProps: 'transform,opacity' }); placesDone = () => {}; };

/* three days */
$$('.day').forEach((el, i) => { const tl = gsap.timeline({ scrollTrigger: once('.days', 'top 80%'), delay: i * .14 });
  tl.from(el, { y: 80, opacity: 0, duration: .9, ease: TRAIL })
    .from(el.querySelector('.day__pic img'), { scale: 1.3, duration: 1.4, ease: TRAIL }, 0)
    .from(el.querySelector('.day__n'), { yPercent: 110, duration: .8, ease: PLANT }, .25)
    .from(el.querySelector('h3'), { y: 20, opacity: 0, duration: .6, ease: TRAIL }, .35)
    .from(el.querySelectorAll('li'), { x: -18 * sx, opacity: 0, duration: .5, ease: TRAIL, stagger: .07 }, .45); });
gsap.from('.plan__cta', { y: 40, opacity: 0, duration: .9, ease: TRAIL, scrollTrigger: once('.plan__cta', 'top 92%') });

/* gallery */
ScrollTrigger.create({ trigger: '#gal', start: 'top 85%', onEnter: first(() => gsap.from('#gal button', { y: 50, opacity: 0, scale: .9, duration: .7, ease: TRAIL, stagger: { each: .05, from: 'start' } })) });
gsap.from('.vid', { x: 70 * sx, opacity: 0, duration: .8, ease: TRAIL, stagger: .08, scrollTrigger: once('#vids', 'top 90%') });

/* FAQ */
gsap.from('#qa details', { y: 24, opacity: 0, duration: .7, ease: TRAIL, stagger: .07, scrollTrigger: once('#qa') });
gsap.from('.faq__pic', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.2, ease: TRAIL, scrollTrigger: once('.faq__grid', 'top 78%') });

/* booking */
gsap.fromTo('.book__pic img', { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.book', start: 'top bottom', end: 'bottom top', scrub: true } });
gsap.from('#f > *', { y: 26, opacity: 0, duration: .7, ease: TRAIL, stagger: .06, scrollTrigger: once('#f', 'top 86%') });

/* footer: the wordmark is pulled up by the scroll, the contact lines decode */
if (window.ScrambleTextPlugin) gsap.registerPlugin(ScrambleTextPlugin);
document.fonts.ready.then(() => {
  const chars = SplitText.create('.foot__lat', { type: 'chars' }).chars;
  /* on a phone the wordmark rises once as the footer comes in, instead of following the scroll to the page's very last
     pixel */
  const footTl = gsap.timeline({ scrollTrigger: PHONE ? once('.foot', 'top 85%') : { trigger: '.foot', start: 'top 96%', end: 'bottom bottom', scrub: .9 } })
    .from(chars, { yPercent: 120, scaleY: 1.7, transformOrigin: '50% 100%', ease: 'power3.out', duration: 1, stagger: .09 })
    .from('.foot__ar', { clipPath: rtl ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)', xPercent: 14, ease: 'power3.out', duration: 1 }, .35);
  if (PHONE) footTl.timeScale(1.6);
  if (fine) { const big = document.querySelector('.foot__big'), to = chars.map(ch => gsap.quickTo(ch, 'y', { duration: .5, ease: 'power3.out' }));
    big.addEventListener('pointermove', e => chars.forEach((ch, i) => { const r = ch.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)); to[i](-Math.max(0, 1 - d / (r.width * 2.2)) * r.height * .16); }));
    big.addEventListener('pointerleave', () => to.forEach(q => q(0))); }
  const words = SplitText.create('.foot__cols p', { type: 'words' }).words;
  gsap.from(words, { opacity: 0, y: 16, ...(!PHONE && { filter: 'blur(6px)' }), duration: .7, ease: TRAIL, stagger: .035, scrollTrigger: once('.foot__cols', 'top 96%') });   /* no blur on a phone */
});
gsap.from('.foot__cols li a', { yPercent: 115, duration: .8, ease: TRAIL, stagger: .08, scrollTrigger: once('.foot__cols', 'top 96%') });
if (window.ScrambleTextPlugin) $$('.foot .x-phone, .foot .x-email, .foot .x-igh').forEach((el, i) => { const txt = el.textContent, pool = /\d{4}/.test(txt) ? '0123456789' : 'abcdefghijklmnopqrstuvwxyz@._';
  const run = (d = 0) => gsap.to(el, { duration: 1.1, delay: d, ease: 'none', overwrite: true, scrambleText: { text: txt, chars: pool, speed: .7, revealDelay: .15 } });
  ScrollTrigger.create({ trigger: '.foot__cols', start: 'top 96%', onEnter: first(() => run(.35 + i * .12)) });
  if (fine) el.closest('a').addEventListener('mouseenter', () => run()); });
gsap.from('.foot__c', { opacity: 0, ...(!PHONE && { letterSpacing: '.3em' }), duration: 1.1, ease: TRAIL, delay: .5, scrollTrigger: once('.foot__c', 'top 100%') });   /* a phone only fades it in: spaced out, the line took a second row, so the page was 17 px taller until the reveal ended and then shrank under the finger at the very bottom (measured 2026-12-11) */

/* nav: letters hop on hover, a waymark slides under the section in view */
if (fine) document.fonts.ready.then(() => $$('#navLinks a').forEach(a => { a.innerHTML = `<span>${a.innerHTML}</span>`;
  const sp = L === 'ar' ? null : SplitText.create(a.firstChild, { type: 'chars' });
  a.addEventListener('mouseenter', () => { if (sp) gsap.fromTo(sp.chars, { y: 0 }, { y: -5, duration: .16, ease: 'power2.out', stagger: .022, yoyo: true, repeat: 1, overwrite: true });
    else gsap.fromTo(a.firstChild, { y: 0 }, { y: -4, duration: .18, ease: 'power2.out', yoyo: true, repeat: 1, overwrite: true }); }); }));
mm.add('(min-width: 1000px)', () => { const nav = $('navLinks'), mark = document.createElement('i'); mark.className = 'navmark'; nav.appendChild(mark);
  let cur = null;
  const move = a => { if (a === cur) return; cur = a; $$('a', nav).forEach(x => x.classList.toggle('is-cur', x === a));
    if (!a) { gsap.to(mark, { opacity: 0, duration: .3, overwrite: true }); return; }
    const r = a.getBoundingClientRect(), n = nav.getBoundingClientRect(), x = rtl ? r.right - n.right : r.left - n.left;
    gsap.to(mark, { x, width: r.width, opacity: 1, duration: .6, ease: TRAIL, overwrite: true }); };
  const sts = $$('a', nav).filter(a => a.offsetParent).map(a => { const sec = document.querySelector(a.getAttribute('href'));
    return sec && ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: s => { if (s.isActive) move(a); else if (cur === a) move(null); } }); });
  return () => { sts.forEach(s => s && s.kill()); mark.remove(); };
});

/* buttons: press everywhere, magnetic on a mouse */
$$('.btn').forEach(b => {
  b.classList.add('mag');
  b.addEventListener('pointerdown', () => gsap.to(b, { scale: .95, duration: .15, ease: 'power2.out' }));
  const up = () => gsap.to(b, { scale: 1, duration: .5, ease: PLANT });
  b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  if (!fine || b.closest('.dock')) { b.addEventListener('pointerleave', up); return; }
  const mx = gsap.quickTo(b, 'x', { duration: .45, ease: 'power3.out' }), my = gsap.quickTo(b, 'y', { duration: .45, ease: 'power3.out' });
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .22); my((e.clientY - r.top - r.height / 2) * .3); });
  b.addEventListener('pointerleave', () => { mx(0); my(0); up(); });
});
addEventListener('load', () => ScrollTrigger.refresh());
})();

/* hero film: plays unless the visitor asked for less motion */
{ const v = document.getElementById('heroVid'); if (v && !matchMedia('(prefers-reduced-motion: reduce)').matches) { v.muted = true;
  const go = () => { const p = v.play(); if (p) p.catch(() => {}); };
  /* Phones: the poster holds the hero while the page's own files come in, then the film starts (on load, or 2.5 s after
     this line, whichever is first). A phone that asks to save data keeps the poster. Wider screens start it at once, as before. */
  if (!matchMedia('(max-width:699px)').matches) go();
  else if (!(navigator.connection && navigator.connection.saveData)) { let t; const once = () => { clearTimeout(t); removeEventListener('load', once); go(); };
    if (document.readyState === 'complete') once(); else { addEventListener('load', once); t = setTimeout(once, 2500); } } } }
