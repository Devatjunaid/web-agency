// Apps section: /apps hub, one page per Android app, and the /app-development service page.
// App pages only link to the hub, sibling apps, the app development page and Google Play,
// so they don't spread link equity or topical signals across the web design pages.
import { MEDIA } from './apps-media.mjs';
import { APPS_A } from './apps-data-a.mjs';
import { APPS_B } from './apps-data-b.mjs';
import { APPS_C } from './apps-data-c.mjs';
import { APPS_D } from './apps-data-d.mjs';
import { EXTRA_A } from './apps-extra-a.mjs';
import { EXTRA_B } from './apps-extra-b.mjs';
import { EXTRA_C } from './apps-extra-c.mjs';
import { EXTRA_D } from './apps-extra-d.mjs';

const EXTRA = { ...EXTRA_A, ...EXTRA_B, ...EXTRA_C, ...EXTRA_D };

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

export const APP_GROUPS = [
  ['diy', 'Home, DIY and building calculators', 'Measuring and estimating tools for builders, makers and homeowners: roof pitch, concrete, bricks, 3D printing, solar, inverter backup, pool water and noise.'],
  ['car', 'Car, EV and travel apps', 'Know what a journey costs, what a warning light means, when the next service is due and how to claim back money when a train runs late.'],
  ['money', 'Money, work and trading apps', 'Track hours and pay, send invoices and quotes, log cash spending and size trades by risk.'],
  ['health', 'Health and wellbeing apps', 'Reminders, logs and timers for medication, blood pressure, habits and cold plunges.'],
  ['pets', 'Pet care apps', 'Vaccines, medication and food safety for dogs, cats and other pets.'],
  ['media', 'Video, audio, documents and design apps', 'Compress video, add subtitles, dictate notes, sign PDFs, pick colours and check whether an image is AI generated.'],
  ['learn', 'Learning apps and kids games', 'Coding lessons, exam planning and calm, ad-light learning games for young children.'],
  ['life', 'Lifestyle apps', 'Plan outfits from your own wardrobe and cook with what is already in the fridge.'],
];

export const APPS = [...APPS_A, ...APPS_B, ...APPS_C, ...APPS_D].map((a) => ({ ...a, ...(EXTRA[a.slug] || {}), faqs: [...a.faqs, ...((EXTRA[a.slug] || {}).faqs || [])], updatedIso: new Date(a.updated + ' UTC').toISOString().slice(0, 10) }));

const playUrl = (a) => `https://play.google.com/store/apps/details?id=${a.pkg}`;
const icon = (a) => `/assets/apps/${a.slug}/icon.webp`;
const shots = (a) => (MEDIA[a.slug] || []).map(([n, w, h]) => ({ src: `/assets/apps/${a.slug}/shot${n}.webp`, w, h }));

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
});
const faqHtml = (faqs) => `<div class="faq" data-reveal>${faqs.map(([q, a]) => `<details><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="faq__a"><p>${a}</p></div></details>`).join('')}</div>`;

const playBtn = (a, big) => `<a href="${playUrl(a)}" class="btn btn--primary${big ? ' btn--lg' : ''}" target="_blank" rel="noopener" data-magnetic><span>Get it on Google Play</span><i class="btn__arrow" aria-hidden="true">↗</i></a>`;

export function appCard(a, h = 'h3') {
  return `<a class="app-card" href="/apps/${a.slug}"><img src="${icon(a)}" alt="" width="64" height="64" loading="lazy" decoding="async"><span><${h}>${esc(a.name)}</${h}><small>${esc(a.card)}</small></span></a>`;
}

function crumbs(a) {
  return `<ol class="crumbs" data-reveal><li><a href="/">Home</a></li><li><a href="/apps">Apps</a></li><li aria-current="page">${esc(a.short)}</li></ol>`;
}

export function keyFacts(a) {
  return [
    `${a.name} is a free Android app on Google Play${a.iap ? ' (ads, optional in-app purchases)' : ' (supported by ads)'}.`,
    `Works offline: ${a.offline}.`,
    `No account or sign-up is needed${a.account === false ? '' : ' for the main features'}.`,
    `Main features: ${a.features.map(([h]) => h).slice(0, 4).join(', ')}.`,
    `Best for: ${a.who.slice(0, 3).map((w) => strip(w).replace(/^./, (c) => c.toLowerCase())).join('; ')}.`,
    `Last updated on Google Play: ${a.updated}. Developer: Super Dev Labs, our in-house app studio.`,
  ];
}

