// Case-study page + portfolio card templates (used by build.mjs)
import { readFileSync } from 'node:fs';
import { CATS } from './portfolio.mjs';

// Read pixel height of a lossy/extended WebP so <img> gets correct dimensions (avoids layout shift)
function webpHeight(file, fallback) {
  try {
    const b = readFileSync(new URL(`../public/assets/img/work/${file}`, import.meta.url));
    const chunk = b.toString('ascii', 12, 16);
    if (chunk === 'VP8 ') return b.readUInt16LE(28) & 0x3fff;
    if (chunk === 'VP8X') return 1 + b.readUIntLE(27, 3);
  } catch {}
  return fallback;
}

const shot = (slug, sizes = '(max-width: 860px) 100vw, 50vw') => `src="/assets/img/work/${slug}-1440.webp" srcset="/assets/img/work/${slug}-720.webp 720w, /assets/img/work/${slug}-1440.webp 1440w" sizes="${sizes}"`;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Descriptive, keyword-aware alt text for portfolio screenshots
export function altFor(p) {
  if (p.cat === 'ecommerce') return `${p.name} ${p.type.toLowerCase()} — ecommerce web design concept by The Fast Designs`;
  if (p.cat === 'saas') return `${p.name} ${p.type.toLowerCase()} — custom web development concept by The Fast Designs`;
  return `${p.name} ${p.type.toLowerCase()} — web design concept by The Fast Designs, UK web design agency`;
}

export function workCard(p, i, { h = 'h2' } = {}) {
  const href = p.caseStudy ? `/work/${p.slug}` : `/assets/img/work/${p.slug}-1440.webp`;
  const attrs = p.caseStudy ? `data-cursor="View concept"` : `data-lightbox data-title="${esc(p.name)}" data-meta="Design concept · ${esc(p.type)} · ${esc(p.town)}" data-cursor="Preview"`;
  return `<a href="${href}" class="work" data-cat="${p.cat}" data-reveal ${attrs}>
  <div class="work__media"><img ${shot(p.slug)} alt="${esc(altFor(p))}" width="1440" height="900" loading="${i < 2 ? 'eager' : 'lazy'}"${i === 0 ? ' fetchpriority="high"' : ''}></div>
  <div class="work__info"><div><${h}>${esc(p.name)}</${h}><p>${esc(p.type)} · ${esc(p.town)}</p></div><span class="work__year">${p.caseStudy ? '<b class="work__badge">Concept study</b>' : 'Concept'}</span></div>
</a>`;
}

export function portfolioFilters(list) {
  const count = (c) => String(list.filter((p) => c === 'all' || p.cat === c).length).padStart(2, '0');
  return `<button class="filter is-active" data-filter="all" aria-pressed="true">All work<sup>${count('all')}</sup></button>` +
    Object.entries(CATS).map(([k, v]) => `<button class="filter" data-filter="${k}" aria-pressed="false">${v}<sup>${count(k)}</sup></button>`).join('');
}

export function caseCard(p) {
  const c = p.caseStudy;
  return `<a href="/work/${p.slug}" class="ccase" data-reveal data-cursor="Read">
  <div class="ccase__media"><img ${shot(p.slug, '(max-width: 900px) 100vw, 55vw')} alt="${esc(p.name)} website" width="1440" height="900" loading="lazy"></div>
  <div class="ccase__body"><p class="ccase__tag">${esc(p.industry)} · ${esc(c.services.slice(0, 2).join(', '))}</p><h2>${esc(p.name)}</h2><p>${esc(c.title)}</p>
  <div class="ccase__kpis">${c.kpis.slice(0, 2).map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div><span class="link-arrow"><span>Read concept study</span></span></div>
</a>`;
}

