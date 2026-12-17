// /affordable-website-design-generator — free website preview generator page.
import { CATEGORIES, GROUPS, TEMPLATES } from './generator-data.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const FAQS = [
  ['Is the affordable website design generator free?', 'Yes. You can build and preview as many website designs as you like for free. You only pay if you want us to set the website up on your own domain — from £100 for a one-page website.'],
  ['What happens after I send my design?', 'A designer checks your details, swaps in your logo and photos if you have them, fixes anything that needs polishing and sends you a private link to approve. Once you are happy, we connect the website to your domain and it goes live.'],
  ['Do I need my own domain name?', 'No. If you already own one, we connect it for you. If you do not, we can register a .co.uk or .com domain in your name at cost — typically around £5–£15 a year.'],
  ['Can I change the design after it goes live?', 'Yes. Small text and photo changes are quick and low cost, and you can upgrade to a five or ten-page website later without starting again.'],
  ['Are the photos free to use?', 'The preview uses free-to-use stock photos so you can see how your website could look. We recommend replacing them with real photos of your work, team or premises before launch — they build far more trust.'],
  ['Is this an AI website builder?', 'No. Every template is designed by our team and every website is checked by a real designer before it goes live. The generator simply fills our templates with your details so you can see your website straight away.'],
  ['How is this different from a cheap website maker?', 'With most website makers you build, maintain and pay for the site yourself every month. Here you get an instant preview, then a designer finishes and launches the site for a one-off price — and you own it.'],
];

