// Blog articles added after the November 2026 Search Console review.
// Each targets a query group the site already gets impressions for.
// Figures are sourced — see each article's `sources` list.

const A = '/affordable-web-design';
const link = (text) => `<a href="${A}">${text}</a>`;

const SRC = {
  wix: ['Wix UK pricing explained — Startups.co.uk', 'https://startups.co.uk/websites/builders/wix-pricing/'],
  squarespace: ['Squarespace pricing UK — ExpertSure', 'https://www.expertsure.com/uk/web-design/squarespace-pricing-uk/'],
  itjw: ['Web Designer contract rates, UK — ITJobsWatch', 'https://www.itjobswatch.co.uk/contracts/uk/web%20designer.do'],
  wise: ['How much to charge for freelance web design — Wise', 'https://wise.com/gb/blog/how-much-to-charge-for-freelance-web-design'],
  mobileFirst: ['Mobile-first indexing has landed — Google Search Central (Oct 2023)', 'https://developers.google.com/search/blog/2023/10/mobile-first-is-here'],
  loadTime: ['Mobile site load time statistics — Think with Google', 'https://www.thinkwithgoogle.com/consumer-insights/consumer-trends/mobile-site-load-time-statistics/'],
  cwv: ['Defining the Core Web Vitals thresholds — web.dev', 'https://web.dev/articles/defining-core-web-vitals-thresholds'],
  nature: ['Web users judge sites in the blink of an eye — Nature (2006)', 'https://www.nature.com/news/2006/060109/full/news060109-13.html'],
  https: ['HTTPS as a ranking signal — Google Search Central (2014)', 'https://developers.google.com/search/blog/2014/08/https-as-ranking-signal'],
  wcag: ['Web Content Accessibility Guidelines (WCAG) 2.2 — W3C', 'https://www.w3.org/TR/WCAG22/'],
  pecr: ['Guide to PECR: cookies and similar technologies — ICO', 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/'],
  w3techs: ['Usage statistics of content management systems — W3Techs', 'https://w3techs.com/technologies/overview/content_management'],
  wpSecurity: ['Hardening WordPress — WordPress.org Developer Resources', 'https://developer.wordpress.org/advanced-administration/security/hardening/'],
  redirects: ['Redirects and Google Search — Google Search Central', 'https://developers.google.com/search/docs/crawling-indexing/301-redirects'],
  siteMove: ['Site moves with URL changes — Google Search Central', 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes'],
  lbp: ['Business profile guidelines — Google Business Profile Help', 'https://support.google.com/business/answer/3038177'],
  whito: ['UK SEO pricing data: 45 published monthly prices — Whito (Oct 2026)', 'https://whito.co.uk/research/uk-seo-pricing-data/'],
  ahrefs: ['SEO pricing: survey of 439 SEO providers — Ahrefs', 'https://ahrefs.com/blog/seo-pricing/'],
  needSeo: ['Do you need an SEO? — Google Search Central', 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo'],
  starter: ['SEO Starter Guide — Google Search Central', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
};

export const NEW_POSTS = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'affordable-website-design-packages-uk',
    title: 'Affordable Website Design Packages UK: What £100, £250 and £500 Get You',
    metaTitle: 'Affordable Website Design Packages UK | What You Get',
    description: 'What do affordable website design packages in the UK actually include? We break down £100, £250 and £500 websites, what to expect and what to avoid.',
    date: '2026-11-30', category: 'Pricing', readMins: 7,
    excerpt: 'A plain-English breakdown of what a £100, £250 and £500 website should include — and the questions to ask before you buy any web design package.',
    body: `
<p>Search for ${link('affordable website design')} and you will find packages from £99 to £999 that all promise roughly the same thing: a professional website for your business. The problem is that “a website” can mean very different things. One £250 package might be five custom-designed pages with SEO set up; another might be a template with your logo dropped in and a monthly fee hidden in the small print. This guide explains what each price point should realistically include, so you can compare affordable website design packages like for like.</p>

<h2>Why package prices vary so much</h2>
<p>The cost of a small website comes down to three things: how much design and build time it takes, who does the work, and what happens after launch. Freelance web designers in the UK charge a median contract day rate of around £363 according to ITJobsWatch, and Wise’s pricing guide puts the broader range at roughly £180 to £550 a day. At those rates, a custom five-page website taking three to five days costs £1,000–£1,800.</p>
<p>Low-cost packages get under that by standardising the process: proven page structures, a clear content questionnaire and a fixed number of revisions. That is not a corner cut — it is the same thing builders and agencies do at scale. What matters is that the parts your customers see (design, speed, mobile layout, contact options) are still done properly.</p>

<h2>What a £100 website should include</h2>
<p>A £100 website is a <strong>one-page site</strong>. It is ideal for sole traders, new businesses and anyone who currently has nothing online. At this price, expect:</p>
<ul>
<li>A single, well-structured page with sections for what you do, where you work, and how to get in touch.</li>
<li>A mobile-friendly layout — Google now indexes the mobile version of every site, so this is essential, not optional.</li>
<li>A contact form or click-to-email button.</li>
<li>A page title, meta description and basic SEO set-up so Google can list you.</li>
</ul>
<p>What you should <em>not</em> expect for £100: multiple pages, a blog, an online shop or lots of revision rounds. If you need those, a one-page site is still a sensible way to get online now and expand later.</p>

<h2>What a £250 website should include</h2>
<p>At £250 you should get a <strong>proper small business website</strong> — typically up to five pages. This is the sweet spot for most local businesses such as trades, salons, clinics and consultants. A good £250 package includes:</p>
<ul>
<li>Up to five pages, usually Home, Services, About, Prices or Areas, and Contact.</li>
<li>A unique page title and description for every page, so each one can rank for its own searches.</li>
<li>A contact form and a Google Map on the contact page.</li>
<li>Links to your social media profiles.</li>
<li>A design that matches your brand rather than a stock template colour scheme.</li>
</ul>

<h2>What a £500 website should include</h2>
<p>A £500 package is for businesses that want to <strong>grow through their website</strong>: more service pages, a blog or a gallery of work. Expect:</p>
<ul>
<li>Up to ten pages — enough for separate pages per service or per town you cover.</li>
<li>A blog, news section or gallery.</li>
<li>Google Analytics and Google Search Console set up so you can see who visits and what they search for.</li>
<li>An easy way to edit text and images yourself, plus a short training session.</li>
</ul>

<h2>Affordable website design packages compared</h2>
<div class="table-wrap"><table>
<thead><tr><th>Package</th><th>Price</th><th>Pages</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Starter</td><td>£100</td><td>1</td><td>New businesses and sole traders getting online fast</td></tr>
<tr><td>Standard</td><td>£250</td><td>Up to 5</td><td>Most local service businesses</td></tr>
<tr><td>Premium</td><td>£500</td><td>Up to 10</td><td>Businesses targeting several services or towns</td></tr>
</tbody></table></div>
<p>These are the prices of our own ${link('cheap web design packages')}. Whoever you choose, use the same three columns — price, pages and what is included — to compare quotes fairly.</p>

<h2>Hidden costs to check before you buy</h2>
<p>The headline price is only part of the story. Before you pay for any package, check:</p>
<ul>
<li><strong>Domain name.</strong> A .co.uk domain typically costs around £5–£15 a year. It should be registered in <em>your</em> name.</li>
<li><strong>Hosting.</strong> Some packages include a year of hosting, some charge monthly. Ask for the yearly cost in writing.</li>
<li><strong>Ownership.</strong> Do you own the finished site, or are you renting it? If you stop paying, what happens?</li>
<li><strong>Changes after launch.</strong> Is there a price list for small edits, or will every change be quoted separately?</li>
<li><strong>Contracts.</strong> Avoid packages that tie you into 12- or 24-month contracts for a basic website.</li>
</ul>

<h2>Compare with a website builder</h2>
<p>Website builders look cheap because there is no upfront fee, but they charge every month. Published UK annual-billing prices start at around £9 a month for Wix Light and £16 a month for Wix Core, with Squarespace Basic at around £12 a month. Over three years, a £16-a-month plan costs £576 — before add-ons, and before counting the days it takes to build the site yourself. A £250 package plus domain and hosting usually comes in at roughly £300–£400 over the same period. We compare the two in detail in <a href="/blog/website-builder-vs-web-designer">website builder vs cheap web design package</a>.</p>

<h2>Which package should you choose?</h2>
<ul>
<li>Choose <strong>£100</strong> if you need to be online this month and your offer fits on one page.</li>
<li>Choose <strong>£250</strong> if you offer several services and want each one explained properly.</li>
<li>Choose <strong>£500</strong> if you want to rank in several towns, publish articles or show a portfolio of work.</li>
</ul>
<p>Not sure? Start smaller. A good designer will let you upgrade later without rebuilding from scratch. You can see the full details on our ${link('affordable web design')} page or request a <a href="/get-a-quote">quick quote</a> and we will recommend the right package for your business.</p>
<p>Want to see what your website could look like first? Try our free <a href="/affordable-website-design-generator">affordable website design generator</a> — pick your business type and preview your site in under a minute.</p>

<h2>Frequently asked questions</h2>
<h3>Is a £100 website any good?</h3>
<p>It can be, as long as it is designed by a person, works on phones and includes basic SEO. Its limit is size, not quality: it is one page.</p>
<h3>Do affordable website design packages include hosting?</h3>
<p>It varies. Always ask for the cost of domain and hosting for the first year and every year after, in writing.</p>
<h3>Can I upgrade my package later?</h3>
<p>With most designers, yes. Ask before you start whether the price you paid counts towards an upgrade.</p>`,
    sources: [SRC.itjw, SRC.wise, SRC.mobileFirst, SRC.wix, SRC.squarespace],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'cheap-web-design-vs-professional-web-design',
    title: 'Cheap Web Design vs Professional Web Design: Is It Worth Paying More?',
    metaTitle: 'Cheap Web Design vs Professional Web Design | The Fast Designs',
    description: 'Cheap web design or a professional agency? We compare cost, quality, SEO, speed and ownership so UK small businesses know when paying more is worth it.',
    date: '2026-11-30', category: 'Comparisons', readMins: 8,
    excerpt: 'When is cheap web design good enough, and when should you pay agency prices? An honest comparison of cost, quality, SEO and risk.',
    body: `
<p>Every small business owner eventually faces the same question: should I go with cheap web design, or pay for a professional agency? The honest answer is that “cheap” and “professional” are not opposites. Plenty of expensive websites are slow and hard to use, and plenty of low-cost ones are fast, well designed and bring in work every week. What matters is what you are actually paying for. This guide compares the two side by side so you can decide when paying more is worth it.</p>

<h2>What “cheap web design” usually means</h2>
<p>In the UK, cheap web design normally means a website for under about £500. That covers three very different things:</p>
<ul>
<li><strong>Fixed-price packages</strong> from small studios, where a designer builds a site using a streamlined process. Done well, this is the best value option for most small businesses.</li>
<li><strong>Template resellers</strong>, who put your logo on the same theme they use for everyone, often with a monthly fee.</li>
<li><strong>“Free” websites</strong> tied to a long contract, where you pay monthly and never own the site.</li>
</ul>
<p>The first is genuinely ${link('low cost web design')}. The other two often turn out expensive over time.</p>

<h2>What “professional web design” usually means</h2>
<p>A professional agency project typically involves discovery workshops, custom design, copywriting, development, testing and ongoing support. Advertised UK freelance rates give a useful guide: ITJobsWatch reports a median web designer contract rate of around £363 a day, so even a modest five-day project costs about £1,800. Agency projects with several people involved often run into several thousand pounds.</p>
<p>That money buys real things: research into your customers, original copy, custom features, and more people checking the work. The question is whether your business needs them yet.</p>

<h2>Side-by-side comparison</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Cheap web design (done well)</th><th>Professional agency</th></tr></thead>
<tbody>
<tr><td>Typical cost</td><td>£100–£500</td><td>£1,500–£5,000+</td></tr>
<tr><td>Timeline</td><td>1–3 weeks</td><td>1–3 months</td></tr>
<tr><td>Design</td><td>Custom look using proven layouts</td><td>Fully bespoke, based on research</td></tr>
<tr><td>Copywriting</td><td>Usually your own text, edited</td><td>Often written for you</td></tr>
<tr><td>SEO</td><td>Technical basics on every page</td><td>Basics plus keyword research and strategy</td></tr>
<tr><td>Custom features</td><td>Forms, maps, galleries</td><td>Bookings, portals, integrations</td></tr>
<tr><td>Best for</td><td>Start-ups, trades, local services</td><td>Established firms with complex needs</td></tr>
</tbody></table></div>

<h2>Where cheap web design is good enough</h2>
<p>For most local service businesses, a website has four jobs: look credible, explain what you do, show up on Google and make it easy to get in touch. None of those need a five-figure budget.</p>
<p><strong>First impressions are fast.</strong> A study reported in Nature found people form a judgement about a web page in as little as 50 milliseconds. That judgement is about clarity and visual quality, which a good designer can deliver at any price.</p>
<p><strong>Speed matters more than polish.</strong> Google’s research found that 53% of mobile visits are abandoned if a page takes longer than three seconds to load. A lightweight, well-built cheap website often beats a heavy, animation-packed agency site here.</p>
<p><strong>Google cares about the basics.</strong> Mobile-first indexing, HTTPS, clear titles and descriptions and fast pages are standard on any properly built site, whatever it cost.</p>

<h2>When paying more is worth it</h2>
<ul>
<li>You need custom functionality, such as an online booking system tied to your diary, a members’ area or integration with your stock system.</li>
<li>You are in a competitive national market where content strategy and ongoing SEO make a real difference.</li>
<li>You need a large site with dozens of pages and several people editing it.</li>
<li>Brand matters enormously and you need original research, photography and copywriting.</li>
</ul>
<p>If none of those apply, spending more is unlikely to bring in more customers on its own.</p>

<h2>The real risks of cheap web design — and how to avoid them</h2>
<p>The danger is not the low price; it is what can hide behind it:</p>
<ul>
<li><strong>You don’t own the site.</strong> Make sure the domain is in your name and you can take the site with you.</li>
<li><strong>Hidden monthly fees.</strong> Get the three-year cost in writing.</li>
<li><strong>Broken on mobile.</strong> Check the designer’s live examples on your own phone.</li>
<li><strong>No SEO at all.</strong> Ask whether every page gets its own title and description and whether a sitemap is submitted.</li>
<li><strong>Fake reviews.</strong> Since April 2025, fake reviews are banned under UK consumer law. Be wary of designers with dozens of identical five-star reviews.</li>
</ul>
<p>Our <a href="/blog/how-to-choose-a-low-cost-web-design-company">12-point checklist for choosing a low cost web design company</a> covers these in detail.</p>

<h2>A sensible middle path</h2>
<p>Many businesses start with a fixed-price website, use it to win customers, and invest in more as they grow. That approach keeps risk low: you are not betting thousands on a website before you know what your customers search for. Once Google Search Console shows which pages bring in visits, you can spend money where it actually pays back.</p>

<h2>The verdict</h2>
<p>Cheap web design is worth it when a real designer builds the site, you own it, it is fast on mobile and the SEO basics are in place. Professional agency design is worth it when your needs are genuinely complex. For most UK start-ups and local businesses, the first option is the smarter starting point. See exactly what is included in our ${link('affordable web design packages')}, from £100 for a one-page site to £500 for ten pages.</p>`,
    sources: [SRC.itjw, SRC.nature, SRC.loadTime, SRC.mobileFirst, SRC.https],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'low-cost-website-small-business-checklist',
    title: 'Low Cost Websites for Small Businesses: 10 Things Every Site Needs',
    metaTitle: 'Low Cost Website for Small Business: 10 Must-Haves',
    description: 'Building a low cost website for your small business? These 10 essentials — from mobile design to SEO and contact options — matter more than the price tag.',
    date: '2026-11-30', category: 'Guides', readMins: 7,
    excerpt: 'A small budget is fine — missing the basics is not. Ten things every low cost small business website needs to win customers.',
    body: `
<p>A low cost website can work just as hard as an expensive one, as long as it gets the fundamentals right. Most small business websites that fail to bring in enquiries do not fail because they were cheap; they fail because something basic is missing — no clear phone or email, a layout that breaks on mobile, or pages Google cannot understand. Use these ten essentials as a checklist whether you build the site yourself or use ${link('low cost web design')}.</p>

<h2>1. A clear headline that says what you do and where</h2>
<p>Visitors decide quickly whether they are in the right place. Research reported in Nature found people form an impression of a web page within about 50 milliseconds. Your headline should answer “what do you do, and for whom?” in a few words, for example “Emergency plumber in Ipswich” rather than “Welcome to our website”.</p>

<h2>2. A mobile-first layout</h2>
<p>Google uses the mobile version of your site for indexing and ranking. If text is tiny, buttons are cramped or content is cut off on a phone, you lose both visitors and visibility. Check your site on your own phone, not just in a desktop preview.</p>

<h2>3. Fast loading</h2>
<p>Google’s research found that 53% of mobile visits are abandoned when a page takes more than three seconds to load. Keep images compressed, avoid heavy video backgrounds and steer clear of plugins you don’t need. Google’s Core Web Vitals target a Largest Contentful Paint of 2.5 seconds or less.</p>

<h2>4. An obvious way to get in touch</h2>
<p>Every page should make the next step obvious: a contact button in the header, an email link and a short form. Don’t make people hunt for it, and keep forms short — name, email and a message is usually enough.</p>

<h2>5. A page for each main service</h2>
<p>One page that lists ten services rarely ranks for any of them. Separate pages let Google match each one to the right search, and let you answer each customer’s questions properly. This is the main difference between a one-page website and a five-page one.</p>

<h2>6. Basic on-page SEO</h2>
<p>Each page needs a unique title (around 50–60 characters) and a meta description that sums up the page. Use one H1 heading per page, include the service and location naturally, and give images descriptive alt text. Submit a sitemap in Google Search Console so Google can find every page.</p>

<h2>7. HTTPS security</h2>
<p>The padlock in the address bar shows the connection is secure. Google has used HTTPS as a ranking signal since 2014, and browsers warn visitors about forms on insecure pages. Most modern hosting includes a free certificate, so there is no reason to go without.</p>

<h2>8. Proof you are real</h2>
<p>Show real photos of your work, your team or your premises, and genuine reviews if you have them. Link to your Google Business Profile. Never invent testimonials: fake reviews are banned under UK consumer law from April 2025, and customers can usually tell.</p>

<h2>9. Accessibility basics</h2>
<p>Good contrast, readable font sizes, descriptive link text and alt text on images help everyone, including people using screen readers. The W3C’s WCAG 2.2 guidelines are the recognised standard, and following the basics also tends to make your site clearer for every visitor.</p>

<h2>10. Cookie and privacy compliance</h2>
<p>If your site uses analytics or advertising cookies, UK law (PECR) generally requires consent before setting non-essential cookies, and the ICO’s guidance explains what is needed. Add a simple privacy notice that explains what you do with the details people send through your contact form.</p>

<h2>Quick checklist</h2>
<div class="table-wrap"><table>
<thead><tr><th>Essential</th><th>Quick test</th></tr></thead>
<tbody>
<tr><td>Clear headline</td><td>Would a stranger know what you do in five seconds?</td></tr>
<tr><td>Mobile layout</td><td>Open it on your phone — is everything readable?</td></tr>
<tr><td>Speed</td><td>Run it through PageSpeed Insights</td></tr>
<tr><td>Contact options</td><td>Can you reach the contact form from every page?</td></tr>
<tr><td>Service pages</td><td>Does each main service have its own page?</td></tr>
<tr><td>SEO basics</td><td>Unique title and description on every page?</td></tr>
<tr><td>HTTPS</td><td>Is there a padlock in the address bar?</td></tr>
<tr><td>Trust</td><td>Real photos and genuine reviews?</td></tr>
<tr><td>Accessibility</td><td>Good contrast and alt text on images?</td></tr>
<tr><td>Privacy</td><td>Cookie consent and a privacy notice where needed?</td></tr>
</tbody></table></div>

<h2>What a low cost website can skip</h2>
<p>To keep costs down, you can usually skip: complex animations, custom illustrations, live chat, multiple languages and dozens of pages at launch. Start with what helps customers contact you and add the rest when the website is paying for itself.</p>

<h2>Getting it done on a small budget</h2>
<p>You can tick all ten boxes yourself with a website builder if you have the time. If you would rather have a designer handle it, our ${link('cheap website design')} packages include every item on this list as standard — from £100 for a one-page site to £250 for five pages. Read <a href="/blog/how-much-does-a-website-cost-uk">how much a website costs in the UK</a> to compare your options.</p>`,
    sources: [SRC.nature, SRC.mobileFirst, SRC.loadTime, SRC.cwv, SRC.https, SRC.wcag, SRC.pecr],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'website-redesign-cost-uk',
    title: 'How Much Does a Website Redesign Cost in the UK? (And When You Need One)',
    metaTitle: 'Website Redesign Cost UK: Prices & When You Need One',
    description: 'How much does a website redesign cost in the UK? Typical prices, signs your site needs a redesign, and how to keep your Google rankings when you relaunch.',
    date: '2026-11-30', category: 'Pricing', readMins: 7,
    excerpt: 'Typical UK website redesign prices, the signs your current site is costing you customers, and how to relaunch without losing Google rankings.',
    body: `
<p>If your website looks dated, loads slowly or no longer reflects what your business does, a redesign can make a big difference. But redesign quotes vary wildly, and a badly handled relaunch can wipe out the Google rankings you already have. This guide covers what a website redesign typically costs in the UK, how to tell whether you need one, and how to relaunch safely.</p>

<h2>Signs your website needs a redesign</h2>
<ul>
<li><strong>It is hard to use on a phone.</strong> Google indexes the mobile version of your site, so a poor mobile layout hurts both visitors and rankings.</li>
<li><strong>It is slow.</strong> Google’s research found that 53% of mobile visits are abandoned when a page takes more than three seconds to load.</li>
<li><strong>Enquiries have dropped</strong> even though your business has not changed.</li>
<li><strong>It no longer matches what you sell</strong>, or your prices and services are out of date.</li>
<li><strong>You can’t update it yourself</strong>, or the person who built it has disappeared.</li>
<li><strong>It shows security warnings</strong>, has no HTTPS, or runs on software that has not been updated in years.</li>
</ul>

<h2>Typical website redesign costs in the UK</h2>
<p>Redesign prices depend mainly on the number of pages, whether content is reused or rewritten, and whether any features need rebuilding. As a guide:</p>
<div class="table-wrap"><table>
<thead><tr><th>Type of redesign</th><th>Typical UK cost</th><th>What it involves</th></tr></thead>
<tbody>
<tr><td>Refresh (same content)</td><td>£250–£500</td><td>New design, mobile layout and speed fixes, reusing existing text</td></tr>
<tr><td>Small business redesign</td><td>£500–£1,500</td><td>New design and structure, updated content, SEO preserved</td></tr>
<tr><td>Freelancer custom redesign</td><td>£1,100–£1,800+</td><td>3–5 days at the UK median freelance rate of around £363/day</td></tr>
<tr><td>Agency redesign</td><td>£3,000+</td><td>Research, new copy, custom features and project management</td></tr>
</tbody></table></div>
<p>Our own <a href="/website-redesign">website redesign service</a> starts at £250 for a refresh of a small site, with larger redesigns quoted at a fixed price.</p>

<h2>What drives the price up</h2>
<ul>
<li><strong>Number of pages.</strong> Each page needs designing, building and checking.</li>
<li><strong>New content.</strong> Professional copywriting and photography add cost, but can transform results.</li>
<li><strong>Features.</strong> Booking systems, shops and integrations take longer to rebuild.</li>
<li><strong>Platform changes.</strong> Moving from one system to another means migrating content and setting up redirects.</li>
</ul>

<h2>Redesign or start again?</h2>
<p>If your site has good content and decent rankings, a redesign that keeps the same page addresses is usually the safer option. If the site has very little content, few visitors and no rankings worth protecting, starting fresh with a new ${link('affordable website design')} package can be quicker and cheaper.</p>

<h2>How to redesign without losing Google rankings</h2>
<p>This is where many redesigns go wrong. Before you relaunch:</p>
<ol>
<li><strong>Export your top pages</strong> from Google Search Console so you know which URLs bring in visits.</li>
<li><strong>Keep the same URLs</strong> wherever possible.</li>
<li><strong>Set up 301 redirects</strong> from every old URL that changes to its closest new equivalent. Google’s documentation explains that permanent redirects pass the old page’s signals to the new one.</li>
<li><strong>Keep the content that ranks.</strong> Improve it, but don’t delete pages that bring in traffic.</li>
<li><strong>Check titles and descriptions</strong> carry over to the new pages.</li>
<li><strong>Submit your new sitemap</strong> in Search Console and watch the Pages report for errors after launch.</li>
</ol>
<p>Google’s guide to site moves with URL changes walks through this in more detail. Expect some ranking movement for a few weeks after a relaunch; with redirects in place, it usually settles.</p>

<h2>Questions to ask before you hire</h2>
<ul>
<li>Will you keep my existing URLs, and set up redirects for any that change?</li>
<li>Will I own the new site and the domain?</li>
<li>What is the full price, including any content migration?</li>
<li>How many revision rounds are included?</li>
<li>How will the new site be tested on mobile and for speed?</li>
</ul>

<h2>The bottom line</h2>
<p>A website redesign does not have to cost thousands. For most small businesses, a refresh that fixes mobile layout, speed and structure — while protecting existing rankings — is the best value. Take a look at our <a href="/website-redesign">website redesign packages</a> or our ${link('low cost web design')} options if you are starting fresh.</p>

<h2>Frequently asked questions</h2>
<h3>How often should a website be redesigned?</h3>
<p>There is no fixed rule. Many small businesses redesign every three to five years, but the better trigger is evidence: a poor mobile experience, slow loading, falling enquiries or content that no longer reflects your business.</p>
<h3>Will a redesign improve my Google rankings?</h3>
<p>It can, if it fixes real problems such as slow pages, a weak mobile layout or thin content. A redesign that changes URLs without redirects can do the opposite, which is why planning the move matters as much as the new design.</p>
<h3>Can I keep my existing content?</h3>
<p>Yes. Reusing good content keeps costs down and protects the pages that already rank. Most redesigns combine existing text with improvements where pages are thin or out of date.</p>
<h3>How long does a website redesign take?</h3>
<p>A refresh of a small site usually takes one to two weeks once content is agreed. Larger redesigns with new content or features typically take three to six weeks.</p>`,
    sources: [SRC.mobileFirst, SRC.loadTime, SRC.itjw, SRC.redirects, SRC.siteMove],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'fast-website-design-turnaround',
    title: 'Fast Website Design: How Quickly Can You Get a Professional Website?',
    metaTitle: 'Fast Website Design UK: How Quickly Can You Go Live?',
    description: 'How fast can you get a professional website in the UK? Realistic turnaround times for one-page, five-page and larger sites, and how to speed things up.',
    date: '2026-11-30', category: 'Guides', readMins: 7,
    excerpt: 'Realistic timelines for one-page, five-page and ten-page websites — and the simple things that make the biggest difference to launch day.',
    body: `
<p>When you need a website, you usually need it soon — for a launch, a new service or simply because customers keep asking for your web address. Fast website design is possible without sacrificing quality, but realistic timelines depend on the size of the site and, above all, on how quickly content is ready. Here is what to expect.</p>

<h2>Realistic turnaround times</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type of website</th><th>Typical time to launch</th><th>Biggest factor</th></tr></thead>
<tbody>
<tr><td>One-page website</td><td>3–7 days</td><td>Having your text and logo ready</td></tr>
<tr><td>Five-page small business site</td><td>1–2 weeks</td><td>Speed of feedback on the design</td></tr>
<tr><td>Ten-page site with blog or gallery</td><td>2–3 weeks</td><td>Writing content for each page</td></tr>
<tr><td>Online shop</td><td>2–6 weeks</td><td>Product photos and descriptions</td></tr>
<tr><td>Custom web app</td><td>1–3 months+</td><td>Scope and number of features</td></tr>
</tbody></table></div>
<p>These assume content is ready. In our experience, waiting for text and photos is the most common reason small websites take longer than planned.</p>

<h2>Why fast doesn’t have to mean low quality</h2>
<p>Speed comes from process, not shortcuts. A fast web design agency works from a clear brief, uses proven page structures and gets design approval before any building starts. That avoids the slow back-and-forth that drags projects out for months.</p>
<p>Be cautious of the opposite extreme, though. A promise of “live in an hour” usually means an unchanged template. A professional site still needs a design that fits your brand, a mobile layout that is checked on real devices and SEO set up on every page.</p>

<h2>How to get your website live faster</h2>
<ol>
<li><strong>Write your content first.</strong> A paragraph or two per page is enough to start. Your designer can tidy it up.</li>
<li><strong>Gather photos.</strong> Real photos of your work or team are best; good stock photos are fine to start.</li>
<li><strong>Have your logo and colours ready</strong>, ideally as a high-resolution file.</li>
<li><strong>Collect examples</strong> of two or three websites you like, and say why.</li>
<li><strong>Give feedback in one go.</strong> One clear list of changes is quicker than a series of separate messages.</li>
<li><strong>Sort your domain name</strong> early, and make sure you have the login.</li>
</ol>

<h2>Fast websites, fast pages</h2>
<p>“Fast” matters after launch too. Google’s research found that 53% of mobile visits are abandoned if a page takes longer than three seconds to load, and its Core Web Vitals aim for the main content to appear within 2.5 seconds. A quick turnaround is worth little if the finished site is slow. Ask any designer how they test speed — and check their examples in PageSpeed Insights. We explain why in <a href="/blog/website-speed-small-business">why website speed matters for small businesses</a>.</p>

<h2>What happens on launch day</h2>
<ul>
<li>The site is connected to your domain and secured with HTTPS.</li>
<li>Forms are tested so enquiries reach your inbox.</li>
<li>A sitemap is submitted to Google Search Console.</li>
<li>You get logins and a short guide to making simple changes.</li>
</ul>
<p>It usually takes Google days to weeks to discover and list a new site. You can help by linking to it from your Google Business Profile and social profiles.</p>

<h2>Need a website quickly?</h2>
<p>Most of our ${link('affordable web design')} projects go live within one to two weeks of receiving content, and a one-page Starter site can be ready in days. <a href="/get-a-quote">Get a quick quote</a> and tell us your deadline — we will tell you honestly whether we can hit it.</p>

<h2>Frequently asked questions</h2>
<h3>Can I get a website in 24 hours?</h3>
<p>A very simple one-page site can sometimes be turned around in a day or two if every piece of content is ready. For most businesses, allowing a week gives time to check the design, the mobile layout and the contact form properly.</p>
<h3>Does a fast turnaround cost more?</h3>
<p>It shouldn’t for a standard small website. What speeds things up is ready content and quick feedback, not overtime. Rush fees are usually only charged when a larger project has to be squeezed into a fixed date.</p>
<h3>How soon will my new website appear on Google?</h3>
<p>Google needs to discover and crawl your site first. Submitting a sitemap in Search Console and linking to the site from your Google Business Profile and social profiles helps. It can take anywhere from a few days to a few weeks for pages to appear, and longer to rank for competitive searches.</p>
<h3>What should I prepare before contacting a designer?</h3>
<p>A list of the pages you want, a few lines about each service, your logo, some photos and two or three websites you like. With those ready, a designer can give you an accurate quote and timeline straight away.</p>`,
    sources: [SRC.loadTime, SRC.cwv, SRC.mobileFirst, SRC.lbp],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'wordpress-vs-custom-website-small-business',
    title: 'WordPress vs a Custom Website: Which Is Best for a Small Business?',
    metaTitle: 'WordPress vs Custom Website for Small Business (UK)',
    description: 'Should your small business website use WordPress or be custom built? We compare cost, speed, security, editing and SEO to help you choose.',
    date: '2026-11-30', category: 'Comparisons', readMins: 7,
    excerpt: 'WordPress powers a huge share of the web, but it is not always the right choice. A plain-English comparison of cost, speed, security and editing.',
    body: `
<p>WordPress is the most popular way to build a website: W3Techs’ usage statistics show it powering over 40% of all websites. That popularity is a strong reason to consider it — but it is not the only option, and for some small businesses a lightweight custom website is faster, cheaper to run and easier to maintain. Here is how the two compare.</p>

<h2>What is WordPress?</h2>
<p>WordPress is a content management system (CMS): software that lets you log in and edit pages, posts and images without touching code. It is free and open source, with thousands of themes and plugins that add features such as contact forms, booking systems and online shops.</p>

<h2>What is a custom website?</h2>
<p>A custom (or “static”) website is built specifically for your business, often without a database or plugins. Pages are pre-built and served directly, which makes them very fast and leaves little to attack. Content can be edited through a simple editor, or by your designer for a small fee.</p>

<h2>Side-by-side comparison</h2>
<div class="table-wrap"><table>
<thead><tr><th></th><th>WordPress</th><th>Custom website</th></tr></thead>
<tbody>
<tr><td>Editing</td><td>Easy, full dashboard</td><td>Simple editor or via your designer</td></tr>
<tr><td>Speed</td><td>Good if optimised; plugins can slow it down</td><td>Typically very fast out of the box</td></tr>
<tr><td>Security</td><td>Needs regular core, theme and plugin updates</td><td>Very little to update or attack</td></tr>
<tr><td>Hosting</td><td>Needs PHP and a database</td><td>Cheap or free static hosting</td></tr>
<tr><td>Features</td><td>Huge plugin library</td><td>Built as needed</td></tr>
<tr><td>Maintenance</td><td>Ongoing updates required</td><td>Minimal</td></tr>
<tr><td>Best for</td><td>Frequent updates, blogs, many editors</td><td>Brochure sites that change occasionally</td></tr>
</tbody></table></div>

<h2>When WordPress is the right choice</h2>
<ul>
<li>You publish blog posts or news regularly.</li>
<li>Several people need to edit the site.</li>
<li>You need features that exist as reliable plugins, such as events or memberships.</li>
<li>You want the freedom to switch to almost any developer in the future.</li>
</ul>
<p>If that sounds like you, see our <a href="/wordpress-web-design">WordPress web design</a> service.</p>

<h2>When a custom website is the better choice</h2>
<ul>
<li>Your site is mainly a brochure: services, prices, areas and contact details.</li>
<li>You only update content a few times a year.</li>
<li>Speed and low running costs matter more than a full dashboard.</li>
<li>You don’t want to worry about plugin updates and security patches.</li>
</ul>

<h2>Security: the hidden cost of WordPress</h2>
<p>WordPress itself is well maintained, but its popularity makes it a common target, and outdated plugins and themes are a frequent weak point. WordPress.org’s own hardening guide recommends keeping core, plugins and themes updated, using strong passwords and limiting plugins. That is very manageable — but someone needs to do it, which is why many WordPress sites come with a monthly care plan.</p>

<h2>Speed and SEO</h2>
<p>Both options can rank well on Google. What matters is the basics: mobile-friendly layouts, unique titles and descriptions, HTTPS and fast loading. Google’s Core Web Vitals reward pages whose main content appears within 2.5 seconds. Custom sites tend to meet this easily; WordPress sites can too, with a lightweight theme, optimised images and few plugins.</p>

<h2>Cost over three years</h2>
<p>A custom brochure site can often run on very low-cost hosting with little maintenance. WordPress needs PHP hosting and regular updates, either your own time or a care plan. For a small site that rarely changes, the custom route is usually cheaper to run; for a site that changes weekly, WordPress’s editing tools can save more than they cost.</p>

<h2>Our recommendation</h2>
<p>For most small local businesses that just need a fast, professional site that brings in enquiries, a lightweight custom website is the simplest and cheapest option. If you plan to publish often or need specific plugins, choose WordPress. Either way, our ${link('affordable website design')} packages start at £100, and we will recommend the right platform for your business when you <a href="/get-a-quote">request a quote</a>.</p>

<h2>Frequently asked questions</h2>
<h3>Is WordPress free?</h3>
<p>The WordPress software is free, but a website still needs a domain name, hosting, a theme and often premium plugins, plus time or a care plan for updates. Budget for those running costs as well as the build.</p>
<h3>Can I edit a custom website myself?</h3>
<p>Often, yes. Many custom sites include a simple editor for text and images. Others are updated by the designer for a small fee, which suits businesses that change their content only a few times a year.</p>
<h3>Can I move from a custom website to WordPress later?</h3>
<p>Yes. Content can be moved to WordPress when your needs grow. Keep the same page addresses or set up 301 redirects so your Google rankings carry over.</p>
<h3>Which is better for SEO?</h3>
<p>Neither has a built-in advantage. Google ranks pages on relevance, quality and experience. A fast, mobile-friendly site with unique titles and helpful content will do well on either platform.</p>`,
    sources: [SRC.w3techs, SRC.wpSecurity, SRC.cwv, SRC.mobileFirst, SRC.https],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'how-much-does-seo-cost-uk',
    title: 'How Much Does SEO Cost in the UK? Prices, Packages and What You Get',
    metaTitle: 'How Much Does SEO Cost in the UK? 2026 Prices Explained',
    description: 'How much does SEO cost in the UK? Real published prices, monthly SEO packages, local SEO and audit costs, plus how to tell good value from a bad deal.',
    date: '2026-12-20', category: 'Pricing', readMins: 8,
    excerpt: 'Published UK SEO prices range from under £100 to over £5,000 a month. Here is what each price band usually buys, and how to work out what your business should spend.',
    body: `
<p>Ask five SEO companies for a price and you will probably get five very different numbers. One offers “first-page rankings” for £99 a month; another wants £3,000 before they will even talk. Both are selling “SEO”, so it is hard to know which is a bargain and which is a waste of money.</p>
<p>This guide uses published UK prices to show what SEO really costs, what you get at each level, and how a small business can decide what to spend. If you just want a quick answer: <strong>most UK small businesses pay somewhere between a few hundred pounds and around £1,000 a month for ongoing SEO</strong>, with one-off audits and local SEO set-ups costing less.</p>

<h2>What UK SEO companies actually charge</h2>
<p>The most useful UK data we have found comes from Whito, which collected 45 published monthly SEO prices from 16 UK providers’ own pricing pages in June 2026. Across all of them, the <strong>median monthly price was £799</strong>, and the median entry-level tier was £447. The prices fell into three clear groups:</p>
<div class="table-wrap"><table>
<thead><tr><th>Price band</th><th>Monthly cost (ex VAT)</th><th>Who usually sells it</th></tr></thead>
<tbody>
<tr><td>Budget</td><td>£99–£300</td><td>Freelancers and low-cost packages, often limited to reporting and small fixes</td></tr>
<tr><td>Mainstream</td><td>£350–£1,000</td><td>Small agencies and experienced consultants working with local and small businesses</td></tr>
<tr><td>Established agency</td><td>£1,500–£5,000+</td><td>Larger agencies with content, digital PR and technical teams</td></tr>
</tbody></table></div>
<p>Published prices are almost always quoted before VAT, so add 20% if your SEO provider is VAT-registered and you are not.</p>
<p>For a wider view, Ahrefs surveyed 439 SEO providers (mostly outside the UK, priced in US dollars). The most common monthly retainer was $501–$1,000, chosen by about one in five respondents, and the most common hourly rate was $75–$100. The pattern matches the UK data: most professional SEO work sits in the mid hundreds to low thousands per month.</p>

<h2>What SEO costs for different types of work</h2>
<p>Not every business needs a monthly retainer. These are the main ways SEO is sold, with typical UK price ranges based on the published prices above and the quotes we see:</p>
<ul>
<li><strong>One-off SEO audit</strong>: usually from a couple of hundred pounds for a small site to well over £1,000 for a large ecommerce store. You get a prioritised list of problems to fix. See our <a href="/seo-audit-services">SEO audit services</a>.</li>
<li><strong>Local SEO set-up</strong>: a one-off project covering your Google Business Profile, directory listings (citations), reviews process and location pages. It is often the best value for trades and local services. See <a href="/local-seo-services">local SEO services</a>.</li>
<li><strong>Monthly SEO packages</strong>: an ongoing allowance of technical fixes, content and link-earning work, usually in the mainstream £350–£1,000 band for small businesses.</li>
<li><strong>Hourly or day-rate consulting</strong>: useful if you have a developer or marketer in-house and just need expert direction.</li>
<li><strong>Project fees</strong>: for jobs with a clear end, such as a website migration, a content plan or a set of new service pages.</li>
</ul>

<h2>Why SEO prices vary so much</h2>
<p>The price depends far more on the work involved than on the word “SEO”. The biggest factors are:</p>
<ul>
<li><strong>Competition.</strong> Ranking a roofer in a market town is a very different job from ranking a national online shop or a London law firm.</li>
<li><strong>Your starting point.</strong> A slow, outdated website with technical errors needs fixing before content can do its job.</li>
<li><strong>Scope.</strong> One location and five services is a small project. Twenty locations and a 2,000-product catalogue is not.</li>
<li><strong>Content.</strong> Writing good service pages and guides takes time, and it is often the largest part of a monthly SEO budget.</li>
<li><strong>Who does the work.</strong> A senior consultant costs more per hour than a junior, but often achieves more in fewer hours.</li>
</ul>

<h2>What you should get at each price</h2>
<h3>Under £300 a month</h3>
<p>At this level, expect a limited amount of hands-on work: monitoring, a short report, and a few on-page fixes each month. It can suit a sole trader in a quiet local market, especially after a one-off local SEO set-up. Be cautious of anyone promising big results here. There simply are not enough hours in the budget.</p>
<h3>£350 to £1,000 a month</h3>
<p>This is where most small business SEO sits. A good package should include technical fixes, keyword research, improvements to existing pages, a new piece of content or two each month, local SEO work and a clear monthly report using your own Google Search Console data.</p>
<h3>£1,500 a month and above</h3>
<p>Larger budgets pay for more content, digital PR and link-earning campaigns, deeper technical work and dedicated account management. It makes sense for competitive national markets and ecommerce stores with a lot of revenue at stake.</p>

<h2>Red flags: when cheap SEO costs more</h2>
<p>Google’s own guidance on hiring an SEO warns that <strong>no one can guarantee a number-one ranking on Google</strong>. Treat these as warning signs, whatever the price:</p>
<ul>
<li>Guaranteed rankings or “page one in 30 days”.</li>
<li>Hundreds of backlinks for a small monthly fee. Bought links can lead to penalties.</li>
<li>No access to your own Google Search Console, Analytics or Google Business Profile.</li>
<li>Vague reports full of charts but no explanation of the work done.</li>
<li>Long contracts with no clear list of monthly deliverables.</li>
</ul>

<h2>How much should a small business spend on SEO?</h2>
<p>A simple way to set a budget is to work backwards from what a new customer is worth. If a typical job is worth £400 profit and good SEO could bring in five extra jobs a month, that is £2,000 of profit a month. Spending £500 on SEO would be sensible if the work is realistic for your market. If a customer is worth £20, the same budget is much harder to justify.</p>
<p>Also remember that SEO compounds. The pages and links you build keep working after the month you paid for them, unlike paid adverts, which stop the moment you stop paying. That is why most businesses see SEO as a three to six month commitment before judging results.</p>

<h2>Ways to keep SEO costs down</h2>
<ul>
<li><strong>Start with a one-off audit or local SEO set-up</strong> before committing to a monthly retainer.</li>
<li><strong>Fix the basics yourself.</strong> Google’s free SEO Starter Guide covers titles, descriptions and helpful content in plain English.</li>
<li><strong>Write first drafts.</strong> You know your services best. An SEO can then edit and optimise them.</li>
<li><strong>Ask for reviews.</strong> It costs nothing and helps local rankings and conversions.</li>
<li><strong>Build SEO in from the start.</strong> It is much cheaper than fixing a site later. Our <a href="/seo-website-design">SEO website design</a> includes the on-page basics in every package.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>How much does SEO cost per month in the UK?</h3>
<p>Published UK prices range from under £100 to over £5,000 a month, with a median of around £799 across the providers Whito reviewed. Most small businesses pay in the £350 to £1,000 range.</p>
<h3>Is cheap SEO worth it?</h3>
<p>Low-cost SEO can work for a small local business if it is honest about its limits and focuses on the basics, such as your Google Business Profile and on-page fixes. Avoid anything that promises guaranteed rankings or bulk backlinks.</p>
<h3>How much does local SEO cost?</h3>
<p>Local SEO is often sold as a one-off set-up followed by light monthly support. For a single-location business it is usually one of the most affordable forms of SEO, because the competition is limited to your area.</p>
<h3>How long before SEO pays for itself?</h3>
<p>Quick technical and on-page wins can show within weeks, but most small businesses need three to six months of consistent work to see meaningful growth in enquiries.</p>
<p>Want a clear number for your business? Our <a href="/seo-services">SEO services for small businesses</a> start with a free review, and you get a fixed-price plan within 48 hours.</p>`,
    sources: [SRC.whito, SRC.ahrefs, SRC.needSeo, SRC.starter],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'how-to-write-a-website-design-brief',
    title: 'How to Write a Website Design Brief (With a Free Template)',
    metaTitle: 'How to Write a Website Design Brief | Free Template',
    description: 'Learn how to write a website design brief that gets accurate quotes and a better website. Covers goals, pages, budget and content, with a free template to copy.',
    date: '2026-12-20', category: 'Guides', readMins: 8,
    excerpt: 'A good website design brief gets you accurate quotes, fewer surprises and a website that does its job. Here is what to include, with a template you can copy.',
    body: `
<p>The quality of a website often depends on what happens before any design starts. Send a web designer “I need a website, how much?” and you will get a vague quote and a lot of questions. Send a clear <strong>website design brief</strong> and you will get an accurate price, a realistic timeline and a site that fits your business from the first draft.</p>
<p>You don’t need marketing jargon or a 20-page document. A useful brief for a small business fits on one or two pages. Below we explain each section, then give you a template to copy.</p>

<h2>What is a website design brief?</h2>
<p>A website design brief is a short document that explains what your business does, what the website needs to achieve, who it is for and what it should include. It gives every designer you contact the same information, so their quotes can be compared fairly. Later it becomes the checklist you use to judge whether the finished site does what you asked.</p>

<h2>Why a brief saves you money</h2>
<ul>
<li><strong>Accurate quotes.</strong> Designers price the work you need, not a guess with padding for unknowns.</li>
<li><strong>Fewer revisions.</strong> Clear direction means less back-and-forth on the design.</li>
<li><strong>No surprise extras.</strong> Features such as booking, online payments or a blog are agreed up front.</li>
<li><strong>A better result.</strong> The website is built around your goals, not around a template.</li>
</ul>

<h2>What to include in a website design brief</h2>
<h3>1. About your business</h3>
<p>Two or three sentences on what you do, where you work and what makes you different. Include your business name, the areas you cover and how long you have been trading. Avoid slogans. Write it the way you would explain it to a new customer.</p>
<h3>2. The goal of the website</h3>
<p>This is the most important section. What should a visitor do? Common goals are phone calls, quote requests, bookings, online sales or simply building trust before a meeting. Pick one main goal and no more than two secondary ones. If you can, add a number: “ten quote requests a month” is more useful than “more leads”.</p>
<h3>3. Your customers</h3>
<p>Who are they, and what do they need to know before they contact you? A homeowner with a leaking roof wants speed and reassurance. A business choosing an accountant wants expertise and fair fees. Note the questions customers ask you most often. They make excellent website content.</p>
<h3>4. Pages and features</h3>
<p>List the pages you think you need, such as Home, Services (or one page per service), About, Prices, Gallery, Reviews, FAQs and Contact. Then list any features:</p>
<ul>
<li>Contact or quote form</li>
<li>Online booking or appointments</li>
<li>Online shop and payments</li>
<li>Blog or news section</li>
<li>Photo gallery or portfolio</li>
<li>Google Map, opening hours and service areas</li>
<li>Integrations such as email marketing or a booking system you already use</li>
</ul>
<p>Mark each feature as “must have” or “nice to have”. It helps the designer suggest a phased approach if the budget is tight.</p>
<h3>5. Design preferences</h3>
<p>Share your logo, brand colours and fonts if you have them. Then list two or three websites you like and say why, for example “clean and simple”, “great photos” or “easy to find the prices”. Websites you dislike are just as useful. You don’t need to choose a design. You only need to give the designer a direction.</p>
<h3>6. Content: who provides what</h3>
<p>Content is the most common cause of delays. Say whether you will write the text and supply photos, or need help with copywriting, photography or stock images. If you already have a website, say which content can be reused.</p>
<h3>7. Your existing website and SEO</h3>
<p>If you have a current site, include the address and anything that works well, such as pages that bring in enquiries or rank on Google. A redesign should keep or redirect those pages, or you risk losing your rankings. Mention the keywords or services you most want to be found for, and whether you need ongoing <a href="/seo-services">SEO</a> after launch.</p>
<h3>8. Technical requirements</h3>
<p>Do you want to edit the site yourself? Do you already own a domain name or hosting? Do you need cookie consent, accessibility features or specific legal pages? If you are not sure, say so. A good designer will advise you.</p>
<h3>9. Budget</h3>
<p>Many people leave this out, worried they will be overcharged. In practice, a budget range helps designers recommend the right solution instead of quoting for something you can’t afford. For reference, our <a href="/website-design-packages">website design packages</a> start at £100, £250 and £500, and our guide to <a href="/blog/how-much-does-a-website-cost-uk">website costs in the UK</a> covers the wider market.</p>
<h3>10. Timeline</h3>
<p>Give your ideal launch date and any fixed deadlines, such as a business opening, a trade show or a seasonal peak. Most small business websites take one to two weeks once the content is ready. Larger or bespoke projects take longer.</p>

<h2>Free website design brief template</h2>
<p>Copy this into an email or document and fill in each line. Short answers are fine.</p>
<div class="table-wrap"><table>
<thead><tr><th>Section</th><th>Your answer</th></tr></thead>
<tbody>
<tr><td>Business name and what you do</td><td>e.g. Harper Plumbing, domestic plumbing and heating</td></tr>
<tr><td>Areas you cover</td><td>e.g. Ipswich and 15 miles around</td></tr>
<tr><td>Main goal of the website</td><td>e.g. More quote requests and emergency calls</td></tr>
<tr><td>Who your customers are</td><td>e.g. Homeowners and landlords</td></tr>
<tr><td>Top 3 customer questions</td><td>e.g. Price, availability, Gas Safe registration</td></tr>
<tr><td>Pages needed</td><td>e.g. Home, Services, Boilers, Bathrooms, Reviews, Contact</td></tr>
<tr><td>Must-have features</td><td>e.g. Quote form, click-to-call, reviews</td></tr>
<tr><td>Nice-to-have features</td><td>e.g. Online booking</td></tr>
<tr><td>Logo, colours and fonts</td><td>e.g. Logo attached, navy and orange</td></tr>
<tr><td>Websites you like (and why)</td><td>Two or three links with a short reason</td></tr>
<tr><td>Content: who writes it, photos</td><td>e.g. I need help with the text, I have photos</td></tr>
<tr><td>Existing website and domain</td><td>Website address, domain provider</td></tr>
<tr><td>Keywords to be found for</td><td>e.g. plumber Ipswich, boiler repair Ipswich</td></tr>
<tr><td>Do you want to edit the site?</td><td>Yes / No / Not sure</td></tr>
<tr><td>Budget range</td><td>e.g. £250–£500</td></tr>
<tr><td>Ideal launch date</td><td>Date and any fixed deadlines</td></tr>
</tbody></table></div>

<h2>Common mistakes to avoid</h2>
<ul>
<li><strong>Describing the design instead of the problem.</strong> “I want a big slider” matters less than “customers can’t find our prices”.</li>
<li><strong>Listing every possible feature.</strong> Each extra adds cost and complexity. Start with what drives enquiries.</li>
<li><strong>Forgetting mobile.</strong> Most local searches happen on phones, so tell your designer how customers will use the site on the move.</li>
<li><strong>Ignoring your current rankings.</strong> If an old page brings in work, make sure the new site keeps it or redirects it.</li>
<li><strong>No decision-maker.</strong> Agree who signs off the design, so feedback doesn’t arrive from five directions.</li>
</ul>

<h2>Skip the blank page: preview your website first</h2>
<p>Not sure what you want yet? Our free <a href="/affordable-website-design-generator">website design generator</a> lets you enter your business details, choose from five templates and preview a website in under a minute. Your preview link works as a ready-made visual brief: send it with your order and we can see exactly what you have in mind.</p>

<h2>Frequently asked questions</h2>
<h3>How long should a website design brief be?</h3>
<p>For a small business website, one or two pages is enough. Larger or bespoke projects may need more detail on features, integrations and content.</p>
<h3>Do I need a brief for a cheap website?</h3>
<p>Yes. Even a £100 one-page website benefits from a short brief. It means the designer gets your services, contact details and goal right the first time.</p>
<h3>What if I don’t know what pages I need?</h3>
<p>List your services and the questions customers ask, and your designer can suggest a page structure. A page per main service is usually best for SEO.</p>
<h3>Should I send the same brief to several designers?</h3>
<p>Yes. A consistent brief is the best way to compare quotes fairly. Ask each designer to confirm what is included and what would cost extra.</p>
<p>Ready to send your brief? <a href="/get-a-quote">Get a quick quote</a> and we will reply with a fixed price within 48 hours.</p>`,
    sources: [SRC.mobileFirst, SRC.redirects, SRC.wcag, SRC.pecr],
  },
];