const CS_SEO = {
  'harbour-lights': ['Restaurant Web Design Concept: Harbour Lights | The Fast Designs', 'Restaurant web design concept for a harbourside seafood restaurant: a mouth-watering menu, one-tap table booking and local SEO for “restaurant near me”.'],
  'brightsmile-dental': ['Dental Website Design Concept: Brightsmile | The Fast Designs', 'Dental website design concept for a family practice: calm, reassuring design, clear NHS and private fees, and 24/7 online appointment booking.'],
  'summit-roofing': ['Roofing Website Design Concept: Summit Roofing | The Fast Designs', 'Roofing company website concept built to turn local searches into free survey bookings, with click-to-call, trust signals and local area pages.'],
  'oakwood-estates': ['Estate Agent Website Design Concept: Oakwood | The Fast Designs', 'Estate agent website design concept: property search in the hero, beautiful listings, area guides and a simple path for sellers to book a valuation.'],
};
// Lighthouse (mobile) scores measured on each concept build
const LIGHTHOUSE = {
  'harbour-lights': [['Performance', 87], ['Accessibility', 93], ['Best practices', 96], ['SEO', 100]],
  'brightsmile-dental': [['Performance', 93], ['Accessibility', 92], ['Best practices', 96], ['SEO', 100]],
  'summit-roofing': [['Performance', 99], ['Accessibility', 92], ['Best practices', 96], ['SEO', 100]],
  'oakwood-estates': [['Performance', 88], ['Accessibility', 98], ['Best practices', 96], ['SEO', 100]],
};


// Sector advice appended to each concept study (unique per page, links to the matching service).
const CS_EXTRA = {
  'brightsmile-dental': ['Planning a dental practice website?', [
    'Patients choose a dentist on trust, so the most important pages on a dental website are the ones that answer their worries: what a treatment involves, what it costs, whether you take NHS or private patients and who they will see. This concept puts those answers within one tap of the homepage and keeps the booking button visible on every screen.',
    'For a real practice we would also add GDC numbers for each clinician, a clear fee guide, emergency appointment information and genuine reviews from Google. Each treatment gets its own page, so the practice can rank for searches like “dental implants near me” as well as its own name.',
    'Read more about our <a href="/dental-website-design">dental website design</a> service and how <a href="/seo-for-small-business">dental SEO</a> helps practices attract new patients.',
  ]],
  'harbour-lights': ['Planning a restaurant website?', [
    'Diners make quick decisions on their phones, so this concept leads with food photography, a text-based menu and a “Book a table” button that never leaves the screen. Opening hours, location and parking sit in the footer of every page, because those are the details people check most often.',
    'For a real restaurant we would connect the booking system you already use, add pages for private dining, events and seasonal menus, and set up Restaurant schema so Google can show your menu, price range and opening hours in search.',
    'See our <a href="/restaurant-website-design">restaurant website design</a> service, or try a free preview with the <a href="/affordable-website-design-generator#cat=restaurant">restaurant website generator</a>.',
  ]],
  'oakwood-estates': ['Planning an estate agent website?', [
    'Estate agent websites have two audiences: buyers and tenants browsing listings, and homeowners deciding who should sell their home. This concept serves both, with fast property search for buyers and a prominent valuation journey for sellers, backed by local area guides.',
    'For a real agency we would connect your property feed, build area pages for the neighbourhoods you cover and optimise for searches like “estate agents in [town]” and “free house valuation”. Area guides double as useful content that earns local links.',
    'Explore our <a href="/bespoke-website-design">bespoke website design</a> service and <a href="/seo-for-small-business">estate agent SEO</a>.',
  ]],
  'summit-roofing': ['Planning a roofing website?', [
    'Most roofing enquiries come from people with an urgent problem, searching on a phone. This concept puts a click-to-call button and quote form at the top of every page, shows before-and-after photos of real jobs and lists each service — repairs, new roofs, flat roofs, guttering — on its own page.',
    'For a real roofing company we would add accreditations, insurance-backed guarantees, service-area pages and genuine reviews, plus LocalBusiness schema and Google Business Profile advice so the business can compete in the local map pack.',
    'See our <a href="/trades-website-design">website design for trades</a>, with packages from £100, and our <a href="/local-seo-services">local SEO services</a>.',
  ]],
};