export function generatorPage(SITE) {
  const meta = {
    route: '/affordable-website-design-generator', slug: 'generator', crumb: 'Website Generator', parent: ['Affordable Web Design', '/affordable-web-design'], priority: 0.9,
    title: 'Affordable Website Design Generator | Free Website Preview',
    description: 'Use our free affordable website design generator: choose from 50 business types and 5 templates, preview your website instantly, then go live from £100.',
    extraHead: '<link rel="stylesheet" href="/assets/css/generator.css?v=__BUILD__"><script src="/assets/js/gen-data.js?v=__BUILD__" defer></script><script src="/assets/js/generator.js?v=__BUILD__" defer></script>',
    schema: [
      { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Affordable Website Design Generator', url: `${SITE.url}/affordable-website-design-generator`, applicationCategory: 'DesignApplication', operatingSystem: 'Any (web browser)', description: 'Free website preview generator with 50 business types and 5 templates. Professional setup on your own domain from £100.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' }, provider: { '@type': 'Organization', name: 'The Fast Designs', url: SITE.url } },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };

  const sw = ['#1f6feb', '#0ca678', '#e8590c', '#c2255c', '#7048e8', '#212529', '#b08900', '#0b7285'];
  const body = `
<section class="phero gen-hero">
  <div class="phero__bg"><div class="grid-bg"></div></div>
  <div class="container">
    <ol class="crumbs" data-reveal><li><a href="/">Home</a></li><li><a href="/affordable-web-design">Affordable Web Design</a></li><li aria-current="page">Website Generator</li></ol>
    <div class="phero__grid">
      <div>
        <p class="eyebrow" data-reveal>Free website preview</p>
        <h1 class="h-xl" data-split>Affordable website design generator. <em>See your site in 60 seconds.</em></h1>
      </div>
      <p class="phero__aside" data-reveal style="--d:.3s">Pick your type of business, add your details and watch your website build itself. Choose from 50 business types and 5 professional templates — free to try, then go live on your own domain from just £100.</p>
    </div>
    <ul class="gen-facts" data-reveal><li><b>50</b> business types</li><li><b>5</b> templates each</li><li><b>£0</b> to preview</li><li><b>£100</b> to go live</li></ul>
  </div>
</section>

<section id="generator" class="gen-sec" aria-label="Website generator">
  <div class="gen" id="gen-app">
    <div class="gen-panel">
      <p class="gen-note" id="gen-note" hidden></p>
      <form id="gen-form" novalidate onsubmit="return false">
        <details class="gstep" open>
          <summary><span class="gstep__n">1</span>Your business <em class="gstep__req">Required</em></summary>
          <div class="gstep__b">
            <label class="gf"><span>Type of business *</span><select id="g-cat" name="cat" required></select></label>
            <label class="gf"><span>Business name *</span><input name="name" autocomplete="organization" placeholder="e.g. Harper Plumbing" maxlength="60" required></label>
            <label class="gf"><span>Town or city *</span><input name="town" autocomplete="address-level2" placeholder="e.g. Ipswich" maxlength="40" required></label>
            <div class="gf2">
              <label class="gf"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" placeholder="07123 456789" maxlength="24"></label>
              <label class="gf"><span>Email</span><input name="email" type="email" autocomplete="email" placeholder="hello@yourbusiness.co.uk" maxlength="80"></label>
            </div>
            <p class="gf-hint">Add a phone number or an email address (or both) so customers can contact you.</p>
          </div>
        </details>

        <details class="gstep">
          <summary><span class="gstep__n">2</span>Services &amp; prices</summary>
          <div class="gstep__b">
            <p class="gf-hint">We have added typical services for your business. Edit, remove or add your own — prices are optional examples, so change them to match yours.</p>
            <div class="glist" data-list="services"></div>
            <button type="button" class="gadd" data-add="services">+ Add a service</button>
            <label class="gcheck"><input type="checkbox" name="showPrices" checked> Show prices on my website</label>
          </div>
        </details>

        <details class="gstep">
          <summary><span class="gstep__n">3</span>Design &amp; branding</summary>
          <div class="gstep__b">
            <p class="gf-label">Template</p>
            <div class="gtpls" id="g-tpls"></div>
            <p class="gf-label">Brand colour</p>
            <div class="gcolors">${sw.map((c) => `<button type="button" class="gswatch" data-c="${c}" style="--c:${c}" aria-label="Use colour ${c}"></button>`).join('')}<label class="gpick" title="Pick any colour"><input type="color" id="g-accent" value="#1f6feb" aria-label="Pick a custom brand colour"></label><button type="button" class="glink" id="g-accent-reset">Reset</button></div>
            <p class="gf-label">Font style</p>
            <div class="gfonts">${[['auto', 'Template default'], ['modern', 'Modern'], ['classic', 'Classic serif'], ['friendly', 'Friendly'], ['strong', 'Bold']].map(([v, l]) => `<label><input type="radio" name="font" value="${v}"${v === 'auto' ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>
            <p class="gf-label">Main photo</p>
            <div class="gphotos" id="g-photos"></div>
            <label class="gfile"><input type="file" id="g-hero" accept="image/*"><span>Or upload your own photo</span></label>
            <p class="gf-label">Logo</p>
            <div class="gf2">
              <label class="gfile"><input type="file" id="g-logo" accept="image/*"><span>Upload your logo</span></label>
              <label class="gf"><span>…or logo text</span><input name="logoText" placeholder="Defaults to your business name" maxlength="40"></label>
            </div>
            <button type="button" class="glink" id="g-logo-clear" hidden>Remove uploaded logo</button>
            <p class="gf-hint">Uploaded images stay in your browser for the preview — nothing is uploaded to us.</p>
          </div>
        </details>

        <details class="gstep">
          <summary><span class="gstep__n">4</span>Your words <em>Optional</em></summary>
          <div class="gstep__b">
            <label class="gf"><span>Headline</span><input id="g-tagline" name="tagline" maxlength="80"></label>
            <label class="gf"><span>About your business</span><textarea id="g-about" name="about" rows="4" maxlength="700"></textarea></label>
            <div class="gf2">
              <label class="gf"><span>Main button text</span><input id="g-cta" name="ctaText" maxlength="30"></label>
              <label class="gf"><span>Booking or shop link</span><input name="ctaLink" type="url" placeholder="https://…" maxlength="200"></label>
            </div>
            <label class="gf"><span>Announcement bar</span><input name="announce" placeholder="e.g. Now taking bookings for spring" maxlength="90"></label>
          </div>
        </details>

        <details class="gstep">
          <summary><span class="gstep__n">5</span>Selling points &amp; reviews <em>Optional</em></summary>
          <div class="gstep__b">
            <p class="gf-label">Selling points</p>
            <p class="gf-hint">Keep only the points that are true for your business.</p>
            <div class="glist" data-list="trust"></div>
            <button type="button" class="gadd" data-add="trust">+ Add a selling point</button>
            <p class="gf-label">Customer reviews</p>
            <p class="gf-hint">Only add genuine reviews from real customers — fake reviews are illegal in the UK.</p>
            <div class="glist" data-list="reviews"></div>
            <button type="button" class="gadd" data-add="reviews">+ Add a review</button>
          </div>
        </details>

        <details class="gstep">
          <summary><span class="gstep__n">6</span>Products <em>Optional</em></summary>
          <div class="gstep__b">
            <p class="gf-hint">Show a few popular products or menu items with prices.</p>
            <div class="glist" data-list="products"></div>
            <button type="button" class="gadd" data-add="products">+ Add a product</button>
          </div>
        </details>

        <details class="gstep">
          <summary><span class="gstep__n">7</span>Location, hours &amp; social <em>Optional</em></summary>
          <div class="gstep__b">
            <label class="gf"><span>Address (shows a map)</span><input name="address" autocomplete="street-address" placeholder="Leave blank to show just your town" maxlength="120"></label>
            <label class="gf"><span>Areas you cover</span><input name="areas" placeholder="e.g. Ipswich, Felixstowe, Woodbridge" maxlength="200"></label>
            <label class="gf"><span>Opening hours</span><textarea name="hours" rows="3" placeholder="Mon–Fri 8am–6pm&#10;Sat 9am–1pm" maxlength="200"></textarea></label>
            <label class="gf"><span>WhatsApp number</span><input name="whatsapp" type="tel" placeholder="Adds a WhatsApp button" maxlength="24"></label>
            <div class="gf2">${['facebook', 'instagram', 'tiktok', 'linkedin'].map((s) => `<label class="gf"><span>${s === 'tiktok' ? 'TikTok' : s === 'linkedin' ? 'LinkedIn' : s[0].toUpperCase() + s.slice(1)}</span><input name="s_${s}" placeholder="${s}.com/yourpage" maxlength="120"></label>`).join('')}</div>
          </div>
        </details>

        <details class="gstep">
          <summary><span class="gstep__n">8</span>Page sections</summary>
          <div class="gstep__b gsecs">
            ${[['about', 'About'], ['services', 'Services'], ['products', 'Products'], ['gallery', 'Photo gallery'], ['reviews', 'Reviews'], ['faq', 'FAQs'], ['hours', 'Opening hours'], ['map', 'Map']].map(([k, l]) => `<label class="gcheck"><input type="checkbox" name="sec_${k}" checked> ${l}</label>`).join('')}
          </div>
        </details>
      </form>
      <div class="gen-tools">
        <button type="button" class="glink" id="gen-share">Save link</button>
        <button type="button" class="glink" id="gen-reset">Start again</button>
        <button type="button" class="glink" id="gen-export" hidden>Download HTML</button>
      </div>
    </div>

    <div class="gen-preview">
      <div class="gen-bar">
        <div class="gen-tabs" id="gen-tabs" role="group" aria-label="Templates"></div>
        <div class="gen-bar__r">
          <div class="gen-devices" id="gen-devices" role="group" aria-label="Preview size">
            <button type="button" data-dev="desktop" aria-pressed="true" aria-label="Desktop"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></button>
            <button type="button" data-dev="tablet" aria-pressed="false" aria-label="Tablet"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/></svg></button>
            <button type="button" data-dev="mobile" aria-pressed="false" aria-label="Mobile"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg></button>
          </div>
          <button type="button" class="gen-ic" id="gen-shuffle" title="Try another look" aria-label="Try another look"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg></button>
          <button type="button" class="gen-ic" id="gen-full" title="Full screen" aria-label="Full screen preview"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg></button>
        </div>
      </div>
      <div class="gen-stage">
        <div class="gen-empty">
          <div class="gen-empty__in">
            <p class="eyebrow">Your preview</p>
            <h2>Add 4 details to see your website</h2>
            <ul id="gen-req" class="gen-req"></ul>
            <p class="muted">It takes less than a minute. Everything else is optional.</p>
          </div>
        </div>
        <iframe id="gen-frame" title="Website preview" hidden sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
      <div class="gen-go">
        <p><b>Like it?</b> We will polish it and put it live on your own domain from <b>£100</b>.</p>
        <button type="button" class="btn btn--primary" id="gen-go" disabled><span>Get this website live</span><i class="btn__arrow" aria-hidden="true">→</i></button>
      </div>
    </div>
    <button type="button" class="gen-mob" id="gen-mob">See my website ↓</button>
  </div>
</section>

<section id="go-live" class="section--tight" hidden>
  <div class="container gl">
    <div class="gl__intro">
      <p class="eyebrow">Last step</p>
      <h2 class="h-lg">Put your website live</h2>
      <p class="muted">Send us your design and a designer will check it, add your logo and photos, and send you a private link to approve. No payment is taken now — we confirm the price with you first.</p>
      <ol class="gl-steps"><li>We review your design within one business day</li><li>You approve the final version</li><li>We connect your domain and launch</li></ol>
    </div>
    <form id="gl-form" class="gl__form" novalidate>
      <div class="hp" aria-hidden="true"><input type="text" name="botcheck" tabindex="-1" autocomplete="off"></div>
      <div class="field"><input id="gl-name" name="name" type="text" placeholder=" " autocomplete="name" required><label for="gl-name">Your name *</label></div>
      <div class="field"><input id="gl-email" name="email" type="email" placeholder=" " autocomplete="email" required><label for="gl-email">Email address *</label></div>
      <div class="field"><input id="gl-phone" name="phone" type="tel" placeholder=" " autocomplete="tel"><label for="gl-phone">Phone (optional)</label></div>
      <fieldset class="gl-radios"><legend>Your domain name</legend>
        <label><input type="radio" name="domain_status" value="I already have a domain" checked> I already have one</label>
        <label><input type="radio" name="domain_status" value="Please register a domain for me"> Please get me one</label>
        <label><input type="radio" name="domain_status" value="Not sure yet"> Not sure</label>
      </fieldset>
      <div class="field"><input id="gl-domain" name="domain" type="text" placeholder=" "><label for="gl-domain">Domain you have or want (e.g. harperplumbing.co.uk)</label></div>
      <fieldset class="gl-radios gl-pk"><legend>Package</legend>
        <label><input type="radio" name="package" value="Starter £100 — this one-page website" checked><span><b>Starter · £100</b><small>This one-page website, set up on your domain</small></span></label>
        <label><input type="radio" name="package" value="Standard £250 — up to 5 pages"><span><b>Standard · £250</b><small>Up to 5 pages built from this design</small></span></label>
        <label><input type="radio" name="package" value="Premium £500 — up to 10 pages"><span><b>Premium · £500</b><small>Up to 10 pages, blog or gallery</small></span></label>
      </fieldset>
      <div class="field"><textarea id="gl-notes" name="message" placeholder=" " rows="3"></textarea><label for="gl-notes">Anything else we should know?</label></div>
      <label class="gl-check"><input type="checkbox" name="consent" value="Yes" required> <span>I’m happy for The Fast Designs to contact me about this website. *</span></label>
      <button type="submit" class="btn btn--primary btn--lg"><span>Send my website design</span><i class="btn__arrow" aria-hidden="true">→</i></button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
    <div id="gl-done" class="gl__done" hidden>
      <p class="eyebrow">Sent ✓</p>
      <h2 class="h-md">Thanks — your design is with us.</h2>
      <p class="muted">We will email you within one business day with next steps. If you uploaded a logo or photos, reply to our email with them attached.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>How it works</p><h2 class="h-lg" data-split>How our affordable website design generator works</h2></div><p data-reveal>Affordable website design should be quick and simple. Here is how you go from idea to a live website.</p></div>
    <div class="lp-process" data-stagger=".08">
      <div><span class="lp-process__n">01</span><small>1 minute</small><h3>Add your details</h3><p>Choose your business type and add your name, location and contact details. We fill in typical services and prices for you to edit.</p></div>
      <div><span class="lp-process__n">02</span><small>As long as you like</small><h3>Design your preview</h3><p>Switch between 5 templates, change colours, fonts and photos, add your logo, products, opening hours and reviews.</p></div>
      <div><span class="lp-process__n">03</span><small>1 business day</small><h3>Send it to a designer</h3><p>We check and polish your design, then send you a private link to approve before anything goes live.</p></div>
      <div><span class="lp-process__n">04</span><small>From £100</small><h3>Go live on your domain</h3><p>We connect your domain, set up the SEO basics and launch. You own your website outright.</p></div>
    </div>
  </div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>Why use it</p><h2 class="h-md" data-split>Affordable website design, without the DIY</h2></div>
    <div data-reveal class="gen-copy">
      <p class="cs-text">Most small businesses looking for <a href="/affordable-web-design">affordable website design</a> end up choosing between two options: an affordable website builder that you have to design, write and maintain yourself, or an agency quote that runs into thousands. Our generator sits in the middle. You get the speed of a cheap website maker with the finish of a professional designer.</p>
      <p class="cs-text">Every template was designed by our team for real local businesses, so you are not starting from a blank page. Your preview is built from proven layouts that load fast, work on every phone and include the SEO basics Google looks for. It is low cost web design that still looks like you paid properly for it.</p>
      <p class="cs-text">Whether you need cheap web design to get online this week or a budget website design you can grow over time, you can see exactly what you will get before you spend a penny. If you would rather talk it through, our <a href="/affordable-web-design">affordable web design</a> team is happy to help.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Compare</p><h2 class="h-lg" data-split>Cheap website design options compared</h2></div><p data-reveal>How our generator compares with the other ways to get an inexpensive web design for your business.</p></div>
    <div class="table-wrap lp-table"><table><thead><tr><th scope="col">Option</th><th scope="col">Cost</th><th scope="col">Who designs it</th><th scope="col">Time to launch</th><th scope="col">Ongoing fees</th></tr></thead><tbody>
      <tr><td>DIY website builder</td><td>£0 upfront, then monthly</td><td>You</td><td>Days of your time</td><td>Monthly subscription</td></tr>
      <tr><td>Traditional agency</td><td>Usually £1,500+</td><td>Agency team</td><td>Weeks to months</td><td>Often a care plan</td></tr>
      <tr class="is-us"><td>Our website generator</td><td>Free preview, live from £100</td><td>Our designers</td><td>Days</td><td>Hosting at cost, no lock-in</td></tr>
    </tbody></table></div>
    <p class="muted lp-note" style="font-size:15px">See the full breakdown of costs in <a href="/blog/how-much-does-a-website-cost-uk">how much a website costs in the UK</a>.</p>
  </div>
</section>

<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>50 business types</p><h2 class="h-lg" data-split>Affordable small business website templates</h2></div><p data-reveal>Each business type comes with 5 template designs, typical services and starting content written for your industry.</p></div>
    <div class="gen-cats">${Object.entries(GROUPS).map(([gid, g]) => `<div><h3>${esc(g.label)}</h3><ul>${CATEGORIES.filter((c) => c.group === gid).map((c) => `<li>${esc(c.name)}</li>`).join('')}</ul></div>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Pricing</p><h2 class="h-lg" data-split>Website design packages</h2></div><p data-reveal>Fixed, one-off prices. Domain and hosting added at cost if you need them.</p></div>
    <div class="packages" data-stagger=".1">
      <div class="pkg"><h3>Starter</h3><p class="pkg__for">Your generated one-page website, polished and launched.</p><div class="pkg__time">£100</div><ul><li>Your chosen template</li><li>Connected to your domain</li><li>Mobile-friendly &amp; fast</li><li>Basic SEO set-up</li></ul><a href="#generator" class="btn btn--ghost"><span>Build my preview</span></a></div>
      <div class="pkg pkg--hot"><span class="pkg__badge">Most popular</span><h3>Standard</h3><p class="pkg__for">Your design turned into a full small business website.</p><div class="pkg__time">£250</div><ul><li>Up to 5 pages</li><li>Contact form &amp; Google Map</li><li>On-page SEO for every page</li><li>Social media links</li></ul><a href="#generator" class="btn btn--primary"><span>Build my preview</span></a></div>
      <div class="pkg"><h3>Premium</h3><p class="pkg__for">More pages to rank for every service you offer.</p><div class="pkg__time">£500</div><ul><li>Up to 10 pages</li><li>Blog, news or gallery</li><li>Analytics &amp; Search Console</li><li>Easy editing &amp; training</li></ul><a href="#generator" class="btn btn--ghost"><span>Build my preview</span></a></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container faq-wrap">
    <div><p class="eyebrow" data-reveal>FAQ</p><h2 class="h-lg" data-split>Website generator FAQs</h2></div>
    <div class="faq" data-reveal>${FAQS.map(([q, a]) => `<details><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="faq__a"><p>${esc(a)}</p></div></details>`).join('')}</div>
  </div>
</section>

<section class="section--tight" style="padding-bottom:clamp(80px,10vw,140px)">
  <div class="container">
    <div class="cta" data-reveal="scale">
      <p class="eyebrow">Free to try</p>
      <h2 class="h-lg">See your website <span class="grad-text">before you pay.</span></h2>
      <p>Build your free preview now, or talk to us about a custom design.</p>
      <div class="cta__actions"><a href="#generator" class="btn btn--primary btn--lg" data-magnetic><span>Start my website</span><i class="btn__arrow" aria-hidden="true">→</i></a><a href="/get-a-quote" class="btn btn--ghost btn--lg" data-magnetic><span>Get a quote</span></a></div>
    </div>
  </div>
</section>`;
  return { meta, body };
}

export { CATEGORIES, GROUPS, TEMPLATES };
