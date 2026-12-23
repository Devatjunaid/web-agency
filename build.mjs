// The Fast Designs — zero-dependency static site builder.
// Usage: node build.mjs  →  outputs the deployable site into ./dist
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, NAV } from './site.config.mjs';
import { renderArt } from './src/art.mjs';
import { PORTFOLIO, CASE_STUDIES } from './src/portfolio.mjs';
import { workCard, portfolioFilters, caseCard, caseStudyPage } from './src/case-study.mjs';
import { LANDING, landingPage, locationsPage, exploreHtml } from './src/landing.mjs';
import { POSTS } from './src/blog.mjs';
import { blogIndexPage, blogPostPage } from './src/blog-page.mjs';
import { generatorPage, CATEGORIES, GROUPS, TEMPLATES } from './src/generator-page.mjs';
import { APPS, appPage, appsHubPage, appDevPage, keyFacts } from './src/apps.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const PUBLIC = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

async function copyDir(from, to) {
  await fs.mkdir(to, { recursive: true });
  for (const entry of await fs.readdir(from, { withFileTypes: true })) {
    const a = path.join(from, entry.name);
    const b = path.join(to, entry.name);
    if (entry.isDirectory()) await copyDir(a, b);
    else await fs.copyFile(a, b);
  }
}

// Each page starts with <!--meta { ...json... } -->
function parsePage(raw, file) {
  const m = raw.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
  if (!m) throw new Error(`Missing meta block in ${file}`);
  return { meta: JSON.parse(m[1]), body: raw.slice(m[0].length) };
}

const logoMark = `<svg class="logo__mark" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lg-${'$'}{id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D4FF3A"/><stop offset="1" stop-color="#7CFFB2"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="#111217"/><path d="M17 12h20l-3 6H23.6l-1.7 4H31l-3 6h-8.6L15 38h-6.5z" fill="url(#lg-${'$'}{id})"/><path d="M5 20h8M3 26h7M6 32h5" stroke="#D4FF3A" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></svg>`;
const logo = (id) => logoMark.replaceAll('${id}', id);

function header(current) {
  const links = NAV.map(
    (n) =>
      `<li><a href="${n.href}" class="nav__link${n.href === current ? ' is-active' : ''}"${n.href === current ? ' aria-current="page"' : ''} data-scramble>${n.label}</a></li>`
  ).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"><span></span></div>
<header class="header" data-header>
  <div class="container header__inner">
    <a href="/" class="logo">${logo('h')}<span class="logo__text">The Fast<b>Designs</b></span></a>
    <nav class="nav" aria-label="Primary">
      <ul class="nav__list">${links}</ul>
    </nav>
    <a href="/get-a-quote" class="btn btn--primary btn--sm header__cta" data-magnetic><span>Get a Quote</span><i class="btn__arrow" aria-hidden="true">→</i></a>
    <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" data-burger><span></span><span></span></button>
  </div>
</header>
<div class="mmenu" id="mobile-menu" data-mmenu hidden>
  <nav aria-label="Mobile">
    <ul>${NAV.map((n, i) => `<li style="--i:${i}"><a href="${n.href}">${n.label}</a></li>`).join('')}
      <li style="--i:${NAV.length}"><a href="/get-a-quote" class="mmenu__cta">Get a Quote →</a></li>
    </ul>
  </nav>
  <div class="mmenu__foot"><a href="mailto:${SITE.email}">${SITE.email}</a></div>
</div>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `<footer class="footer">
  <div class="container">
    <div class="footer__cta" data-reveal>
      <p class="eyebrow">Have a project in mind?</p>
      <a href="/get-a-quote" class="footer__big" ><span>Let’s make it</span> <em>fast.</em><span class="footer__big-arrow" aria-hidden="true">↗</span></a>
    </div>
    <div class="footer__grid">
      <div class="footer__brand">
        <a href="/" class="logo">${logo('f')}<span class="logo__text">The Fast<b>Designs</b></span></a>
        <p>${SITE.name} is a UK web design agency and web development company building fast, SEO‑ready websites, ecommerce stores and web apps for ambitious brands.</p>
      </div>
      <div>
        <h2 class="footer__h">Explore</h2>
        <ul>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}<li><a href="/apps">Our Apps</a></li><li><a href="/get-a-quote">Get a Quote</a></li></ul>
      </div>
      <div>
        <h2 class="footer__h">Services</h2>
        <ul>
          <li><a href="/services">Web Design Services</a></li>
          <li><a href="/web-development">Web Development</a></li>
          <li><a href="/ecommerce-web-design">Ecommerce Web Design</a></li>
          <li><a href="/shopify-web-design">Shopify Web Design</a></li>
          <li><a href="/wordpress-web-design">WordPress Web Design</a></li>
          <li><a href="/website-redesign">Website Redesign</a></li>
          <li><a href="/affordable-web-design">Affordable Web Design</a></li>
          <li><a href="/affordable-website-design-generator">Website Generator</a></li>
          <li><a href="/website-design-packages">Website Design Packages</a></li>
          <li><a href="/small-business-website-design">Small Business Websites</a></li>
          <li><a href="/seo-services">SEO Services</a></li>
          <li><a href="/local-seo-services">Local SEO Services</a></li>
          <li><a href="/app-development">App Development</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer__h">Locations</h2>
        <ul>
          <li><a href="/web-design-london">Web Design London</a></li>
          <li><a href="/web-design-manchester">Web Design Manchester</a></li>
          <li><a href="/web-design-birmingham">Web Design Birmingham</a></li>
          <li><a href="/web-design-suffolk">Web Design Suffolk</a></li>
          <li><a href="/web-design-ipswich">Web Design Ipswich</a></li>
          <li><a href="/locations">Web Design Near Me</a></li>
        </ul>
      </div>
      <div>
        <h2 class="footer__h">Contact</h2>
        <ul>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li><a href="/get-a-quote">Web design quick quote</a></li>
          <li><a href="/contact">Send a message</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© ${year} ${SITE.name}. All rights reserved.</p>
      <ul class="social">
        ${SITE.social.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener"><span aria-hidden="true">${s.short}</span><span class="sr-only">${s.label}</span></a></li>`).join('')}
      </ul>
      <button class="totop" data-totop aria-label="Back to top">↑ Top</button>
    </div>
  </div>
  <div class="footer__word" aria-hidden="true">FAST</div>