export function appPage(a) {
  const media = shots(a);
  const facts6 = keyFacts(a);
  const group = APP_GROUPS.find((g) => g[0] === a.group);
  const siblings = APPS.filter((x) => x.group === a.group && x.slug !== a.slug).slice(0, 4);
  const facts = [
    ['Price', a.iap ? 'Free, with ads and optional in-app purchases' : 'Free, supported by ads'],
    ['Platform', 'Android phones and tablets'],
    ['Account', a.account === false ? 'Not needed' : 'Optional'],
    ['Works offline', a.offline],
    ['Category', a.catLabel],
    ['Last updated', a.updated],
    ['Developer', 'Super Dev Labs (our app studio)'],
  ];
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'MobileApplication', name: a.name, alternateName: a.short,
      description: a.description, operatingSystem: 'Android', applicationCategory: a.schemaCat,
      url: `https://thefastdesigns.co.uk/apps/${a.slug}`, installUrl: playUrl(a), downloadUrl: playUrl(a),
      image: icon(a), screenshot: media.slice(0, 3).map((m) => m.src), dateModified: a.updatedIso,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' }, isAccessibleForFree: true, inLanguage: 'en', sameAs: playUrl(a),
      keywords: [a.short, ...a.faqs.slice(0, 3).map(([q]) => q.replace(/\?$/, ''))].join(', '),
      featureList: a.features.map(([h]) => h).join(', '),
      author: { '@type': 'Organization', name: 'Super Dev Labs', url: 'https://play.google.com/store/apps/dev?id=7444106872492749287' },
      publisher: { '@id': 'https://thefastdesigns.co.uk/#organization' },
    },
    faqSchema(a.faqs),
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': `https://thefastdesigns.co.uk/apps/${a.slug}#webpage`,
      url: `https://thefastdesigns.co.uk/apps/${a.slug}`, name: a.title, description: a.description, inLanguage: 'en-GB',
      dateModified: a.updatedIso, isPartOf: { '@type': 'WebSite', name: 'The Fast Designs', url: 'https://thefastdesigns.co.uk/' },
      author: { '@id': 'https://thefastdesigns.co.uk/#organization' }, about: { '@type': 'MobileApplication', name: a.name },
      primaryImageOfPage: icon(a), significantLink: playUrl(a),
    },
    {
      '@context': 'https://schema.org', '@type': 'HowTo', name: a.stepsTitle, totalTime: 'PT5M',
      step: a.steps.map((t, i) => ({ '@type': 'HowToStep', position: i + 1, text: strip(t) })),
    },
  ];
  const body = `
<section class="phero app-hero">
  <div class="phero__bg"><div class="grid-bg"></div></div>
  <div class="container">
    ${crumbs(a)}
    <div class="app-hero__grid">
      <img class="app-hero__icon" src="${icon(a)}" alt="${esc(a.short)} app icon" width="128" height="128" fetchpriority="high">
      <div>
        <p class="eyebrow" data-reveal>${esc(a.eyebrow)}</p>
        <h1 class="h-xl app-hero__h1">${a.h1}</h1>
        <p class="app-hero__lead" data-reveal>${esc(a.lead)}</p>
        <div class="app-hero__cta" data-reveal>${playBtn(a, true)}<span class="app-pill">Free · Android${a.offline.startsWith('Yes') ? ' · Works offline' : ''}</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section--tight" style="padding-bottom:0">
  <div class="container"><div class="lp-answer" data-reveal><p class="eyebrow">Quick answer</p><p>${a.answer}</p></div>
  <div class="app-keyfacts" data-reveal><h2 class="eyebrow">Key facts</h2><ul>${facts6.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div></div>
</section>

${media.length ? `<section class="section--tight">
  <div class="container">
    <h2 class="h-md" style="margin-bottom:20px">${esc(a.short)} screenshots</h2>
    <div class="app-shots" tabindex="0" aria-label="${esc(a.short)} screenshots, scroll sideways">${media.map((m, i) => `<figure><img src="${m.src}" alt="${esc(a.short)} app screenshot ${i + 1} of ${media.length}${a.shotAlt && a.shotAlt[i] ? ': ' + esc(a.shotAlt[i]) : ''}" width="${m.w}" height="${m.h}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async"></figure>`).join('')}</div>
  </div>