export function caseStudyPage(p, next) {
  const c = p.caseStudy;
  const fam = (f) => encodeURIComponent(f);
  const fontLink = `<link href="https://fonts.googleapis.com/css2?family=${fam(c.type[0])}:wght@400;500;600;700&family=${fam(c.type[1])}:wght@400;500&display=swap" rel="stylesheet" media="print" onload="this.media='all'">`;
  const meta = {
    route: `/work/${p.slug}`, slug: 'case', crumb: p.name, parent: ['Case Studies', '/case-studies'], priority: 0.7,
    title: CS_SEO[p.slug]?.[0] || `${p.name} Design Concept — ${p.type} | The Fast Designs`,
    description: CS_SEO[p.slug]?.[1] || `${c.summary.split('. ')[0]}.`.slice(0, 158),
    extraHead: fontLink,
    schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: c.title, about: p.name, image: `/assets/img/work/${p.slug}-1440.webp`, author: { '@type': 'Organization', name: 'The Fast Designs' } }],
  };
  const body = `
<section class="phero cs-hero">
  <div class="phero__bg"><div class="grid-bg"></div></div>
  <div class="container">
    <ol class="crumbs" data-reveal><li><a href="/">Home</a></li><li><a href="/case-studies">Case Studies</a></li><li aria-current="page">${esc(p.name)}</li></ol>
    <p class="eyebrow" data-reveal>Concept case study · ${esc(p.industry)}</p>
    <h1 class="h-lg cs-title" data-split>${esc(c.title)}</h1>
    <div class="cs-intro">
      <p class="lead" data-reveal style="--d:.3s">${esc(c.summary)}</p>
      <dl class="cs-meta" data-stagger=".05">
        <div><dt>Client</dt><dd>${esc(c.client)}</dd></div>
        <div><dt>Industry</dt><dd>${esc(p.industry)}</dd></div>
        <div><dt>Timeline</dt><dd>${esc(c.timeline)}</dd></div>
        <div><dt>Year</dt><dd>${p.year}</dd></div>
        <div class="cs-meta__wide"><dt>Services</dt><dd>${c.services.map(esc).join(' · ')}</dd></div>
        <div class="cs-meta__wide"><dt>Platform</dt><dd>${esc(c.platform)}</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="cs-shot container" data-reveal="scale">
  <div class="screen"><img ${shot(p.slug, '(max-width: 1300px) 100vw, 1240px')} alt="${esc(altFor(p))} — homepage" width="1440" height="900" fetchpriority="high"></div>
</section>

<section class="section--tight">
  <div class="container">
    <div class="cs-kpis" data-stagger=".08">${c.kpis.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>01 — The challenge</p><h2 class="h-md" data-split>The brief</h2></div>
    <div data-reveal>
      <p class="cs-text">${esc(c.challenge)}</p>
      <h3 class="cs-h3">Project goals</h3>
      <ol class="cs-goals">${c.goals.map((g, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${esc(g)}</li>`).join('')}</ol>
    </div>
  </div>
</section>