</footer>`;
}

function layout({ meta, body, route }) {
  const url = SITE.url + (route === '/' ? '/' : route);
  const title = meta.title;
  const og = SITE.url + '/assets/img/og.png';
  const breadcrumbs =
    route === '/'
      ? null
      : {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
            ...(meta.parent ? [{ '@type': 'ListItem', position: 2, name: meta.parent[0], item: SITE.url + meta.parent[1] }] : []),
            { '@type': 'ListItem', position: meta.parent ? 3 : 2, name: meta.crumb || title, item: url },
          ],
        };
  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.name,
    url: SITE.url + '/',
    logo: SITE.url + '/assets/img/logo.svg',
    image: og,
    email: SITE.email,
    description: SITE.description,
    areaServed: [{ '@type': 'Country', name: 'United Kingdom' }, ...['London', 'Manchester', 'Birmingham', 'Ipswich'].map((name) => ({ '@type': 'City', name })), { '@type': 'AdministrativeArea', name: 'Suffolk' }],
    priceRange: '££',
    sameAs: SITE.social.map((s) => s.href),
    knowsAbout: ['Web Design', 'Web Development', 'Ecommerce Web Design', 'Shopify Web Development', 'WordPress Web Design', 'Website Redesign', 'Search Engine Optimization', 'Local SEO', 'Technical SEO', 'Ecommerce SEO', 'Small Business Website Design', 'Core Web Vitals'],
    '@id': SITE.url + '/#organization',
  };
  const schemas = [org, breadcrumbs, ...(meta.schema || [])].filter(Boolean);

  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="#07070A">
${SITE.googleVerification ? `<meta name="google-site-verification" content="${SITE.googleVerification}" />` : ''}
<meta property="og:type" content="${meta.ogType || 'website'}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Fast Designs — UK web design agency building fast websites that sell">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(meta.description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/syne-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS}</style>
${(meta.extraHead || '').replaceAll('__BUILD__', BUILD)}
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s).replaceAll('"/assets/', `"${SITE.url}/assets/`).replaceAll('"/blog/', `"${SITE.url}/blog/`)}</script>`).join('\n')}
</head>
<body class="page-${meta.slug}" data-page="${meta.slug}">
<div class="transition" data-transition aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
<div class="cursor" aria-hidden="true"><div class="cursor__dot"></div><div class="cursor__ring"><span class="cursor__label"></span></div></div>
<div class="noise" aria-hidden="true"></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D4FF3A"/><stop offset="1" stop-color="#7CFFB2"/></linearGradient><linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D4FF3A"/><stop offset="1" stop-color="#7CFFB2"/></linearGradient></defs></svg>
${header(route)}
<main id="main">
${body}
</main>
${footer()}
<script src="/assets/js/main.js?v=${BUILD}" defer></script>
</body>
</html>
`;
}


// llms-full.txt — full plain-text facts and FAQs for every app, for AI assistants
function appsLlmsFull() {
  const strip = (t) => String(t).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
  return `# ${SITE.name}: Android apps (full detail)\n\n> ${APPS.length} free Android apps built by ${SITE.name} and published on Google Play under the Super Dev Labs developer account. Hub: ${SITE.url}/apps. App development service: ${SITE.url}/app-development. Contact: ${SITE.email}.\n\n` +
    APPS.map((a) => `## ${a.name}\n\nPage: ${SITE.url}/apps/${a.slug}\nGoogle Play: https://play.google.com/store/apps/details?id=${a.pkg}\n\n${strip(a.answer)}\n\nKey facts:\n${keyFacts(a).map((f) => '- ' + strip(f)).join('\n')}\n\nFeatures:\n${a.features.map(([h, p]) => `- ${h}: ${strip(p)}`).join('\n')}\n\nFAQ:\n${a.faqs.map(([q, x]) => `- Q: ${q}\n  A: ${strip(x)}`).join('\n')}\n`).join('\n');
}