</section>` : ''}

<section class="section--tight">
  <div class="container cs-two">
    <div><h2 class="h-md">${esc(a.introTitle)}</h2></div>
    <div data-reveal>${a.intro.map((t) => `<p class="cs-text">${t}</p>`).join('')}
      <div class="table-wrap app-facts"><table><caption class="sr-only">${esc(a.short)} at a glance</caption><tbody>${facts.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
    </div>
  </div>
</section>

<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Features</p><h2 class="h-lg">${esc(a.featuresTitle)}</h2></div></div>
    <div class="svc-grid" data-stagger=".06">${a.features.map(([h, p]) => `<div class="svc app-feat"><h3>${esc(h)}</h3><p>${p}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>How to use it</p><h2 class="h-md">${esc(a.stepsTitle)}</h2></div>
    <div data-reveal><ol class="lp-list app-steps">${a.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>
  </div>
</section>

${a.sections.map((s) => `<section class="section--tight">
  <div class="container cs-two">
    <div><h2 class="h-md">${esc(s.t)}</h2></div>
    <div data-reveal>${s.html.map((t) => (t.startsWith('<') ? t : `<p class="cs-text">${t}</p>`)).join('')}</div>
  </div>
</section>`).join('\n')}

${a.uses ? `<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Use cases</p><h2 class="h-lg">When to use ${esc(a.short)}</h2></div></div>
    <div class="values lp-why app-uses" data-stagger=".06">${a.uses.map(([h, p]) => `<div class="value"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>` : ''}

${a.cmp ? `<section class="section--tight">
  <div class="container">
    <h2 class="h-md" style="margin-bottom:20px">${esc(a.cmp.t)}</h2>
    <div class="table-wrap app-cmp"><table><thead><tr><th scope="col">&nbsp;</th>${a.cmp.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${a.cmp.rows.map(([k, x, y]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(x)}</td><td>${esc(y)}</td></tr>`).join('')}</tbody></table></div>
    ${a.cmp.note ? `<p class="cs-note">${esc(a.cmp.note)}</p>` : ''}
  </div>
</section>` : ''}

${a.tips ? `<section class="section--tight">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>Tips</p><h2 class="h-md">Tips for getting the most from ${esc(a.short)}</h2></div>
    <div data-reveal><ul class="lp-list">${a.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
  </div>
</section>` : ''}

<section class="section--tight">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>Who it's for</p><h2 class="h-md">${esc(a.whoTitle)}</h2></div>
    <div data-reveal><ul class="lp-list">${a.who.map((w) => `<li>${w}</li>`).join('')}</ul>${a.note ? `<p class="cs-note">${a.note}</p>` : ''}</div>
  </div>
</section>

<section class="section">
  <div class="container faq-wrap">
    <div><p class="eyebrow" data-reveal>FAQ</p><h2 class="h-lg">${esc(a.short)} FAQs</h2></div>
    ${faqHtml(a.faqs)}
  </div>
</section>

<section class="section--tight">
  <div class="container"><div class="app-about" data-reveal>
    <h2 class="eyebrow">About this page</h2>
    <p>Written by the team that designed and built ${esc(a.name)} at The Fast Designs, published on Google Play under our Super Dev Labs developer account. Features and facts on this page come from the app itself and its Google Play listing. App last updated: <time datetime="${a.updatedIso}">${esc(a.updated)}</time>. Questions or bug reports: <a href="mailto:{{EMAIL}}">{{EMAIL}}</a>.</p>
  </div></div>
</section>

<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>More from our app studio</p><h2 class="h-md">${esc(group[1])}</h2></div><a href="/apps" class="btn btn--ghost" data-reveal><span>All ${APPS.length} apps</span><i class="btn__arrow" aria-hidden="true">→</i></a></div>
    <div class="app-grid">${siblings.map((x) => appCard(x)).join('')}</div>
  </div>
</section>

<section class="section--tight" style="padding-bottom:clamp(80px,10vw,140px)">
  <div class="container">
    <div class="cta" data-reveal="scale">
      <p class="eyebrow">Free download</p>
      <h2 class="h-lg">Get ${esc(a.short)} on Android</h2>
      <p>${esc(a.ctaText)} ${esc(a.short)} was designed and built by our own team. If you want an app like this for your business, see our <a href="/app-development">app development service</a>.</p>
      <div class="cta__actions">${playBtn(a, true)}<a href="/app-development" class="btn btn--ghost btn--lg" data-magnetic><span>App development</span></a></div>
    </div>
  </div>
</section>`;
  return { meta: { route: `/apps/${a.slug}`, slug: 'app', crumb: a.short, parent: ['Apps', '/apps'], priority: 0.6, title: a.title, description: a.description, schema }, body };
}

const HUB_FAQS = [
  ['Are your Android apps free?', 'Yes. Every app listed here is free to download from Google Play. They are supported by ads, and a few offer optional in-app purchases. Nothing on this page needs a subscription to use the main features.'],
  ['Do I need to create an account?', 'No. None of these apps asks you to sign up. Your data is stored on your own phone, and most apps let you export or back it up to a file.'],
  ['Which apps work offline?', 'Most of them. The calculators, trackers, timers, kids games, voice to text, video compressor, PDF signer and AI image detector all do their main job without an internet connection. Each app page has an "at a glance" table that says exactly what works offline.'],
  ['Are the apps available on iPhone?', 'Not yet. All 36 apps are Android apps, published on Google Play and built for Android phones and tablets.'],
  ['Who makes these apps?', 'Our own team designs, builds and maintains them, and they are published under our Super Dev Labs developer account on Google Play. The same people build Android apps for clients through our <a href="/app-development">app development service</a>.'],
  ['How do I report a bug or ask for a feature?', `Email <a href="mailto:{{EMAIL}}">{{EMAIL}}</a> with the app name and what happened, or leave a review on Google Play. We read both and fix reported bugs in the next update.`],
];

export function appsHubPage() {
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Free Android apps by our app studio', url: 'https://thefastdesigns.co.uk/apps',
      mainEntity: { '@type': 'ItemList', numberOfItems: APPS.length, itemListElement: APPS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://thefastdesigns.co.uk/apps/${a.slug}`, name: a.name })) },
    },
    faqSchema(HUB_FAQS),
  ];
  const body = `
<section class="phero">
  <div class="phero__bg"><div class="grid-bg"></div></div>
  <div class="container">
    <ol class="crumbs" data-reveal><li><a href="/">Home</a></li><li aria-current="page">Apps</li></ol>
    <div class="phero__grid">
      <div>
        <p class="eyebrow" data-reveal>Our apps · ${APPS.length} on Google Play</p>
        <h1 class="h-xl" data-split>Free Android apps <em>built by our team</em></h1>
      </div>
      <div class="phero__aside" data-reveal style="--d:.3s"><p style="margin:0 0 22px">Calculators, trackers, reminders, video and document tools and kids learning games. All free, no account needed, and most work offline. Every app is designed, built and updated in-house.</p><a href="#app-list" class="btn btn--primary" data-magnetic><span>Browse the apps</span><i class="btn__arrow" aria-hidden="true">↓</i></a></div>
    </div>
    <div class="lp-stats" data-stagger=".08"><div><b>${APPS.length}</b><span>Android apps live on Google Play</span></div><div><b>£0</b><span>to download every app</span></div><div><b>0</b><span>accounts or sign-ups needed</span></div></div>
  </div>
</section>

<section class="section--tight" style="padding-bottom:0">
  <div class="container"><div class="lp-answer" data-reveal><p class="eyebrow">Quick answer</p><p>We publish ${APPS.length} free Android apps on Google Play under our Super Dev Labs developer account. They include a decibel meter, a roof pitch and stair calculator, a forex lot size calculator, a habit tracker, an invoice maker, a pill reminder, pet vaccine and medication trackers, a video compressor, auto subtitles, voice to text and learning games for children aged 3 to 8. None of them needs an account and most work offline.</p></div></div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><h2 class="h-md">Why a web agency builds its own apps</h2></div>
    <div data-reveal>
      <p class="cs-text">Building and shipping our own products keeps our skills sharp. Each app has gone through the same steps a client app goes through: keyword research, interface design, development, testing on real devices, Google Play review and regular updates after launch.</p>
      <p class="cs-text">The apps share a few rules. They solve one clear problem, they open fast, they keep your data on your phone, and they never force you to sign up. Where a calculation is involved, the formula is shown so you can check the answer yourself.</p>
      <p class="cs-text">If you want an Android app built for your own business or idea, our <a href="/app-development">app development service</a> uses the same process and the same team.</p>
    </div>
  </div>
</section>

<div id="app-list"></div>
${APP_GROUPS.map(([id, name, text]) => `<section class="section--tight">
  <div class="container">
    <div class="shead"><div><h2 class="h-md">${esc(name)}</h2></div><p data-reveal>${esc(text)}</p></div>
    <div class="app-grid">${APPS.filter((a) => a.group === id).map((a) => appCard(a)).join('')}</div>
  </div>