<section class="section--tight">
  <div class="container">
    <p class="eyebrow" data-reveal>02 — Principles</p>
    <h2 class="h-md" data-split style="margin-bottom:40px">What the design had to get right</h2>
    <div class="cs-insights" data-stagger=".1">${c.insights.map(([n, t]) => `<div><b>${esc(n)}</b><p>${esc(t)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>03 — Approach</p><h2 class="h-md" data-split>Strategy, then pixels</h2></div>
    <div data-reveal>${c.approach.map((t) => `<p class="cs-text">${esc(t)}</p>`).join('')}
      <ul class="cs-steps">${['Discover', 'Define', 'Design', 'Develop', 'Launch & grow'].map((s, i) => `<li><span>${i + 1}</span>${s}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section--tight">
  <div class="container">
    <p class="eyebrow" data-reveal>04 — Design system</p>
    <h2 class="h-md" data-split style="margin-bottom:40px">A visual language built to scale</h2>
    <div class="cs-ds">
      <div class="cs-palette" data-stagger=".08">${c.palette.map(([n, hex]) => `<div style="--sw:${hex}"><i></i><b>${esc(n)}</b><span>${hex}</span></div>`).join('')}</div>
      <div class="cs-type" data-reveal>
        <div class="cs-type__spec" style="font-family:'${c.type[0]}',serif">Aa</div>
        <div><small>Headings</small><b style="font-family:'${c.type[0]}',serif">${esc(c.type[0])}</b><small>Body</small><b style="font-family:'${c.type[1]}',sans-serif;font-weight:500">${esc(c.type[1])}</b>
        <p style="font-family:'${c.type[1]}',sans-serif">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="eyebrow" data-reveal>05 — Key screens</p>
    <h2 class="h-md" data-split style="margin-bottom:16px">The finished website</h2>
    <p class="muted" data-reveal style="margin-bottom:40px">Hover over (or scroll) the page to see the full homepage.</p>
    <div class="cs-screens">
      <div class="scroller" data-scroller data-reveal data-cursor="Scroll"><img src="/assets/img/work/${p.slug}-full.webp" alt="Full-length ${esc(p.name)} homepage — ${p.cat === 'ecommerce' ? 'ecommerce web design' : 'web design and development'} case study" width="1440" height="${webpHeight(`${p.slug}-full.webp`, 3000)}" loading="lazy"></div>
      <div class="cs-phones" data-stagger=".12">${[1, 2, 3].map((i) => `<div class="phone"><img src="/assets/img/work/${p.slug}-m${i}.webp" alt="${esc(p.name)} mobile-first web design, screen ${i}" width="480" height="1039" loading="lazy"></div>`).join('')}</div>
    </div>
  </div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>06 — Development</p><h2 class="h-md" data-split>How it’s built</h2>
      <ul class="stack" data-stagger=".03" style="margin-top:30px">${c.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="cs-perf" data-reveal>
      <div class="cs-perf__head cs-perf__head--single"><span>Lighthouse (mobile) · concept build</span><span>Score</span></div>
      ${(LIGHTHOUSE[p.slug] || []).map(([n, v]) => `<div class="cs-perf__row cs-perf__row--single"><span>${n}</span><span class="good">${v}</span><div class="cs-perf__bar"><i style="width:0"></i><i style="width:${v}%"></i></div></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="eyebrow" data-reveal>07 — At a glance</p>
    <h2 class="h-md" data-split style="margin-bottom:40px">Concept specs</h2>
    <div class="cs-kpis" data-stagger=".08">${c.kpis.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
    <p class="cs-note" data-reveal>${esc(c.client.replace(' (concept)', ''))} is a fictional business. This is a design concept created by The Fast Designs to show how we would approach a ${esc(p.industry.toLowerCase())} website — it is not a live client project.</p>
  </div>
</section>

${CS_EXTRA[p.slug] ? `<section class="section--tight">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>For your business</p><h2 class="h-md" data-split>${esc(CS_EXTRA[p.slug][0])}</h2></div>
    <div data-reveal>${CS_EXTRA[p.slug][1].map((t) => `<p class="cs-text">${t}</p>`).join('')}</div>
  </div>
</section>` : ''}

<section class="section--tight">
  <div class="container">
    <a href="/work/${next.slug}" class="cs-next" data-reveal data-cursor="Next">
      <div><p class="eyebrow">Next concept</p><h2 class="h-lg">${esc(next.name)}</h2><p class="muted">${esc(next.caseStudy.title)}</p></div>
      <div class="cs-next__img"><img ${shot(next.slug)} alt="${esc(altFor(next))}" width="1440" height="900" loading="lazy"></div>
    </a>
  </div>
</section>

<section class="section--tight" style="padding-bottom:clamp(80px,10vw,140px)">
  <div class="container">
    <div class="cta" data-reveal="scale">
      <p class="eyebrow">Want results like these?</p>
      <h2 class="h-lg">Let’s build your <span class="grad-text">next chapter.</span></h2>
      <p>Tell us about your project and get a fixed-price proposal within 48 hours.</p>
      <div class="cta__actions"><a href="/get-a-quote" class="btn btn--primary btn--lg" data-magnetic><span>Get a Free Quote</span><i class="btn__arrow" aria-hidden="true">→</i></a><a href="/portfolio" class="btn btn--ghost btn--lg" data-magnetic><span>View Portfolio</span></a></div>
    </div>
  </div>
</section>`;
  return { meta, body };
}
