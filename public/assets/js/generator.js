/* The Fast Designs — affordable website design generator.
   Everything runs in the visitor's browser: no APIs, no server.
   Data (categories, templates, photos) comes from /assets/js/gen-data.js (window.GEN). */
(() => {
  'use strict';
  const G = window.GEN;
  if (!G) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ACCESS_KEY = '__FORM_ACCESS_KEY__';
  const STORE = 'tfd-generator-v1';
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const nl = (s) => esc(s).replace(/\n/g, '<br>');
  const CAT = Object.fromEntries(G.categories.map((c) => [c.id, c]));
  const isOwner = /[?&]owner=1\b/.test(location.search);

  /* ---------------- State ---------------- */
  const blank = () => ({
    cat: '', tpl: 'classic', name: '', town: '', phone: '', email: '', tagline: '', about: '', address: '', areas: '', hours: '',
    accent: '', font: 'auto', heroIdx: 0, logoText: '', services: [], showPrices: true, products: [], trust: [], reviews: [],
    socials: { facebook: '', instagram: '', tiktok: '', linkedin: '' }, ctaText: '', ctaLink: '', whatsapp: '', announce: '',
    sections: { about: true, services: true, products: true, gallery: true, reviews: true, faq: true, hours: true, map: true },
  });
  let S = blank();
  const uploads = { logo: '', hero: '' }; // data URLs, kept in memory only

  function load() {
    const m = location.hash.match(/cfg=([A-Za-z0-9_-]+)/);
    if (m) {
      try { S = { ...blank(), ...JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, '+').replace(/_/g, '/'))))) }; return 'link'; } catch {}
    }
    try { const raw = localStorage.getItem(STORE); if (raw) { S = { ...blank(), ...JSON.parse(raw) }; return 'saved'; } } catch {}
    return '';
  }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch {} };
  const shareLink = () => {
    const b = btoa(unescape(encodeURIComponent(JSON.stringify(S)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `${location.origin}${location.pathname}#cfg=${b}`;
  };

  /* ---------------- Helpers ---------------- */
  const fill = (t) => String(t || '').replaceAll('{name}', S.name || 'Your Business').replaceAll('{town}', S.town || 'your area');
  function contrast(hex) {
    const h = hex.replace('#', '');
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.45 ? '#111' : '#fff';
  }
  function shade(hex, amt) {
    const h = hex.replace('#', '');
    const c = [0, 2, 4].map((i) => Math.max(0, Math.min(255, parseInt(h.substr(i, 2), 16) + amt)));
    return '#' + c.map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  const FONTS = {
    modern: { h: "'Sora', system-ui, sans-serif", b: "'Inter', system-ui, sans-serif", q: 'family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600' },
    classic: { h: "'Playfair Display', Georgia, serif", b: "'Source Sans 3', system-ui, sans-serif", q: 'family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Source+Sans+3:wght@400;500;600' },
    friendly: { h: "'Poppins', system-ui, sans-serif", b: "'Nunito', system-ui, sans-serif", q: 'family=Poppins:wght@500;600;700;800&family=Nunito:wght@400;600;700' },
    strong: { h: "'Archivo Black', Impact, sans-serif", b: "'Archivo', system-ui, sans-serif", q: 'family=Archivo+Black&family=Archivo:wght@400;500;600' },
  };
  const TPL_FONT = { classic: 'modern', split: 'friendly', bold: 'strong', elegant: 'classic', local: 'modern' };
  const photos = () => (G.images[S.cat] || G.images._default || []);
  const ICON = {
    check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s-8-7.6-8-13a8 8 0 0 1 16 0c0 5.4-8 13-8 13z"/><circle cx="12" cy="9" r="3"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  };
  const SOCIAL = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', linkedin: 'LinkedIn' };

  /* ---------------- Template engine ---------------- */
  function model(mode) {
    const c = CAT[S.cat];
    const ph = photos();
    const heroImg = uploads.hero || ph[S.heroIdx % Math.max(ph.length, 1)] || '';
    const accent = S.accent || c.accent;
    const fontKey = S.font === 'auto' ? TPL_FONT[S.tpl] : S.font;
    const contactHref = S.ctaLink ? S.ctaLink : S.phone ? `tel:${S.phone.replace(/[^\d+]/g, '')}` : `mailto:${S.email}`;
    return {
      c, mode, accent, ink: contrast(accent), dark: shade(accent, -60), font: FONTS[fontKey],
      name: S.name || 'Your Business', town: S.town, tagline: S.tagline || fill(c.tagline), about: S.about || fill(c.about),
      cta: S.ctaText || c.cta, ctaHref: contactHref, heroImg,
      gallery: ph.filter((_, i) => i !== S.heroIdx % Math.max(ph.length, 1)).slice(0, 3),
      aboutImg: ph[(S.heroIdx + 1) % Math.max(ph.length, 1)] || heroImg,
      services: S.services.filter((s) => s.n), products: S.products.filter((p) => p.n), trust: S.trust.filter(Boolean),
      reviews: S.reviews.filter((r) => r.t), faqs: G.groups[c.group].faqs.map(([q, a]) => [fill(q), fill(a)]),
      logo: uploads.logo ? `<img src="${uploads.logo}" alt="${esc(S.name)} logo" class="lg-img">` : `<span class="lg-txt">${esc(S.logoText || S.name || 'Your Business')}</span>`,
    };
  }

  const on = (k) => S.sections[k] !== false;
  function socialLinks() {
    return Object.entries(S.socials).filter(([, v]) => v).map(([k, v]) => `<a href="${esc(/^https?:/.test(v) ? v : 'https://' + v)}" rel="noopener">${SOCIAL[k]}</a>`).join('');
  }
  function contactLines(m) {
    return [
      S.phone && `<a href="tel:${esc(S.phone.replace(/[^\d+]/g, ''))}">${ICON.phone}<span>${esc(S.phone)}</span></a>`,
      S.email && `<a href="mailto:${esc(S.email)}">${ICON.mail}<span>${esc(S.email)}</span></a>`,
      (S.address || S.town) && `<span>${ICON.pin}<span>${esc(S.address || S.town)}</span></span>`,
    ].filter(Boolean).join('');
  }
  function navLinks() {
    return [on('services') && '<a href="#services">Services</a>', on('about') && '<a href="#about">About</a>', on('products') && S.products.some((p) => p.n) && '<a href="#shop">Shop</a>', on('reviews') && S.reviews.some((r) => r.t) && '<a href="#reviews">Reviews</a>', '<a href="#contact">Contact</a>'].filter(Boolean).join('');
  }
  const priceTag = (p) => (S.showPrices && p ? `<span class="price">${esc(p)}</span>` : '');
  function servicesCards(m, cls = 'cards') {
    return `<div class="${cls}">${m.services.map((s, i) => `<article class="card"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.n)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : ''}${priceTag(s.p)}</article>`).join('')}</div>`;
  }
  function priceList(m) {
    return `<div class="plist">${m.services.map((s) => `<div class="prow"><div><h3>${esc(s.n)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : ''}</div>${S.showPrices && s.p ? `<span class="dots"></span><b>${esc(s.p)}</b>` : ''}</div>`).join('')}</div>`;
  }
  function productsHtml(m) {
    if (!on('products') || !m.products.length) return '';
    return `<section id="shop" class="sec"><div class="wrap"><p class="eyebrow">Shop</p><h2>Popular picks</h2><div class="prods">${m.products.map((p, i) => `<article class="prod"><div class="prod-img" style="background-image:url('${esc(m.gallery[i % Math.max(m.gallery.length, 1)] || m.heroImg)}')"></div><h3>${esc(p.n)}</h3>${p.p ? `<b>${esc(p.p)}</b>` : ''}<a class="btn btn-sm" href="${esc(m.ctaHref)}">Order</a></article>`).join('')}</div></div></section>`;
  }
  function galleryHtml(m) {
    if (!on('gallery') || !m.gallery.length) return '';
    return `<section class="sec sec-tight"><div class="wrap"><div class="gal">${m.gallery.map((g) => `<div class="gal-i" style="background-image:url('${esc(g)}')"></div>`).join('')}</div></div></section>`;
  }
  function reviewsHtml(m) {
    if (!on('reviews') || !m.reviews.length) return '';
    return `<section id="reviews" class="sec"><div class="wrap"><p class="eyebrow">Reviews</p><h2>What our customers say</h2><div class="revs">${m.reviews.map((r) => `<figure class="rev"><div class="stars">${ICON.star.repeat(5)}</div><blockquote>“${esc(r.t)}”</blockquote><figcaption>${esc(r.n || 'Customer')}</figcaption></figure>`).join('')}</div></div></section>`;
  }
  function faqHtml(m) {
    if (!on('faq')) return '';
    return `<section class="sec"><div class="wrap wrap-n"><p class="eyebrow">FAQ</p><h2>Frequently asked questions</h2><div class="faq">${m.faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>`;
  }
  function contactHtml(m) {
    const map = on('map') && (S.address || S.town) ? `<iframe class="map" title="Map" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(S.address || S.town)}&z=13&output=embed"></iframe>` : '';
    const hours = on('hours') && S.hours ? `<div class="hours"><h3>${ICON.clock} Opening hours</h3><p>${nl(S.hours)}</p></div>` : '';
    const areas = S.areas ? `<div class="areas"><h3>${ICON.pin} Areas we cover</h3><div class="chips">${S.areas.split(/[,\n]/).map((a) => a.trim()).filter(Boolean).map((a) => `<span>${esc(a)}</span>`).join('')}</div></div>` : '';
    return `<section id="contact" class="sec contact"><div class="wrap ct-grid"><div><p class="eyebrow">Contact</p><h2>Get in touch</h2><p class="lead">${esc(fill('Ready to talk? Contact {name} today and we will get back to you as soon as we can.'))}</p><div class="ct-lines">${contactLines(m)}</div><a class="btn" href="${esc(m.ctaHref)}">${esc(m.cta)}</a>${hours}${areas}</div>${map ? `<div>${map}</div>` : ''}</div></section>`;
  }
  function footerHtml(m) {
    const s = socialLinks();
    return `<footer class="foot"><div class="wrap foot-in"><div class="lg">${m.logo}</div>${s ? `<nav class="soc">${s}</nav>` : ''}<p>© ${new Date().getFullYear()} ${esc(m.name)}${m.town ? ` · ${esc(m.town)}` : ''}</p></div></footer>`;
  }
  const trustRow = (m) => (m.trust.length ? `<ul class="trust">${m.trust.map((t) => `<li>${ICON.check}<span>${esc(t)}</span></li>`).join('')}</ul>` : '');
  const announce = () => (S.announce ? `<div class="ann">${esc(S.announce)}</div>` : '');
  const header = (m, extra = '') => `<header class="hdr"><div class="wrap hdr-in"><a class="lg" href="#top">${m.logo}</a><nav class="nav">${navLinks()}</nav>${extra}<a class="btn btn-sm" href="${esc(m.ctaHref)}">${esc(m.cta)}</a></div></header>`;
  const aboutHtml = (m, reverse) => (on('about') ? `<section id="about" class="sec"><div class="wrap split${reverse ? ' rev' : ''}"><div class="split-img" style="background-image:url('${esc(m.aboutImg)}')"></div><div><p class="eyebrow">About us</p><h2>${esc(fill('About {name}'))}</h2><p class="lead">${nl(m.about)}</p>${trustRow(m)}</div></div></section>` : '');
  const servicesSec = (m, inner, title = 'Our services') => (on('services') && m.services.length ? `<section id="services" class="sec"><div class="wrap"><p class="eyebrow">What we do</p><h2>${esc(title)}</h2>${inner}</div></section>` : '');

  const BASE_CSS = (m) => `
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{font-family:${m.font.b};color:var(--tx);background:var(--bg);line-height:1.6;-webkit-font-smoothing:antialiased}
:root{--a:${m.accent};--ai:${m.ink};--ad:${m.dark}}
h1,h2,h3{font-family:${m.font.h};line-height:1.1;letter-spacing:-.01em}
h2{font-size:clamp(28px,4vw,44px);margin-bottom:28px}h3{font-size:19px;margin-bottom:6px}
a{color:inherit;text-decoration:none}img{max-width:100%;display:block}
.wrap{width:min(1160px,100% - 40px);margin:0 auto}.wrap-n{width:min(820px,100% - 40px)}
.sec{padding:clamp(60px,8vw,104px) 0}.sec-tight{padding:0 0 clamp(40px,6vw,80px)}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:12px;font-weight:700;color:var(--a);margin-bottom:12px}
.lead{font-size:18px;color:var(--mu);max-width:60ch}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--a);color:var(--ai);padding:15px 26px;border-radius:var(--r);font-weight:700;font-size:15px;transition:transform .2s,filter .2s;white-space:nowrap}
.btn:hover{transform:translateY(-2px);filter:brightness(1.05)}.btn-sm{padding:11px 18px;font-size:14px}
.btn-ghost{background:transparent;color:inherit;box-shadow:inset 0 0 0 2px currentColor}
.ann{background:var(--a);color:var(--ai);text-align:center;font-size:14px;font-weight:600;padding:9px 16px}
.hdr{position:sticky;top:0;z-index:20;background:var(--hbg);backdrop-filter:blur(12px);border-bottom:1px solid var(--ln)}
.hdr-in{display:flex;align-items:center;gap:28px;height:74px}.nav{display:flex;gap:26px;margin-left:auto;font-size:15px;font-weight:500}.nav a:hover{color:var(--a)}
.lg{display:flex;align-items:center}.lg-img{max-height:46px;width:auto}.lg-txt{font-family:${m.font.h};font-weight:800;font-size:21px;letter-spacing:-.02em}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.card{background:var(--cbg);border:1px solid var(--ln);border-radius:var(--r);padding:28px;display:flex;flex-direction:column;gap:6px}
.card .num{font-size:13px;font-weight:700;color:var(--a)}.card p{color:var(--mu);font-size:15px;flex:1}
.price{margin-top:12px;font-weight:700;font-size:15px;color:var(--a)}
.plist{display:grid;grid-template-columns:1fr 1fr;gap:6px 48px}.prow{display:flex;align-items:baseline;gap:12px;padding:18px 0;border-bottom:1px solid var(--ln)}
.prow>div{min-width:0}.prow p{color:var(--mu);font-size:14px}.prow .dots{flex:1;border-bottom:2px dotted var(--ln);transform:translateY(-4px);min-width:20px}.prow b{white-space:nowrap}
.split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,5vw,72px);align-items:center}.split.rev .split-img{order:2}
.split-img{aspect-ratio:4/3.4;border-radius:var(--r);background:#ccc center/cover}
.trust{list-style:none;display:flex;flex-wrap:wrap;gap:12px 22px;margin-top:24px}.trust li{display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px}.trust svg{color:var(--a)}
.prods{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.prod{display:flex;flex-direction:column;gap:6px}.prod-img{aspect-ratio:1;border-radius:var(--r);background:#ccc center/cover;margin-bottom:10px}.prod .btn{align-self:flex-start;margin-top:8px}
.gal{display:grid;grid-template-columns:2fr 1fr 1fr;gap:14px;height:340px}.gal-i{border-radius:var(--r);background:#ccc center/cover}
.revs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}.rev{background:var(--cbg);border:1px solid var(--ln);border-radius:var(--r);padding:28px}.stars{color:#f5a400;display:flex;gap:2px;margin-bottom:12px}.rev blockquote{font-size:17px;margin-bottom:14px}.rev figcaption{font-weight:700;font-size:14px;color:var(--mu)}
.faq details{border-bottom:1px solid var(--ln);padding:20px 0}.faq summary{cursor:pointer;font-weight:700;font-size:18px;list-style:none;display:flex;justify-content:space-between}.faq summary::after{content:'+';color:var(--a);font-size:22px}.faq details[open] summary::after{content:'–'}.faq p{color:var(--mu);margin-top:10px}
.ct-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}.ct-lines{display:grid;gap:12px;margin:24px 0 28px}.ct-lines>*{display:flex;align-items:center;gap:10px;font-weight:600}.ct-lines svg{color:var(--a);flex:none}
.map{width:100%;height:420px;border:0;border-radius:var(--r);filter:grayscale(.2)}
.hours,.areas{margin-top:32px}.hours h3,.areas h3{display:flex;gap:8px;align-items:center;font-size:17px}.hours p{color:var(--mu)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.chips span{border:1px solid var(--ln);border-radius:99px;padding:6px 14px;font-size:14px}
.foot{border-top:1px solid var(--ln);padding:40px 0;font-size:14px;color:var(--mu)}.foot-in{display:flex;align-items:center;gap:24px;flex-wrap:wrap}.foot-in p{margin-left:auto}.soc{display:flex;gap:16px;font-weight:600}.soc a:hover{color:var(--a)}
.wa{position:fixed;right:20px;bottom:20px;z-index:30;background:#25d366;color:#fff;border-radius:99px;padding:13px 20px;font-weight:700;font-size:14px;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.tfd-wm{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99;background:rgba(10,11,7,.88);color:#d4ff3a;font:600 12px/1 system-ui,sans-serif;padding:10px 16px;border-radius:99px;letter-spacing:.04em;pointer-events:none;white-space:nowrap}
@media (max-width:860px){.nav{display:none}.cards,.prods{grid-template-columns:1fr 1fr}.plist,.split,.ct-grid{grid-template-columns:1fr}.split.rev .split-img{order:0}.gal{grid-template-columns:1fr 1fr;height:auto}.gal-i{aspect-ratio:1}.gal-i:first-child{grid-column:1/-1;aspect-ratio:16/9}}
@media (max-width:560px){.cards,.prods{grid-template-columns:1fr}.hdr .btn{display:none}.foot-in p{margin-left:0}}`;

  const SKINS = {
    classic: (m) => `
:root{--bg:#fff;--tx:#14161a;--mu:#5b616e;--ln:#e7e8ec;--cbg:#f7f8fa;--hbg:rgba(255,255,255,.92);--r:12px}
.hero{position:relative;min-height:620px;display:grid;place-items:center;text-align:center;color:#fff;background:#222 center/cover}
.hero::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.65))}
.hero .wrap{position:relative;padding:80px 0}.hero h1{font-size:clamp(38px,6vw,72px);max-width:16ch;margin:0 auto 18px}.hero p{font-size:19px;opacity:.9;max-width:56ch;margin:0 auto 32px}
.hero-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.hero .btn-ghost{color:#fff}
.tstrip{background:var(--ad);color:#fff}.tstrip .trust{justify-content:center;margin:0;padding:22px 0}.tstrip svg{color:#fff}`,
    split: (m) => `
:root{--bg:#fbfaf7;--tx:#1b1d22;--mu:#646a74;--ln:#e6e3dc;--cbg:#fff;--hbg:rgba(251,250,247,.92);--r:22px}
.hero{padding:clamp(48px,6vw,88px) 0}.hero .split{grid-template-columns:1.05fr .95fr}
.hero h1{font-size:clamp(40px,5.4vw,68px);margin-bottom:20px}.hero h1 em{font-style:normal;color:var(--a)}.hero .lead{margin-bottom:30px}
.hero-img{position:relative;aspect-ratio:4/4.6;border-radius:32px;background:#ccc center/cover}
.hero-badge{position:absolute;left:-24px;bottom:32px;background:#fff;border-radius:18px;padding:16px 20px;box-shadow:0 20px 50px rgba(0,0,0,.14);font-weight:700}.hero-badge small{display:block;color:var(--mu);font-weight:500;font-size:13px}
.hero-btns{display:flex;gap:12px;flex-wrap:wrap}.hero .btn-ghost{color:var(--tx)}
.sec:nth-of-type(even){background:#fff}
@media (max-width:860px){.hero .split{grid-template-columns:1fr}.hero-badge{left:16px}}`,
    bold: (m) => `
:root{--bg:#0c0d10;--tx:#f4f4f2;--mu:#a4a7b0;--ln:#25272e;--cbg:#15171c;--hbg:rgba(12,13,16,.88);--r:6px}
h1,h2{text-transform:uppercase;letter-spacing:-.02em}
.hero{padding:clamp(56px,7vw,110px) 0 0}.hero h1{font-size:clamp(46px,9vw,124px);line-height:.92;margin-bottom:26px}.hero h1 span{color:var(--a);display:block}
.hero-row{display:flex;gap:40px;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;margin-bottom:48px}.hero-row p{font-size:19px;color:var(--mu);max-width:46ch}
.hero-img{height:clamp(280px,42vw,520px);background:#333 center/cover;clip-path:polygon(0 0,100% 6%,100% 100%,0 100%)}
.marq{background:var(--a);color:var(--ai);overflow:hidden;white-space:nowrap;font-family:${m.font.h};font-size:22px;text-transform:uppercase;padding:16px 0}.marq div{display:inline-block;animation:mq 28s linear infinite}.marq span{margin:0 28px}
@keyframes mq{to{transform:translateX(-50%)}}
.biglist{border-top:1px solid var(--ln)}.big{display:grid;grid-template-columns:80px 1fr auto;gap:24px;align-items:center;padding:28px 0;border-bottom:1px solid var(--ln)}.big .num{color:var(--a);font-family:${m.font.h};font-size:22px}.big h3{font-size:clamp(22px,3vw,34px);text-transform:uppercase;margin:0}.big p{color:var(--mu)}.big b{font-size:18px;color:var(--a);white-space:nowrap}
@media (max-width:560px){.big{grid-template-columns:44px 1fr}.big b{grid-column:2}}`,
    elegant: (m) => `
:root{--bg:#f6f1ea;--tx:#2a2622;--mu:#6f675e;--ln:#ddd4c8;--cbg:#fbf8f3;--hbg:rgba(246,241,234,.94);--r:2px}
h2{font-weight:500}.eyebrow{color:var(--ad);letter-spacing:.24em;font-weight:600}
.hdr-in{height:84px}.lg-txt{font-weight:600;font-style:italic}
.hero{padding:clamp(28px,4vw,48px) 0 clamp(56px,7vw,96px);text-align:center}
.hero-frame{height:clamp(220px,34vw,440px);background:#ccc center/cover;margin-bottom:clamp(36px,5vw,64px)}
.hero h1{font-size:clamp(38px,5.6vw,76px);font-weight:500;max-width:18ch;margin:0 auto 20px}.hero h1 em{color:var(--ad)}
.hero p{font-size:19px;color:var(--mu);max-width:54ch;margin:0 auto 32px}.btn{letter-spacing:.08em;text-transform:uppercase;font-size:13px}
.plist .prow h3{font-weight:500;font-size:22px}
#about .lead{font-family:${m.font.h};font-style:italic;font-size:22px;color:var(--tx)}
.center{text-align:center}.center .lead{margin:0 auto}`,
    local: (m) => `
:root{--bg:#fff;--tx:#101828;--mu:#5b6576;--ln:#e5e7eb;--cbg:#f8fafc;--hbg:#fff;--r:10px}
.top{background:#0f172a;color:#cbd5e1;font-size:14px}.top .wrap{display:flex;gap:24px;align-items:center;height:40px}.top a,.top span{display:flex;gap:6px;align-items:center}.top .r{margin-left:auto}
.callbtn{display:flex;flex-direction:column;line-height:1.15;font-weight:800;font-size:18px;color:var(--ad)}.callbtn small{font-size:12px;font-weight:600;color:var(--mu)}
.hero{position:relative;background:#1e293b center/cover;color:#fff}.hero::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(15,23,42,.9),rgba(15,23,42,.55))}
.hero .wrap{position:relative;display:grid;grid-template-columns:1.2fr .8fr;gap:48px;align-items:center;padding:clamp(56px,7vw,96px) 0}
.hero h1{font-size:clamp(36px,4.8vw,60px);margin-bottom:18px}.hero p{font-size:18px;color:#cbd5e1;margin-bottom:26px;max-width:52ch}.hero .trust li{color:#fff}.hero .trust svg{color:var(--a)}
.qcard{background:#fff;color:var(--tx);border-radius:16px;padding:28px;box-shadow:0 30px 60px rgba(0,0,0,.3)}.qcard h3{font-size:22px;margin-bottom:4px}.qcard p{color:var(--mu);font-size:14px;margin-bottom:16px}
.qcard input,.qcard textarea{width:100%;border:1px solid var(--ln);border-radius:8px;padding:12px 14px;font:inherit;font-size:15px;margin-bottom:10px;background:#f8fafc}.qcard textarea{height:80px;resize:none}.qcard .btn{width:100%;justify-content:center}
.badges{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--ln)}.badges div{padding:26px 20px;display:flex;gap:12px;align-items:center;font-weight:700;border-right:1px solid var(--ln)}.badges div:last-child{border:0}.badges svg{color:#fff;background:var(--a);border-radius:50%;padding:5px;width:30px;height:30px;flex:none}
.card{border-top:4px solid var(--a)}
.band{background:var(--a);color:var(--ai)}.band .wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:44px 0;flex-wrap:wrap}.band h2{margin:0;font-size:clamp(24px,3vw,36px)}.band .btn{background:var(--ai);color:var(--a)}
@media (max-width:860px){.hero .wrap{grid-template-columns:1fr}.badges{grid-template-columns:1fr 1fr}.top .r{display:none}}`,
  };

  const BODIES = {
    classic: (m) => `${announce()}${header(m)}
<section class="hero" id="top" style="background-image:url('${esc(m.heroImg)}')"><div class="wrap"><h1>${esc(m.tagline)}</h1><p>${esc(fill('{name} — trusted by customers across {town}.'))}</p><div class="hero-btns"><a class="btn" href="${esc(m.ctaHref)}">${esc(m.cta)}</a>${on('services') ? '<a class="btn btn-ghost" href="#services">Our services</a>' : ''}</div></div></section>
${m.trust.length ? `<div class="tstrip">${trustRow(m)}</div>` : ''}
${servicesSec(m, servicesCards(m))}${aboutHtml(m)}${productsHtml(m)}${galleryHtml(m)}${reviewsHtml(m)}${faqHtml(m)}${contactHtml(m)}${footerHtml(m)}`,
    split: (m) => {
      const first = m.services.find((s) => s.p && /\d/.test(s.p));
      const words = m.tagline.split(' ');
      const h1 = words.length > 3 ? `${esc(words.slice(0, -2).join(' '))} <em>${esc(words.slice(-2).join(' '))}</em>` : esc(m.tagline);
      return `${announce()}${header(m)}
<section class="hero" id="top"><div class="wrap split"><div><p class="eyebrow">${esc(m.c.name)}${m.town ? ` · ${esc(m.town)}` : ''}</p><h1>${h1}</h1><p class="lead">${esc(m.about.split('. ')[0].replace(/[.!?]+$/, ''))}.</p><div class="hero-btns"><a class="btn" href="${esc(m.ctaHref)}">${esc(m.cta)}</a>${S.phone ? `<a class="btn btn-ghost" href="tel:${esc(S.phone.replace(/[^\d+]/g, ''))}">${ICON.phone} ${esc(S.phone)}</a>` : ''}</div>${trustRow(m)}</div><div class="hero-img" style="background-image:url('${esc(m.heroImg)}')">${first && S.showPrices ? `<div class="hero-badge"><small>${esc(first.n)}</small>${esc(first.p)}</div>` : ''}</div></div></section>
${servicesSec(m, priceList(m), S.showPrices ? 'Services & prices' : 'Our services')}${aboutHtml(m, true)}${productsHtml(m)}${galleryHtml(m)}${reviewsHtml(m)}${faqHtml(m)}${contactHtml(m)}${footerHtml(m)}`;
    },
    bold: (m) => {
      const marq = (m.trust.length ? m.trust : m.services.map((s) => s.n)).map((t) => `<span>${esc(t)} ✦</span>`).join('');
      return `${announce()}${header(m)}
<section class="hero" id="top"><div class="wrap"><h1>${esc(m.name)}<span>${esc(m.town || m.c.name)}</span></h1><div class="hero-row"><p>${esc(m.tagline)}. ${esc(m.about.split('. ')[0].replace(/[.!?]+$/, ''))}.</p><a class="btn" href="${esc(m.ctaHref)}">${esc(m.cta)} →</a></div></div><div class="hero-img" style="background-image:url('${esc(m.heroImg)}')"></div></section>
${marq ? `<div class="marq"><div>${marq}${marq}</div></div>` : ''}
${servicesSec(m, `<div class="biglist">${m.services.map((s, i) => `<div class="big"><span class="num">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(s.n)}</h3>${s.d ? `<p>${esc(s.d)}</p>` : ''}</div>${S.showPrices && s.p ? `<b>${esc(s.p)}</b>` : ''}</div>`).join('')}</div>`, 'What we do')}${aboutHtml(m)}${productsHtml(m)}${galleryHtml(m)}${reviewsHtml(m)}${faqHtml(m)}${contactHtml(m)}${footerHtml(m)}`;
    },
    elegant: (m) => `${announce()}<header class="hdr"><div class="wrap hdr-in"><nav class="nav" style="margin:0">${navLinks()}</nav><a class="lg" href="#top" style="margin:0 auto">${m.logo}</a><a class="btn btn-sm" href="${esc(m.ctaHref)}">${esc(m.cta)}</a></div></header>
<section class="hero" id="top"><div class="wrap"><div class="hero-frame" style="background-image:url('${esc(m.heroImg)}')"></div><p class="eyebrow">${esc(m.c.name)}${m.town ? ` · ${esc(m.town)}` : ''}</p><h1>${esc(m.tagline)}</h1><p>${esc(m.about.split('. ')[0].replace(/[.!?]+$/, ''))}.</p><a class="btn" href="${esc(m.ctaHref)}">${esc(m.cta)}</a></div></section>
${on('services') && m.services.length ? `<section id="services" class="sec" style="background:var(--cbg)"><div class="wrap"><div class="center"><p class="eyebrow">Our services</p><h2>${S.showPrices ? 'Services &amp; prices' : 'What we offer'}</h2></div>${priceList(m)}</div></section>` : ''}
${aboutHtml(m, true)}${productsHtml(m)}${galleryHtml(m)}${reviewsHtml(m)}${faqHtml(m)}${contactHtml(m)}${footerHtml(m)}`,
    local: (m) => `${announce()}<div class="top"><div class="wrap">${S.phone ? `<a href="tel:${esc(S.phone.replace(/[^\d+]/g, ''))}">${ICON.phone}${esc(S.phone)}</a>` : ''}${S.email ? `<a href="mailto:${esc(S.email)}">${ICON.mail}${esc(S.email)}</a>` : ''}<span class="r">${ICON.pin}${esc(m.town ? `Serving ${m.town} & nearby` : 'Local & reliable')}</span></div></div>
${header(m, S.phone ? `<a class="callbtn" href="tel:${esc(S.phone.replace(/[^\d+]/g, ''))}"><small>Call us today</small>${esc(S.phone)}</a>` : '')}
<section class="hero" id="top" style="background-image:url('${esc(m.heroImg)}')"><div class="wrap"><div><p class="eyebrow">${esc(m.c.name)}${m.town ? ` in ${esc(m.town)}` : ''}</p><h1>${esc(m.tagline)}</h1><p>${esc(m.about.split('. ')[0].replace(/[.!?]+$/, ''))}.</p>${trustRow(m)}</div><form class="qcard" onsubmit="return false"><h3>${esc(m.cta)}</h3><p>Tell us what you need and we will get back to you quickly.</p><input placeholder="Your name"><input placeholder="Phone or email"><textarea placeholder="How can we help?"></textarea><a class="btn" href="${esc(m.ctaHref)}">Send enquiry</a></form></div></section>
${m.trust.length ? `<div class="badges wrap">${m.trust.slice(0, 4).map((t) => `<div>${ICON.check}<span>${esc(t)}</span></div>`).join('')}</div>` : ''}
${servicesSec(m, servicesCards(m))}${aboutHtml(m)}${productsHtml(m)}${reviewsHtml(m)}
<section class="band"><div class="wrap"><h2>${esc(fill('Need help in {town}? Get in touch today.'))}</h2><a class="btn" href="${esc(m.ctaHref)}">${esc(m.cta)}</a></div></section>
${galleryHtml(m) ? `<div style="height:clamp(40px,6vw,80px)"></div>${galleryHtml(m)}` : ''}${faqHtml(m)}${contactHtml(m)}${footerHtml(m)}`,
  };

  function render(mode = 'preview') {
    const m = model(mode);
    const desc = `${m.name}${m.town ? ` — ${m.c.name.toLowerCase()} in ${m.town}` : ''}. ${m.tagline}.`;
    const guard = mode === 'preview'
      ? `<div class="tfd-wm">PREVIEW · Built with The Fast Designs generator</div><script>document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(h.charAt(0)==='#'){e.preventDefault();var t=document.querySelector(h);if(t)t.scrollIntoView({behavior:'smooth'});else window.scrollTo({top:0,behavior:'smooth'});return;}e.preventDefault();});document.addEventListener('contextmenu',function(e){e.preventDefault();});<\/script>`
      : '';
    return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(m.name)}${m.town ? ` | ${esc(m.c.name)} in ${esc(m.town)}` : ''}</title><meta name="description" content="${esc(desc)}"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?${m.font.q}&display=swap" rel="stylesheet"><style>${BASE_CSS(m)}${SKINS[S.tpl](m)}</style></head><body>${BODIES[S.tpl](m)}${S.whatsapp ? `<a class="wa" href="https://wa.me/${esc(S.whatsapp.replace(/[^\d]/g, '').replace(/^0/, '44'))}">WhatsApp us</a>` : ''}${guard}</body></html>`;
  }

  /* ---------------- UI ---------------- */
  const app = $('#gen-app');
  if (!app) return;
  const frame = $('#gen-frame');
  const stage = $('.gen-stage');
  const empty = $('.gen-empty');
  const form = $('#gen-form');

  // Category picker
  const catSel = $('#g-cat');
  catSel.innerHTML = '<option value="">Choose your type of business…</option>' + Object.entries(G.groups).map(([gid, g]) => `<optgroup label="${esc(g.label)}">${G.categories.filter((c) => c.group === gid).map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</optgroup>`).join('');

  // Template picker
  $('#g-tpls').innerHTML = G.templates.map((t, i) => `<label class="gtpl"><input type="radio" name="tpl" value="${t.id}"><span class="gtpl__n">${i + 1}</span><span><b>${esc(t.name)}</b><small>${esc(t.desc)}</small></span></label>`).join('');
  $('#gen-tabs').innerHTML = G.templates.map((t, i) => `<button type="button" data-tpl="${t.id}" aria-pressed="false"><span>${i + 1}</span>${esc(t.name)}</button>`).join('');

  function applyCategory(id, keepContent) {
    const c = CAT[id];
    if (!c) return;
    S.cat = id;
    if (!keepContent) {
      S.services = c.services.map(([n, d, p]) => ({ n, d, p: p.replace('{town}', S.town || 'your area') }));
      S.products = c.products.map(([n, p]) => ({ n, p }));
      S.trust = [...c.trust];
      S.tagline = ''; S.about = ''; S.ctaText = ''; S.heroIdx = 0;
      S.sections.products = c.products.length > 0;
    }
    paintLists();
    paintPhotos();
  }

  // Repeating rows
  function rowsHtml(list, kind) {
    if (kind === 'services') return list.map((s, i) => `<div class="grow" data-i="${i}"><input data-k="n" value="${esc(s.n)}" placeholder="Service name" aria-label="Service name"><input data-k="p" value="${esc(s.p)}" placeholder="Price (optional)" aria-label="Price"><input data-k="d" value="${esc(s.d)}" placeholder="Short description (optional)" aria-label="Description" class="grow__wide"><button type="button" class="grow__x" aria-label="Remove">×</button></div>`).join('');
    if (kind === 'products') return list.map((s, i) => `<div class="grow" data-i="${i}"><input data-k="n" value="${esc(s.n)}" placeholder="Product name" aria-label="Product name"><input data-k="p" value="${esc(s.p)}" placeholder="Price" aria-label="Price"><button type="button" class="grow__x" aria-label="Remove">×</button></div>`).join('');
    if (kind === 'reviews') return list.map((s, i) => `<div class="grow" data-i="${i}"><input data-k="n" value="${esc(s.n)}" placeholder="Customer name" aria-label="Customer name"><input data-k="t" value="${esc(s.t)}" placeholder="What they said" aria-label="Review" class="grow__wide"><button type="button" class="grow__x" aria-label="Remove">×</button></div>`).join('');
    if (kind === 'trust') return list.map((s, i) => `<div class="grow" data-i="${i}"><input data-k="_" value="${esc(s)}" placeholder="e.g. Fully insured" aria-label="Selling point" class="grow__wide"><button type="button" class="grow__x" aria-label="Remove">×</button></div>`).join('');
    return '';
  }
  function paintLists() {
    for (const k of ['services', 'products', 'reviews', 'trust']) $(`[data-list="${k}"]`).innerHTML = rowsHtml(S[k], k);
  }
  app.addEventListener('input', (e) => {
    const row = e.target.closest('.grow');
    if (!row) return;
    const list = row.parentElement.dataset.list;
    const i = +row.dataset.i;
    if (list === 'trust') S.trust[i] = e.target.value;
    else S[list][i][e.target.dataset.k] = e.target.value;
    update();
  });
  app.addEventListener('click', (e) => {
    const x = e.target.closest('.grow__x');
    if (x) { const row = x.closest('.grow'); S[row.parentElement.dataset.list].splice(+row.dataset.i, 1); paintLists(); update(); return; }
    const add = e.target.closest('[data-add]');
    if (add) {
      const k = add.dataset.add;
      const max = { services: 12, products: 9, reviews: 6, trust: 6 }[k];
      if (S[k].length >= max) return;
      S[k].push(k === 'trust' ? '' : k === 'reviews' ? { n: '', t: '' } : { n: '', p: '', d: '' });
      paintLists(); $(`[data-list="${k}"] .grow:last-child input`)?.focus(); update();
    }
  });

  // Photos
  function paintPhotos() {
    const ph = photos();
    $('#g-photos').innerHTML = ph.map((p, i) => `<label class="gph"><input type="radio" name="heroIdx" value="${i}"${i === S.heroIdx && !uploads.hero ? ' checked' : ''}><img src="${p.replace('.webp', '-s.webp')}" alt="Stock photo option ${i + 1}" loading="lazy" width="160" height="107"></label>`).join('');
  }

  // Simple fields
  const FIELDS = ['name', 'town', 'phone', 'email', 'tagline', 'about', 'address', 'areas', 'hours', 'logoText', 'ctaText', 'ctaLink', 'whatsapp', 'announce'];
  function paintFields() {
    catSel.value = S.cat;
    for (const f of FIELDS) { const el = $(`[name="${f}"]`, form); if (el) el.value = S[f] || ''; }
    for (const k of Object.keys(S.socials)) $(`[name="s_${k}"]`).value = S.socials[k] || '';
    for (const k of Object.keys(S.sections)) { const el = $(`[name="sec_${k}"]`); if (el) el.checked = S.sections[k] !== false; }
    $('[name="showPrices"]').checked = S.showPrices;
    $(`[name="tpl"][value="${S.tpl}"]`).checked = true;
    $(`[name="font"][value="${S.font}"]`).checked = true;
    $('#g-accent').value = S.accent || CAT[S.cat]?.accent || '#1f6feb';
    paintLists(); paintPhotos();
    if (S.cat) { $('#g-tagline').placeholder = fill(CAT[S.cat].tagline); $('#g-about').placeholder = fill(CAT[S.cat].about); $('#g-cta').placeholder = CAT[S.cat].cta; }
  }

  form.addEventListener('input', (e) => {
    const t = e.target;
    if (t.closest('.grow')) return;
    if (FIELDS.includes(t.name)) S[t.name] = t.value;
    else if (t.name?.startsWith('s_')) S.socials[t.name.slice(2)] = t.value;
    else if (t.name?.startsWith('sec_')) S.sections[t.name.slice(4)] = t.checked;
    else if (t.name === 'showPrices') S.showPrices = t.checked;
    else if (t.name === 'tpl') S.tpl = t.value;
    else if (t.name === 'font') S.font = t.value;
    else if (t.name === 'heroIdx') { S.heroIdx = +t.value; uploads.hero = ''; }
    else if (t.id === 'g-accent') S.accent = t.value;
    if (t.name === 'name' || t.name === 'town') { if (S.cat) { $('#g-tagline').placeholder = fill(CAT[S.cat].tagline); $('#g-about').placeholder = fill(CAT[S.cat].about); } }
    update();
  });
  catSel.addEventListener('change', () => { applyCategory(catSel.value); $('#g-accent').value = S.accent || CAT[S.cat]?.accent || '#1f6feb'; $('#g-tagline').placeholder = fill(CAT[S.cat].tagline); $('#g-about').placeholder = fill(CAT[S.cat].about); $('#g-cta').placeholder = CAT[S.cat].cta; update(); });
  $$('.gswatch').forEach((b) => b.addEventListener('click', () => { S.accent = b.dataset.c; $('#g-accent').value = b.dataset.c; update(); }));
  $('#g-accent-reset').addEventListener('click', () => { S.accent = ''; $('#g-accent').value = CAT[S.cat]?.accent || '#1f6feb'; update(); });

  // Uploads (stay in the browser)
  function readImage(file, max, cb) {
    if (!file || !/^image\//.test(file.type)) return;
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * r); cv.height = Math.round(img.height * r);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      cb(cv.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.85));
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }
  $('#g-logo').addEventListener('change', (e) => readImage(e.target.files[0], 600, (d) => { uploads.logo = d; $('#g-logo-clear').hidden = false; update(); }));
  $('#g-logo-clear').addEventListener('click', () => { uploads.logo = ''; $('#g-logo').value = ''; $('#g-logo-clear').hidden = true; update(); });
  $('#g-hero').addEventListener('change', (e) => readImage(e.target.files[0], 1800, (d) => { uploads.hero = d; $$('[name="heroIdx"]').forEach((r) => (r.checked = false)); update(); }));

  // Preview
  const REQ = [['cat', 'Type of business'], ['name', 'Business name'], ['town', 'Town or city'], ['contact', 'Phone or email']];
  const missing = () => REQ.filter(([k]) => (k === 'contact' ? !(S.phone.trim() || S.email.trim()) : !String(S[k]).trim()));
  let device = 'desktop';
  let timer;
  function update() {
    save();
    $$('#gen-tabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tpl === S.tpl)));
    const miss = missing();
    $('#gen-req').innerHTML = REQ.map(([k, l]) => `<li class="${miss.some(([m]) => m === k) ? '' : 'is-done'}">${l}</li>`).join('');
    const ready = miss.length === 0;
    app.classList.toggle('is-ready', ready);
    empty.hidden = ready; frame.hidden = !ready;
    $('#gen-go').disabled = !ready;
    if (!ready) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const y = frame.contentWindow?.scrollY || 0;
      frame.srcdoc = render('preview');
      frame.onload = () => { try { frame.contentWindow.scrollTo(0, y); } catch {} };
    }, 250);
  }
  function fit() {
    const w = { desktop: 1280, tablet: 820, mobile: 390 }[device];
    const box = stage.clientWidth;
    const scale = Math.min(1, box / w);
    frame.style.width = w + 'px';
    frame.style.transform = `scale(${scale})`;
    frame.style.height = Math.round(stage.clientHeight / scale) + 'px';
  }
  new ResizeObserver(fit).observe(stage);
  $$('#gen-devices button').forEach((b) => b.addEventListener('click', () => { device = b.dataset.dev; $$('#gen-devices button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); fit(); }));
  $('#gen-tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; S.tpl = b.dataset.tpl; $(`[name="tpl"][value="${S.tpl}"]`).checked = true; if (S.font !== 'auto') S.font = 'auto', ($('[name="font"][value="auto"]').checked = true); update(); });
  $('#gen-full').addEventListener('click', () => { app.classList.toggle('is-full'); document.body.style.overflow = app.classList.contains('is-full') ? 'hidden' : ''; setTimeout(fit, 50); });
  $('#gen-shuffle').addEventListener('click', () => {
    const ids = G.templates.map((t) => t.id);
    S.tpl = ids[(ids.indexOf(S.tpl) + 1) % ids.length];
    S.heroIdx = (S.heroIdx + 1) % Math.max(photos().length, 1);
    $(`[name="tpl"][value="${S.tpl}"]`).checked = true; paintPhotos(); update();
  });
  $('#gen-reset').addEventListener('click', () => { if (!confirm('Start again? This clears everything you have entered.')) return; S = blank(); uploads.logo = uploads.hero = ''; try { localStorage.removeItem(STORE); } catch {} history.replaceState(null, '', location.pathname + location.search); paintFields(); update(); });
  $('#gen-share').addEventListener('click', async () => {
    const link = shareLink();
    try { await navigator.clipboard.writeText(link); $('#gen-share').textContent = 'Link copied ✓'; } catch { prompt('Copy your preview link:', link); }
    setTimeout(() => ($('#gen-share').textContent = 'Save link'), 2500);
  });
  $('#gen-mob').addEventListener('click', () => $('.gen-preview').scrollIntoView({ behavior: 'smooth' }));
  if (innerWidth < 700) { device = 'mobile'; $$('#gen-devices button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.dev === 'mobile'))); }
  const vis = { panel: false, preview: false };
  const mobBtn = () => $('#gen-mob').classList.toggle('is-on', vis.panel && !vis.preview);
  new IntersectionObserver(([e]) => { vis.panel = e.isIntersecting; mobBtn(); }).observe($('.gen-panel'));
  new IntersectionObserver(([e]) => { vis.preview = e.isIntersecting; mobBtn(); }, { threshold: 0.15 }).observe($('.gen-preview'));

  // Owner-only export (add ?owner=1 to the page address)
  if (isOwner) {
    const b = $('#gen-export');
    b.hidden = false;
    b.addEventListener('click', () => {
      const blob = new Blob([render('export')], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${(S.name || 'website').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-index.html`;
      a.click();
    });
  }

  // Go live
  $('#gen-go').addEventListener('click', () => { const s = $('#go-live'); s.hidden = false; s.scrollIntoView({ behavior: 'smooth', block: 'start' }); $('#gl-email').value ||= S.email; $('#gl-phone').value ||= S.phone; });
  const lead = $('#gl-form');
  lead.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = $('.form-status', lead);
    const btn = $('[type=submit]', lead);
    if ($('.hp input', lead).value) return;
    let ok = true;
    $$('[required]', lead).forEach((el) => { const bad = el.type === 'checkbox' ? !el.checked : el.type === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value) : !el.value.trim(); el.closest('.field, .gl-check')?.classList.toggle('is-invalid', bad); if (bad) ok = false; });
    if (!ok) { status.className = 'form-status is-err'; status.textContent = 'Please fill in the highlighted fields.'; return; }
    const fd = Object.fromEntries(new FormData(lead));
    delete fd.botcheck;
    const c = CAT[S.cat];
    const payload = {
      access_key: ACCESS_KEY, from_name: 'Website generator', subject: `New website order: ${S.name} (${c?.name || ''}, ${S.town})`,
      ...fd,
      business: S.name, business_type: c?.name, location: S.town, template: G.templates.find((t) => t.id === S.tpl)?.name,
      business_phone: S.phone, business_email: S.email, services: S.services.filter((s) => s.n).map((s) => `${s.n}${s.p ? ` (${s.p})` : ''}`).join('; '),
      uploaded_logo: uploads.logo ? 'Yes — ask the client to email it' : 'No', uploaded_photo: uploads.hero ? 'Yes — ask the client to email it' : 'No',
      rebuild_link: shareLink(),
      owner_export_link: shareLink().replace('#', '?owner=1#'),
    };
    btn.disabled = true; btn.classList.add('is-loading'); status.className = 'form-status'; status.textContent = '';
    try {
      if (ACCESS_KEY.startsWith('__')) throw new Error('not configured');
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || 'failed');
      lead.hidden = true;
      $('#gl-done').hidden = false;
      $('#gl-done').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch {
      status.className = 'form-status is-err';
      status.innerHTML = 'Sorry, something went wrong. Please email <a href="mailto:__SITE_EMAIL__"><u>__SITE_EMAIL__</u></a> and include your preview link.';
    } finally { btn.disabled = false; btn.classList.remove('is-loading'); }
  });

  // Init
  const from = load();
  // Deep link from industry pages: #cat=plumber preselects a business type (keeps any saved details)
  const deep = location.hash.match(/(?:^#|&)cat=([a-z-]+)/);
  if (deep && CAT[deep[1]] && from !== 'link' && S.cat !== deep[1]) { S.cat = deep[1]; S.services = []; S.products = []; S.trust = []; }
  if (S.cat && !S.services.length) applyCategory(S.cat);
  paintFields();
  if (from === 'link' || from === 'saved') { const n = $('#gen-note'); n.hidden = false; n.textContent = from === 'link' ? 'We loaded the website design from your saved link.' : 'Welcome back — we restored the website you were working on.'; }
  update();
  fit();
})();