</section>`).join('\n')}

<section class="section">
  <div class="container faq-wrap">
    <div><p class="eyebrow" data-reveal>FAQ</p><h2 class="h-lg">Questions about our apps</h2></div>
    ${faqHtml(HUB_FAQS)}
  </div>
</section>

<section class="section--tight" style="padding-bottom:clamp(80px,10vw,140px)">
  <div class="container">
    <div class="cta" data-reveal="scale">
      <p class="eyebrow">Have an app idea?</p>
      <h2 class="h-lg">We can build yours too</h2>
      <p>The team behind these ${APPS.length} apps also builds Android apps for businesses and founders, from a simple tool to a full product with accounts and payments.</p>
      <div class="cta__actions"><a href="/app-development" class="btn btn--primary btn--lg" data-magnetic><span>App development</span><i class="btn__arrow" aria-hidden="true">→</i></a><a href="/get-a-quote" class="btn btn--ghost btn--lg" data-magnetic><span>Get a quote</span></a></div>
    </div>
  </div>
</section>`;
  return { meta: { route: '/apps', slug: 'apps', crumb: 'Apps', priority: 0.7, title: `Free Android Apps | ${APPS.length} Apps With No Sign-Up Needed`, description: `Browse ${APPS.length} free Android apps built by our team: calculators, trackers, reminders, video and PDF tools, and kids learning games. No account, most offline.`, schema }, body };
}