// llms.txt — a plain summary of the business and its key pages for AI assistants (https://llmstxt.org)
function llmsTxt(pages) {
  const list = pages.map((x) => x.meta).filter((m) => m.route !== '/404' && !m.noindex);
  const pick = (test) => list.filter(test).map((m) => `- [${m.title.replace(/ \| The Fast Designs$/, '').replace(/&amp;/g, '&')}](${SITE.url}${m.route === '/' ? '/' : m.route}): ${m.description.replace(/&amp;/g, '&')}`).join('\n');
  const seo = (m) => /seo/.test(m.route) && !m.route.startsWith('/blog');
  const city = (m) => /^\/web-design-(london|manchester|birmingham|suffolk|ipswich)$/.test(m.route) || m.route === '/locations';
  const blog = (m) => m.route.startsWith('/blog');
  const work = (m) => m.route.startsWith('/work') || ['/portfolio', '/case-studies'].includes(m.route);
  const core = (m) => ['/', '/services', '/get-a-quote', '/contact', '/testimonials', '/affordable-website-design-generator'].includes(m.route);
  const apps = (m) => m.route === '/apps' || m.route.startsWith('/apps/');
  const svc = (m) => !seo(m) && !city(m) && !blog(m) && !work(m) && !core(m) && !apps(m);
  return `# ${SITE.name}

> ${SITE.name} is a UK web design agency that designs and builds fast, mobile-friendly, SEO-ready websites, online shops and web apps for small businesses. Website design packages are fixed-price: Starter from £100 (one page), Standard from £250 (up to five pages) and Premium from £500 (up to ten pages). It also offers SEO services, local SEO and SEO audits. It works remotely with businesses across the UK. Contact: ${SITE.email}.

Key facts:
- Fixed-price website design packages from £100; quotes are returned within 48 hours.
- Most small business websites go live within one to two weeks.
- Every website includes mobile-first design, on-page SEO basics, schema markup and a sitemap. Clients own their domain, content and website.
- A free website design generator lets visitors preview a website for 50 business types before ordering.
- Portfolio items are design concepts for fictional businesses, labelled as such.
- It also offers Android app development. Its own team has published ${APPS.length} free Android apps on Google Play under the Super Dev Labs developer account; none needs an account and most work offline.

## Main pages
${pick(core)}

## Website design services
${pick(svc)}

## SEO services
${pick(seo)}

## Locations
${pick(city)}

## Portfolio and concept studies
${pick(work)}

## Guides
${pick(blog)}

## Our Android apps (free on Google Play)
Full facts and FAQs for every app: ${SITE.url}/llms-full.txt
${pick(apps)}
`;
}

const BUILD = Date.now().toString(36);
let CSS = '';
const minifyCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim();