// ---------- /app-development ----------
const DEV_FAQS = [
  ['How much does it cost to build an app in the UK?', 'It depends on the number of screens, whether users need accounts, whether the app talks to a server or other systems, and how much custom design it needs. A focused single-purpose app costs far less than a marketplace with payments and a web dashboard. We give a fixed quote after a short call, so the price is agreed before work starts.'],
  ['How long does it take to build an Android app?', 'A focused utility app with a handful of screens can be designed, built and submitted to Google Play in a few weeks. Apps with accounts, a backend, payments or admin panels take longer. We agree a timeline with milestones in the proposal.'],
  ['Do you build iPhone apps as well as Android?', 'Our published apps are Android apps, and Android is where we have the most shipped work. For projects that need both platforms we can scope a cross-platform build, and we will tell you honestly in the proposal what that adds to the cost and time.'],
  ['Will you publish the app on Google Play for me?', 'Yes. We prepare the store listing, screenshots, privacy policy, data safety form and content rating, then handle submission and any review questions. The app is published under your own developer account so you own it.'],
  ['Who owns the app and the source code?', 'You do. Once the project is paid for, the source code, the store listing and the developer account are yours.'],
  ['Can you help people find the app on Google Play?', 'Yes. Every app we build gets app store optimisation: keyword research from Play Store and Google search suggestions, a keyword-led title and short description, a full description that answers real questions, and screenshots that explain the main features at a glance.'],
  ['Do you offer support after launch?', 'Yes. Android and Google Play policies change every year, so apps need updates to stay listed and working. We offer ongoing maintenance for bug fixes, Android version updates, policy changes and new features.'],
];

export function appDevPage() {
  const showcase = ['decibel-meter', 'roof-pitch-stair-calculator', 'lot-size-calculator', 'habit-tracker', 'invoice-maker', 'auto-subtitles', 'pet-vaccine-tracker', 'video-compressor', 'connect-the-dots-kids'].map((s) => APPS.find((a) => a.slug === s)).filter(Boolean);
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: 'Android app development', serviceType: 'Mobile app development',
      description: 'Android app design, development, Google Play publishing, app store optimisation and maintenance for UK businesses and founders.',
      provider: { '@id': 'https://thefastdesigns.co.uk/#organization' }, areaServed: { '@type': 'Country', name: 'United Kingdom' },
    },
    faqSchema(DEV_FAQS),
  ];
  const services = [
    ['Android app development', 'Native-feeling Android apps for phones and tablets, built to Google’s current guidelines and tested on real devices across screen sizes and Android versions.'],
    ['App design (UI and UX)', 'Screens designed around the one job your users came to do: big touch targets, clear results, light and dark themes, and flows that need as few taps as possible.'],
    ['Offline-first and on-device features', 'Apps that keep working without signal. Camera scanning, on-device text recognition, speech recognition, local databases, CSV and PDF export, and reminders that survive a restart.'],
    ['Google Play publishing', 'Store listing, screenshots, privacy policy, data safety form, content rating and the submission itself, published under your own developer account.'],
    ['App store optimisation (ASO)', 'Keyword research from Play Store autocomplete and Google suggestions, then a title, short description and full description written to rank and to convert.'],
    ['Maintenance and updates', 'Bug fixes, new Android versions, target API updates and Google Play policy changes, so your app stays listed and keeps working.'],
  ];
  const process = [
    ['Discovery and keywords', 'We agree what the app must do, who it is for and how people search for it on Google Play, so the feature list and the store listing are planned together.'],
    ['Design', 'Wireframes and then full screens for the main flows. You see and click through the design before development starts.'],
    ['Build and test', 'Development in short milestones with test builds you can install on your own phone. We test on several devices and Android versions.'],
    ['Launch on Google Play', 'Listing, screenshots, policy forms and submission. We stay with it through review until the app is live.'],
    ['Improve', 'Crash reports, reviews and search data guide the first updates. Most apps improve fastest in the weeks after launch.'],
  ];
  const body = `
<section class="phero">
  <div class="phero__bg"><div class="grid-bg"></div></div>
  <div class="container">
    <ol class="crumbs" data-reveal><li><a href="/">Home</a></li><li><a href="/services">Services</a></li><li aria-current="page">App Development</li></ol>
    <div class="phero__grid">
      <div>
        <p class="eyebrow" data-reveal>Android app development · UK</p>
        <h1 class="h-xl" data-split>App development <em>from a team that ships</em></h1>
      </div>
      <div class="phero__aside" data-reveal style="--d:.3s"><p style="margin:0 0 22px">We design, build and publish Android apps for UK businesses and founders. Our own team has ${APPS.length} apps live on Google Play, so you get people who know the whole journey from idea to store listing to updates.</p><a href="/get-a-quote" class="btn btn--primary" data-magnetic><span>Get a Free Quote</span><i class="btn__arrow" aria-hidden="true">→</i></a></div>
    </div>
    <div class="lp-stats" data-stagger=".08"><div><b>${APPS.length}</b><span>of our own apps live on Google Play</span></div><div><b>100%</b><span>code and listing owned by you</span></div><div><b>Fixed</b><span>quote before work starts</span></div></div>
  </div>
</section>

<section class="section--tight" style="padding-bottom:0">
  <div class="container"><div class="lp-answer" data-reveal><p class="eyebrow">Quick answer</p><p>The Fast Designs offers Android app development for UK businesses: app design, development, testing, Google Play publishing, app store optimisation and ongoing updates. Our team has built and published ${APPS.length} of its own Android apps, including calculators, trackers, reminders, video tools and kids games. Every project gets a fixed quote, and you own the code and the store listing.</p></div></div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><h2 class="h-md">Android app developers with real apps on Google Play</h2></div>
    <div data-reveal>
      <p class="cs-text">Plenty of agencies show mock-ups. We would rather show apps you can install today. Our <a href="/apps">app portfolio</a> covers ${APPS.length} live Android apps, from a <a href="/apps/decibel-meter">decibel meter</a> that reads the microphone with proper frequency weighting to a <a href="/apps/invoice-maker">PDF invoice maker</a>, a <a href="/apps/auto-subtitles">caption generator</a> that transcribes video on the phone and learning games for young children.</p>
      <p class="cs-text">Building them taught us what makes an app succeed after launch: it has to load fast, do one job clearly, respect people's privacy and be easy to find on Google Play. We bring all of that to client projects.</p>
      <p class="cs-text">We work with businesses that want an app for their customers or staff, and with founders turning an idea into a first version they can test with real users.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Services</p><h2 class="h-lg">What our app development service includes</h2></div></div>
    <div class="svc-grid" data-stagger=".06">${services.map(([h, p]) => `<div class="svc app-feat"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Our apps</p><h2 class="h-lg">Apps we have built and published</h2><p data-reveal>A selection of our own Android apps. Each one is free on Google Play.</p></div><a href="/apps" class="btn btn--ghost" data-magnetic data-reveal><span>See all ${APPS.length} apps</span><i class="btn__arrow" aria-hidden="true">→</i></a></div>
    <div class="app-grid">${showcase.map((a) => appCard(a)).join('')}</div>
  </div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><h2 class="h-md">What kind of app do you need?</h2></div>
    <div data-reveal>
      <p class="cs-text">Most of the apps we are asked about fall into a few types. Knowing which one you need makes the brief, the timeline and the cost much clearer.</p>
      <ul class="lp-list">
        <li><strong>Calculators and tools</strong> for a trade or niche, like our <a href="/apps/roof-pitch-stair-calculator">roof pitch and stair calculator</a> or <a href="/apps/concrete-brick-calculator">concrete and brick calculator</a>. Useful as a lead magnet for a trade business.</li>
        <li><strong>Trackers and reminders</strong> that people open every day, like our <a href="/apps/habit-tracker">habit tracker</a> or <a href="/apps/pill-reminder">pill reminder</a>.</li>
        <li><strong>Business apps</strong> for quotes, invoices, timesheets or bookings, like our <a href="/apps/work-hours-tracker">work hours tracker</a>.</li>
        <li><strong>Camera, audio and video apps</strong> that use on-device AI, like our <a href="/apps/car-warning-lights">car warning light scanner</a> or <a href="/apps/voice-to-text">offline voice to text</a>.</li>
        <li><strong>Learning apps and kids games</strong>, like <a href="/apps/learn-typescript">Learn TypeScript</a> or <a href="/apps/draw-the-missing-part">Draw the Missing Part</a>.</li>
      </ul>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>How we work</p><h2 class="h-lg">From app idea to Google Play</h2></div></div>
    <div class="lp-process" data-stagger=".08">${process.map(([h, p], i) => `<div><span class="lp-process__n">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><h2 class="h-md">What affects the cost of app development</h2></div>
    <div data-reveal>
      <p class="cs-text">App development costs in the UK vary a lot because apps vary a lot. These are the things that move the price most:</p>
      <ul class="lp-list">
        <li><strong>Number of screens and features.</strong> A focused tool with five screens is a very different job from an app with fifty.</li>
        <li><strong>Accounts and a backend.</strong> If users log in, sync data between devices or share content, the app needs a server, a database and security work.</li>
        <li><strong>Integrations.</strong> Payments, maps, booking systems, CRMs and other APIs each add build and testing time.</li>
        <li><strong>Platforms.</strong> Android only, or Android and iPhone.</li>
        <li><strong>Design depth.</strong> Standard components are quicker; a fully custom look takes longer.</li>
      </ul>
      <p class="cs-text">We keep first versions small on purpose. Launching the core feature quickly, then improving it from real usage, costs less and gives a better app than trying to build everything at once. Tell us your idea and we will send a fixed quote.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container faq-wrap">
    <div><p class="eyebrow" data-reveal>FAQ</p><h2 class="h-lg">App development FAQs</h2></div>
    ${faqHtml(DEV_FAQS)}
  </div>
</section>

<section class="section--tight">
  <div class="container">
    <p class="eyebrow" data-reveal>Need a website too?</p>
    <h2 class="h-md" style="margin-bottom:20px">Apps work best with a fast website behind them</h2>
    <p class="cs-text">Most apps need a landing page, a privacy policy and somewhere to send people from search. We also offer <a href="/web-development">web development</a> and <a href="/services">web design services</a>, so your app and your site can be planned together.</p>
  </div>
</section>

<section class="section--tight" style="padding-bottom:clamp(80px,10vw,140px)">
  <div class="container">
    <div class="cta" data-reveal="scale">
      <p class="eyebrow">Free proposal in 48 hours</p>
      <h2 class="h-lg">Tell us about your app idea</h2>
      <p>Send a few lines about what the app should do and who it is for. We will reply with questions, a plan and a fixed quote.</p>
      <div class="cta__actions"><a href="/get-a-quote" class="btn btn--primary btn--lg" data-magnetic><span>Get a Free Quote</span><i class="btn__arrow" aria-hidden="true">→</i></a><a href="/apps" class="btn btn--ghost btn--lg" data-magnetic><span>See our apps</span></a></div>
    </div>
  </div>
</section>`;
  return { meta: { route: '/app-development', slug: 'landing', crumb: 'App Development', parent: ['Services', '/services'], priority: 0.85, title: 'App Development UK | Android App Developers', description: `Android app development for UK businesses and founders: design, build, Google Play publishing and ASO, by a team with ${APPS.length} apps live on Google Play.`, schema }, body };
}