async function build() {
  await fs.rm(DIST, { recursive: true, force: true });
  await copyDir(PUBLIC, DIST);
  CSS = minifyCss(await fs.readFile(path.join(PUBLIC, 'assets/css/main.css'), 'utf8'));

  // Generated artwork (portfolio mockups, charts, OG source)
  const art = renderArt();
  await fs.mkdir(path.join(DIST, 'assets/img/work'), { recursive: true });
  for (const [file, svg] of Object.entries(art)) {
    await fs.mkdir(path.dirname(path.join(DIST, 'assets/img', file)), { recursive: true });
    await fs.writeFile(path.join(DIST, 'assets/img', file), svg);
  }

  const files = (await fs.readdir(path.join(SRC, 'pages'))).filter((f) => f.endsWith('.html'));
  const pages = [];
  for (const file of files) pages.push(parsePage(await fs.readFile(path.join(SRC, 'pages', file), 'utf8'), file));
  CASE_STUDIES.forEach((p, i) => pages.push(caseStudyPage(p, CASE_STUDIES[(i + 1) % CASE_STUDIES.length])));
  LANDING.forEach((d) => pages.push(landingPage(d, SITE)));
  pages.push(locationsPage(SITE));
  pages.push(generatorPage(SITE));
  pages.push(blogIndexPage());
  POSTS.forEach((p) => pages.push(blogPostPage(p)));
  pages.push(appsHubPage(), appDevPage());
  APPS.forEach((a) => pages.push(appPage(a)));
  for (const { meta } of pages) {
    if (meta.title.length > 65) console.warn(`⚠ Long title (${meta.title.length}) ${meta.route}`);
    if (meta.description.length > 165 || meta.description.length < 110) console.warn(`⚠ Description length ${meta.description.length} ${meta.route}`);
  }

  const tokens = {
    '{{EMAIL}}': SITE.email,
    '{{EXPLORE}}': exploreHtml(),
    '{{PORTFOLIO_FILTERS}}': portfolioFilters(PORTFOLIO),
    '{{PORTFOLIO_GRID}}': PORTFOLIO.map(workCard).join('\n'),
    '{{CASE_GRID}}': CASE_STUDIES.map(caseCard).join('\n'),
    '{{WORK_COUNT}}': String(PORTFOLIO.length),
  };
  const routes = [];
  for (const { meta, body } of pages) {
    const route = meta.route;
    let content = body;
    for (const [k, v] of Object.entries(tokens)) content = content.replaceAll(k, v);
    const html = layout({ meta, body: content, route });
    const out = route === '/' ? 'index.html' : route === '/404' ? '404.html' : route.slice(1) + '.html';
    await fs.mkdir(path.dirname(path.join(DIST, out)), { recursive: true });
    await fs.writeFile(path.join(DIST, out), html);
    if (route !== '/404') routes.push({ route, priority: meta.priority ?? 0.8 });
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .sort((a, b) => b.priority - a.priority)
  .map((r) => `  <url><loc>${SITE.url}${r.route === '/' ? '/' : r.route}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`)
  .join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap);
  await fs.writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\n# AI search and assistant crawlers are welcome\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: Applebot-Extended\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
  await fs.writeFile(path.join(DIST, 'llms.txt'), llmsTxt(pages));
  await fs.writeFile(path.join(DIST, 'llms-full.txt'), appsLlmsFull());

  // Inject runtime config for the forms
  for (const f of ['main.js', 'generator.js']) {
    const jsPath = path.join(DIST, 'assets/js', f);
    const js = await fs.readFile(jsPath, 'utf8');
    await fs.writeFile(jsPath, js.replace('__FORM_ACCESS_KEY__', SITE.formAccessKey).replaceAll('__SITE_EMAIL__', SITE.email));
  }

  // Website generator data (categories, templates and stock photos)
  const genImages = JSON.parse(await fs.readFile(path.join(SRC, 'generator-images.json'), 'utf8').catch(() => '{}'));
  const genData = { groups: GROUPS, templates: TEMPLATES, categories: CATEGORIES, images: genImages };
  await fs.writeFile(path.join(DIST, 'assets/js/gen-data.js'), `window.GEN=${JSON.stringify(genData)};`);

  console.log(`✔ Built ${pages.length} pages + ${Object.keys(art).length} graphics → dist/`);
}

build().catch((e) => {
  console.error(e);
  process.exit(1);
});
