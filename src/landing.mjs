// SEO landing pages: city pages + specialist service pages.
// Each page has unique copy built around its own keyword cluster.
import { PORTFOLIO } from './portfolio.mjs';
import { workCard } from './case-study.mjs';
import { blogRelatedHtml } from './blog-page.mjs';
import { SEO_PAGES } from './landing-seo.mjs';
import { DESIGN_PAGES, INDUSTRY_PAGES } from './landing-design.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

const ICON = {
  design: '<rect x="6" y="10" width="52" height="40" rx="6"/><line x1="6" y1="20" x2="58" y2="20"/><rect x="13" y="27" width="18" height="16" rx="3"/><line x1="37" y1="29" x2="51" y2="29"/><line x1="37" y1="35" x2="47" y2="35"/><line x1="37" y1="41" x2="50" y2="41"/>',
  code: '<polyline points="22 18 8 32 22 46"/><polyline points="42 18 56 32 42 46"/><line x1="36" y1="12" x2="28" y2="52"/>',
  shop: '<path d="M12 22h40l-4 32H16z"/><path d="M23 22v-4a9 9 0 0 1 18 0v4"/><circle cx="25" cy="32" r="2"/><circle cx="39" cy="32" r="2"/>',
  ux: '<circle cx="32" cy="32" r="24"/><path d="M26 22l18 9-8 3-3 8z"/>',
  seo: '<circle cx="28" cy="28" r="18"/><line x1="41" y1="41" x2="56" y2="56"/><polyline points="18 34 24 27 29 31 37 21"/>',
  care: '<path d="M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14z"/><polyline points="20 32 27 32 30 25 35 39 38 32 44 32"/>',
  bolt: '<path d="M36 6 14 36h16l-4 22 24-32H34z"/>',
  pin: '<path d="M32 58S12 38 12 24a20 20 0 0 1 40 0c0 14-20 34-20 34z"/><circle cx="32" cy="24" r="7"/>',
  refresh: '<path d="M52 20A22 22 0 0 0 12 26"/><polyline points="52 8 52 20 40 20"/><path d="M12 44a22 22 0 0 0 40-6"/><polyline points="12 56 12 44 24 44"/>',
  chart: '<line x1="10" y1="54" x2="54" y2="54"/><rect x="14" y="34" width="8" height="20"/><rect x="28" y="22" width="8" height="32"/><rect x="42" y="12" width="8" height="42"/>',
  pound: '<path d="M40 14a10 10 0 0 0-18 6v30M16 34h20M14 50h34"/>',
  plug: '<path d="M24 8v12M40 8v12M16 20h32v10a16 16 0 0 1-32 0zM32 46v12"/>',
};
const icon = (k) => `<svg class="svc__icon icon-draw" viewBox="0 0 64 64" fill="none" stroke="url(#ig)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ICON.design}</svg>`;

const PROCESS = [
  ['Discover', 'Week 1', 'A strategy workshop, competitor review and keyword research so the new site is built around how your customers actually search.'],
  ['Design', 'Weeks 2–3', 'Wireframes and high-fidelity designs with real copy. You review a clickable prototype before development starts.'],
  ['Build', 'Weeks 3–6', 'Hand-coded, mobile-first development with on-page SEO, schema markup and a CMS your team can edit.'],
  ['Launch & grow', 'Week 6+', 'Speed testing, redirects, analytics and Search Console set-up — then ongoing support to keep you climbing.'],
];

export const LANDING = [
  /* =========================== LOCATIONS =========================== */
  {
    route: '/web-design-london', slug: 'london', kind: 'city', city: 'London', crumb: 'Web Design London', parent: ['Locations', '/locations'],
    title: 'Web Design London | London Web Design Agency | The Fast Designs',
    description: 'Web design London businesses rely on. The Fast Designs is a London web design agency creating fast, SEO-ready websites, Shopify stores and custom web development.',
    eyebrow: 'Web design agency London',
    h1: 'Web design London <em>businesses grow with.</em>',
    lead: 'The Fast Designs is a London web design agency for companies that want more than a pretty homepage. We design, build and optimise fast, search-friendly websites that win enquiries in one of the most competitive markets in the world.',
    stats: [['From £100', 'websites'], ['48h', 'quote turnaround'], ['4–8 wks', 'typical project timeline']],
    introTitle: 'A London web design agency without the London overheads',
    intro: [
      'London buyers compare you with a dozen competitors before they ever pick up the phone. Your website has seconds to prove you are the safer, smarter choice — and it has to do that on a phone, on the Tube, on a patchy 4G connection. That is exactly the problem our web design London team solves.',
      'We work with startups in Shoreditch, professional services firms in the City, hospitality brands in Soho and growing retailers across Greater London. Because we run lean, remote-first sprints, you get the craft of a top London web design agency with fixed prices and a senior team that answers within a day.',
    ],
    servicesTitle: 'Web design and web development for London companies',
    services: [
      ['design', 'Bespoke website design', 'Custom layouts and brand-led art direction designed around one goal: turning London visitors into enquiries and sales.'],
      ['code', 'Web development agency London teams trust', 'Fast, secure builds in Next.js, WordPress, Webflow or Shopify, written by senior developers and fully documented.'],
      ['shop', 'E-commerce for London retailers', 'Shopify and WooCommerce stores with click-and-collect, local delivery zones and one-tap checkout.'],
      ['seo', 'Local SEO for London searches', 'Location pages, Google Business Profile optimisation and schema markup so you show up for searches near your customers.'],
      ['refresh', 'Website redesigns', 'Modernise an outdated site without losing the rankings you have already earned — every URL is mapped and redirected.'],
      ['care', 'Care plans & growth sprints', 'Hosting, updates, monitoring and a monthly allowance of design and development time to keep improving.'],
    ],
    workTitle: 'Recent web design and development projects',
    workText: 'A selection of websites, e-commerce stores and platforms our team has designed and built.',
    answer: 'Web design in London typically costs more than elsewhere in the UK because of agency overheads. The Fast Designs works remotely with London businesses, offering fixed-price websites from £100 and bespoke projects quoted after a free call, with the same quality and local SEO focus as a London agency.',
    sections: [
      { eyebrow: 'Website designers in London', title: 'Bespoke and affordable website design for London businesses', html: [
        'London businesses come to us for two reasons: bespoke website design that holds its own against well-funded competitors, and affordable website design in London that does not carry Zone 1 overheads. We offer both — <a href="/bespoke-website-design">bespoke website design</a> for brands that need to stand out, and fixed <a href="/website-design-packages">website design packages</a> for start-ups and sole traders.',
        'Every London website we build is responsive, fast on mobile networks and structured for local search, with WordPress website design, Shopify stores and custom builds available. Need visibility as well? See our <a href="/local-seo-services">local SEO services</a>.',
      ] },
    ],
    work: ['harbour-lights', 'oakwood-estates', 'hartley-cole', 'bloom-hair'],
    areas: { title: 'Web design near you, anywhere in London', text: 'From the City to the suburbs, we work with businesses across all 32 boroughs. Whether you are in Zone 1 or the outskirts, you get the same senior team, the same fixed price and the same fast turnaround.', list: ['Shoreditch', 'Canary Wharf', 'The City', 'Soho', 'Camden', 'Islington', 'Hackney', 'Kensington', 'Clapham', 'Richmond', 'Croydon', 'Stratford', 'Wimbledon', 'King’s Cross'] },
    whyTitle: 'Why London businesses choose The Fast Designs',
    why: [
      ['Built for a competitive market', 'We research your London competitors and design a site that clearly out-positions them on clarity, trust and speed.'],
      ['Senior people only', 'The designers and developers on your first call are the ones who build your website — no hand-offs to juniors.'],
      ['Fixed, transparent pricing', 'Itemised proposals in pounds sterling. No day rates that spiral, no surprise invoices.'],
      ['Measured by results', 'Analytics, conversion tracking and Search Console are set up before launch so you can see the return.'],
    ],
    faqs: [
      ['How much does web design cost in London?', 'Websites start from just £100 for a one-page site, £250 for a small business website and £500 for a larger custom website. Online stores start from £350. Every project gets a fixed, itemised quote before work starts.'],
      ['Are you a London-based web design agency?', 'We are a UK web design agency that works with London businesses. Projects run over video calls, shared design files and live preview links, which keeps our pricing well below typical central-London agency rates.'],
      ['Do you also offer web development in London?', 'Yes. As a full-service web development agency, London clients come to us for custom web applications, integrations, Shopify development and WordPress builds, not just design.'],
      ['How long does a website take?', 'Most marketing websites launch in four to eight weeks. E-commerce stores and custom platforms typically take eight to fourteen weeks.'],
    ],
    ctaTitle: 'Looking for web design in London?', ctaText: 'Tell us about your business and get a fixed-price proposal within 48 hours.',
  },
  {
    route: '/web-design-manchester', slug: 'manchester', kind: 'city', city: 'Manchester', crumb: 'Web Design Manchester', parent: ['Locations', '/locations'],
    title: 'Web Design Manchester | Web Design Company | The Fast Designs',
    description: 'Web design Manchester firms can count on. A web design company Manchester businesses use for fast, SEO-friendly websites, e-commerce and redesigns. Free quote.',
    eyebrow: 'Web design company Manchester',
    h1: 'Web design Manchester, <em>built to perform.</em>',
    lead: 'The Fast Designs is the web design company Manchester businesses hire when they want a website that pulls its weight — quick to load, easy to find on Google and designed to turn visitors into customers.',
    stats: [['From £100', 'websites'], ['Mobile-first', 'every build'], ['48h', 'proposal turnaround']],
    introTitle: 'A web design company Manchester can rely on',
    intro: [
      'Manchester moves quickly. From the tech scale-ups of the Northern Quarter to the creative studios at MediaCityUK and the professional firms in Spinningfields, the city rewards businesses that look sharp and act fast online. Our web design Manchester service is built for exactly that pace.',
      'We start with your customers, your competitors and the searches that matter, then design and develop a site that loads in under a second and makes it effortless to get in touch, book or buy. One senior team, one fixed price, no hand-offs.',
    ],
    servicesTitle: 'What our Manchester web design service includes',
    services: [
      ['design', 'Conversion-focused web design', 'Clear messaging, strong calls to action and layouts tested on real devices before launch.'],
      ['code', 'Web development', 'WordPress, Webflow, Shopify or custom code — whichever gives your team the most control at the lowest running cost.'],
      ['seo', 'Local SEO for Greater Manchester', 'Service and location pages, schema markup and Google Business Profile tuning to win local searches.'],
      ['shop', 'E-commerce websites', 'Online stores for Manchester brands with fast checkout, subscriptions and stock syncing.'],
      ['refresh', 'Website redesign service', 'Replace a slow, dated website with a modern one while protecting your existing rankings.'],
      ['chart', 'Analytics & CRO', 'GA4, heatmaps and A/B tests that show what is working and what to improve next.'],
    ],
    workTitle: 'Websites our team has designed and built',
    workText: 'Projects across hospitality, healthcare, construction and retail.',
    answer: 'The Fast Designs is a web design company working with Manchester businesses remotely, offering fixed-price small business websites from £100, bespoke website design and ecommerce stores, with local SEO built in for Manchester searches.',
    sections: [
      { eyebrow: 'Manchester website design company', title: 'A website designer for Manchester businesses', html: [
        'Whether you are in the Northern Quarter, Salford Quays or Stockport, our Manchester website design service gives you a senior website designer, fixed pricing and a fast turnaround. We design bespoke websites for ambitious Manchester brands and affordable websites for local trades and independents.',
        'Selling online? Our <a href="/ecommerce-web-design">ecommerce website design</a> service builds Shopify and WooCommerce stores for Manchester retailers, and our <a href="/local-seo-services">local SEO</a> helps you compete in Greater Manchester searches.',
      ] },
    ],
    work: ['ledger-co', 'fox-and-hound', 'precision-autos', 'sparkle-shine'],
    areas: { title: 'Web design near you across Greater Manchester', text: 'We work with businesses right across the city region — from the city centre to the surrounding towns.', list: ['Northern Quarter', 'Spinningfields', 'Ancoats', 'MediaCityUK', 'Salford', 'Didsbury', 'Chorlton', 'Altrincham', 'Stockport', 'Trafford', 'Bolton', 'Oldham'] },
    whyTitle: 'Why Manchester businesses work with us',
    why: [
      ['Straight-talking advice', 'Honest recommendations on platforms and budgets — we will tell you if you need less than you think.'],
      ['Speed as standard', 'Every site we launch targets green Core Web Vitals, which helps both rankings and conversions.'],
      ['Easy to manage', 'You get a simple CMS and a recorded walkthrough so your team can update pages without us.'],
      ['Support after launch', 'Optional care plans cover hosting, updates and monthly improvements.'],
    ],
    faqs: [
      ['How much does a website cost in Manchester?', 'Websites start from £100, small business websites from £250, larger marketing sites from £500 and online stores from £350. You receive a fixed price before any work begins.'],
      ['Do you meet Manchester clients in person?', 'Our projects run remotely over video calls, shared design files and live preview links. It keeps the process fast and the price lower, and our Manchester clients get the same senior attention as any local studio.'],
      ['Can you redesign my existing website?', 'Yes. We audit your current site, keep what works, map every URL and set up redirects so you keep your Google rankings.'],
      ['Do you write the website content?', 'We can. Our SEO copywriting is written around the searches your Manchester customers actually use.'],
    ],
    ctaTitle: 'Need a web design company in Manchester?', ctaText: 'Get a free, no-obligation proposal for your new website within 48 hours.',
  },
  {
    route: '/web-design-birmingham', slug: 'birmingham', kind: 'city', city: 'Birmingham', crumb: 'Web Design Birmingham', parent: ['Locations', '/locations'],
    title: 'Web Design Birmingham | Websites That Rank | The Fast Designs',
    description: 'Web design Birmingham businesses choose for fast, mobile-first websites that rank on Google and convert. Custom design, e-commerce and redesigns at fixed prices.',
    eyebrow: 'Web design Birmingham',
    h1: 'Web design Birmingham <em>businesses are proud of.</em>',
    lead: 'From the Jewellery Quarter to Solihull, The Fast Designs helps Birmingham businesses replace tired websites with fast, modern ones that rank higher and bring in better enquiries.',
    stats: [['From £250', 'small business websites'], ['SEO-ready', 'from day one'], ['48h', 'free quote']],
    introTitle: 'Websites designed for the way Birmingham buys',
    intro: [
      'Birmingham is home to thousands of ambitious independent businesses — manufacturers, trades, clinics, restaurants and professional services firms competing for the same local searches. Our web design Birmingham service gives you a website that makes the decision easy: clear services, real proof and a simple way to get in touch.',
      'We design every page mobile-first, write copy around the terms your customers search for, and build on platforms you can update yourself. The result is a website that keeps working for you long after launch day.',
    ],
    servicesTitle: 'Web design services for Birmingham and the West Midlands',
    services: [
      ['design', 'Custom website design', 'No templates — a design built around your brand, your services and your customers.'],
      ['pin', 'Local search visibility', 'Location pages, reviews integration and Google Business Profile optimisation for “near me” searches.'],
      ['shop', 'Online shops', 'E-commerce for West Midlands retailers and makers, with secure payments and easy product management.'],
      ['code', 'Bookings & integrations', 'Online booking, quote calculators, CRM and email marketing connected to your website.'],
      ['refresh', 'Redesigns', 'Bring an outdated site up to modern standards without losing traffic.'],
      ['care', 'Hosting & maintenance', 'Fast, secure hosting with backups, updates and monitoring handled for you.'],
    ],
    workTitle: 'Recent projects from our web design team',
    workText: 'Websites for trades, clinics, hospitality and retail.',
    answer: 'The Fast Designs offers website design in Birmingham and the West Midlands remotely: fixed-price small business websites from £100, ecommerce website design and bespoke builds, all with on-page and local SEO included.',
    sections: [
      { eyebrow: 'Website design in Birmingham', title: 'Website design for Birmingham and the West Midlands', html: [
        'From the Jewellery Quarter to Solihull, Wolverhampton and Coventry, we design websites for businesses across Birmingham and the West Midlands. Choose an affordable package for a trade or local service, a bespoke design for a growing brand, or an ecommerce website for Birmingham retailers.',
        'Every website includes the SEO foundations to compete locally, and our <a href="/local-seo-services">local SEO services</a> can take you further in competitive Birmingham searches.',
      ] },
    ],
    work: ['swiftmove-removals', 'ashby-building', 'brightsmile-dental', 'crumb-and-crust'],
    areas: { title: 'Web design near you in the West Midlands', text: 'We work with businesses throughout Birmingham and the surrounding towns.', list: ['City Centre', 'Jewellery Quarter', 'Digbeth', 'Brindleyplace', 'Colmore Business District', 'Edgbaston', 'Harborne', 'Moseley', 'Solihull', 'Sutton Coldfield', 'Wolverhampton', 'Coventry'] },
    whyTitle: 'Why Birmingham businesses choose our team',
    why: [
      ['Fixed prices in pounds', 'A clear, itemised quote before we start — no hourly billing.'],
      ['Fast turnaround', 'Most websites go live within four to eight weeks.'],
      ['Built to rank', 'Technical SEO, schema and speed optimisation are included as standard.'],
      ['Real support', 'You can always reach the people who built your website.'],
    ],
    faqs: [
      ['How much is a new website in Birmingham?', 'Websites for small businesses start from £250, or £100 for a one-page site. Larger sites with more pages start from £500, and online shops from £350.'],
      ['Will my new website work well on mobile?', 'Yes. Every site is designed mobile-first and tested on real phones and tablets before launch.'],
      ['Can you help with Google rankings?', 'SEO foundations are built into every project, and we offer ongoing local SEO for businesses that want to grow further.'],
      ['Do you work with businesses outside Birmingham?', 'Yes — we work with companies right across the West Midlands and the whole of the UK.'],
    ],
    ctaTitle: 'Ready for a better website in Birmingham?', ctaText: 'Share a few details and we will send a fixed-price proposal within 48 hours.',
  },
  {
    route: '/web-design-suffolk', slug: 'suffolk', kind: 'city', city: 'Suffolk', crumb: 'Web Design Suffolk', parent: ['Locations', '/locations'],
    title: 'Web Design Suffolk | Affordable Websites | The Fast Designs',
    description: 'Web design Suffolk businesses trust in Ipswich, Bury St Edmunds, Felixstowe and beyond. Fast, affordable, SEO-ready websites and online shops with fixed prices.',
    eyebrow: 'Web design Suffolk',
    h1: 'Web design Suffolk <em>businesses can rely on.</em>',
    lead: 'Professional, affordable websites for Suffolk businesses — from Ipswich and Bury St Edmunds to the coast. Designed to look great, load fast and help local customers find you on Google.',
    stats: [['From £100', 'affordable websites'], ['1–2 wks', 'typical launch time'], ['Free', 'quick quote']],
    introTitle: 'Websites that help Suffolk customers find you',
    intro: [
      'Whether you run a holiday let in Southwold, a trade business in Ipswich, a shop in Bury St Edmunds or a growing B2B company near Felixstowe, most of your customers will meet you online first. Our web design Suffolk service makes sure that first impression is a good one.',
      'We keep things simple: a clear plan, a fixed price, a beautifully designed website and a CMS you can update yourself. Every site is built for speed and local search, so customers searching nearby can actually find you.',
      'Suffolk is a county of small towns, villages and a busy coastline, which means people search by place: “electrician Woodbridge”, “cafe Southwold”, “website designers Suffolk”. We plan every website around the towns you actually serve, with clear service pages, location wording that reads naturally and a Google Business Profile that points to the right page.',
    ],
    towns: {
      title: 'Website design across Suffolk’s towns',
      text: 'We work remotely with businesses across the county, so you get the same fixed prices and fast turnaround wherever you are based.',
      list: [
        ['Web design Ipswich', 'Suffolk’s county town has the most competition for local searches. We build service-led websites that help Ipswich trades, clinics and professional firms stand out.', '/web-design-ipswich'],
        ['Web design Bury St Edmunds', 'From independent shops in the town centre to hospitality and leisure businesses, we design websites that show off what makes your business worth the trip.'],
        ['Web design Felixstowe', 'Logistics, port-related firms and coastal businesses need clear, fast websites that work for customers in the UK and beyond.'],
        ['Web design Lowestoft', 'Websites for trades, tourism and growing local businesses on the north Suffolk coast, built to be found by customers searching nearby.'],
        ['Woodbridge & the coast', 'Holiday lets, cafés, galleries and boutiques in Woodbridge, Aldeburgh and Southwold rely on great photos and simple booking or enquiry options.'],
        ['Sudbury, Stowmarket & Newmarket', 'Affordable websites for market-town businesses that want to reach customers across Suffolk and into Essex and Cambridgeshire.'],
      ],
    },
    servicesTitle: 'Our Suffolk web design services',
    services: [
      ['design', 'Small business websites', 'Professional websites that explain what you do, build trust and make it easy to get in touch.'],
      ['pin', 'Local SEO', 'Pages and markup that help you appear in searches across Suffolk and East Anglia.'],
      ['shop', 'Online shops', 'Sell your products online with Shopify or WooCommerce and simple stock management.'],
      ['ux', 'Holiday & hospitality sites', 'Booking-ready websites for cottages, B&Bs, pubs and restaurants.'],
      ['refresh', 'Website redesigns', 'Refresh an older website so it works on mobile and loads quickly.'],
      ['care', 'Care plans', 'Hosting, security and updates looked after for a simple monthly fee.'],
    ],
    workTitle: 'Examples of our website design work',
    workText: 'Hospitality, retail and local service websites.',
    answer: 'The Fast Designs offers website design in Suffolk, including Ipswich, Bury St Edmunds, Felixstowe and Lowestoft, with fixed-price websites from £100 and local SEO built in so Suffolk customers can find you.',
    work: ['willow-barn', 'hillside-farm-shop', 'cove-cottages', 'copper-kettle'],
    areas: { title: 'Web design near you across Suffolk', text: 'We work with businesses in every corner of the county.', list: ['Ipswich', 'Bury St Edmunds', 'Lowestoft', 'Felixstowe', 'Sudbury', 'Woodbridge', 'Newmarket', 'Stowmarket', 'Haverhill', 'Aldeburgh', 'Southwold', 'Framlingham'] },
    whyTitle: 'Why Suffolk businesses choose The Fast Designs',
    why: [
      ['Affordable, fixed pricing', 'Websites from £100 and small business websites from £250, with no hidden extras.'],
      ['Easy to update', 'Change text, photos and opening hours yourself in minutes.'],
      ['Found on Google', 'Local SEO and fast loading are built in from day one.'],
      ['Friendly support', 'Clear advice in plain English, before and after launch.'],
    ],
    faqs: [
      ['How much does a website cost in Suffolk?', 'Our websites start from £100, small business websites from £250, larger websites from £500 and online shops from £350 — all with fixed, itemised quotes.'],
      ['Can I update the website myself?', 'Yes. We build on easy-to-use content management systems and record a short walkthrough video for your team.'],
      ['Do you help with Google Business Profile?', 'Yes. We set up or optimise your profile and connect it to your new website to improve local visibility.'],
      ['How long until my website is live?', 'Most Suffolk small business websites launch within one to two weeks of receiving your content. Larger sites and online shops take a little longer.'],
      ['Do you have an office in Suffolk?', 'We work remotely, which keeps our prices low. Everything runs smoothly by email, video call and live preview links, so you can review your website from anywhere in the county.'],
      ['Can you help my business rank in specific Suffolk towns?', 'Yes. We write clear service and location wording for the towns you cover, set up page titles and descriptions for each page, and connect your Google Business Profile to the right page.'],
      ['Who are your website designers in Suffolk?', 'Your website is designed and built by a senior designer from our UK team — the same person you speak to throughout the project.'],
    ],
    ctaTitle: 'Want a new website for your Suffolk business?', ctaText: 'Get a free quote and a clear plan within 48 hours.',
  },

  {
    route: '/web-design-ipswich', slug: 'ipswich', kind: 'city', city: 'Ipswich', crumb: 'Web Design Ipswich', parent: ['Locations', '/locations'],
    title: 'Web Design Ipswich | Affordable Websites from £100',
    description: 'Affordable web design Ipswich businesses can rely on. Fast, mobile-friendly, SEO-ready websites from £100 with fixed prices. Get a quick quote today.',
    eyebrow: 'Web design Ipswich',
    h1: 'Web design Ipswich <em>businesses can afford.</em>',
    lead: 'Professional, mobile-friendly websites for Ipswich businesses at fixed prices from £100. Built to load fast and help local customers find you on Google.',
    stats: [['From £100', 'fixed-price websites'], ['1–2 wks', 'typical launch time'], ['Free', 'quick quote']],
    introTitle: 'A website designer for Ipswich businesses',
    intro: [
      'Ipswich is Suffolk’s busiest market for local services, which means more competition on Google. When someone searches for a plumber, accountant, salon or café in Ipswich, the businesses with clear, fast websites and well-structured service pages are the ones that get the call.',
      'Our web design Ipswich service gives you exactly that: a professional website designed by a real person, with a page for each service, the right local wording and the SEO basics set up from day one. We work remotely, which keeps prices low, and you review everything on a private preview link before launch.',
      'Whether you need a one-page site to get online this week or a ten-page website to rank for every service you offer, you get a fixed price up front and a website you fully own.',
    ],
    servicesTitle: 'Our Ipswich web design services',
    services: [
      ['design', 'Small business websites', 'Clean, credible websites for Ipswich trades, clinics, shops and professional services.'],
      ['pin', 'Local SEO set-up', 'Page titles, descriptions and location wording that help you appear in Ipswich searches.'],
      ['bolt', 'Fast, mobile-first build', 'Lightweight pages that load quickly on any phone, even on a slow connection.'],
      ['shop', 'Online shops', 'Sell products online with a simple, affordable e-commerce website.'],
      ['refresh', 'Website redesigns', 'Bring an older Ipswich business website up to date without losing your rankings.'],
      ['ux', 'Easy to update', 'Change text and photos yourself, or ask us for quick, low-cost edits.'],
    ],
    workTitle: 'Examples of our website design work',
    workText: 'Concept websites for the kinds of local service businesses we build for.',
    answer: 'The Fast Designs offers website design in Ipswich, Suffolk, with fixed-price packages from £100 (one page), £250 (up to five pages) and £500 (up to ten pages), local SEO built in and most sites live within one to two weeks.',
    work: ['flowfix-plumbing', 'ledger-co', 'bloom-hair', 'crumb-and-crust'],
    areas: { title: 'Covering Ipswich and nearby', text: 'We work with businesses right across Ipswich and the surrounding area.', list: ['Ipswich town centre', 'Ipswich Waterfront', 'Kesgrave', 'Martlesham', 'Rushmere St Andrew', 'Pinewood', 'Whitton', 'Woodbridge', 'Felixstowe', 'Needham Market', 'Hadleigh', 'Stowmarket'] },
    whyTitle: 'Why Ipswich businesses choose The Fast Designs',
    why: [
      ['Fixed, affordable prices', 'Websites from £100, five-page sites from £250 and ten-page sites from £500.'],
      ['Senior designers only', 'The person you speak to is the person who designs and builds your site.'],
      ['Built to be found', 'Mobile-first, fast and SEO-ready, so Ipswich customers can find you.'],
      ['You own everything', 'Your domain, content and website belong to you — no lock-in.'],
    ],
    pricing: { title: 'Ipswich website design packages', text: 'Simple fixed prices. Domain names and hosting can be added at cost if you need them.', pkgs: [
      ['Starter', 'A one-page website to get online fast.', 'From £100', ['1-page responsive website', 'Contact form or click-to-email', 'Mobile-friendly design', 'Basic SEO set-up'], false],
      ['Standard', 'Our most popular small business website.', 'From £250', ['Up to 5 pages', 'Contact form & Google Map', 'On-page SEO for every page', 'Social media links'], true],
      ['Premium', 'More pages to rank for every service.', 'From £500', ['Up to 10 pages', 'Blog, news or gallery', 'Google Analytics & Search Console', 'Easy editing & training'], false],
    ] },
    faqs: [
      ['How much does a website cost in Ipswich?', 'Our websites start at £100 for a one-page site, £250 for up to five pages and £500 for up to ten pages, with fixed, itemised prices.'],
      ['Do you meet clients in Ipswich?', 'We work remotely, which keeps our prices low. Projects run smoothly by email, video call and private preview links.'],
      ['How long does it take to build a website?', 'Most Ipswich small business websites go live within one to two weeks of receiving your content.'],
      ['Will my website show up on Google in Ipswich?', 'Every website includes the SEO basics, including page titles, descriptions, a sitemap and local wording. We also advise on connecting your Google Business Profile.'],
    ],
    ctaTitle: 'Need a website for your Ipswich business?', ctaText: 'Get a quick, fixed-price quote within 48 hours.',
  },

  /* =========================== SERVICES =========================== */
  {
    route: '/web-development', slug: 'webdev', kind: 'service', crumb: 'Web Development', parent: ['Services', '/services'], serviceType: 'Web development',
    title: 'Web Development Agency UK & Custom Web Development Services',
    description: 'A UK web development agency delivering custom web development services: fast websites, web apps, APIs and integrations built by a senior web development company.',
    eyebrow: 'Web development agency UK',
    h1: 'The web development agency for <em>products that scale.</em>',
    lead: 'The Fast Designs is a web development agency UK businesses hire to build fast, secure, maintainable websites and web applications — from marketing sites to customer portals, dashboards and integrations.',
    stats: [['100%', 'code you own'], ['From £500', 'marketing websites'], ['From £1,500', 'web applications']],
    introTitle: 'Custom web development services, built properly',
    intro: [
      'Off-the-shelf themes and page builders are fine until they are not — until the site slows down, the plugins clash, or you need a feature nobody has built. Our custom web development services give you clean, documented code designed around your business, not the other way round.',
      'As a custom web development agency we work across Next.js, React, Astro, Node.js, WordPress and headless CMS platforms. We choose the stack that gives you the best balance of speed, flexibility and running cost — and you own every line of code.',
    ],
    servicesTitle: 'Web development services we offer',
    services: [
      ['code', 'Custom websites', 'High-performance marketing sites in Next.js or Astro with a headless CMS your team will love.'],
      ['ux', 'Web applications', 'Customer portals, dashboards and internal tools with secure authentication and role-based access.'],
      ['plug', 'APIs & integrations', 'Connect your website to CRMs, ERPs, payment providers, booking systems and marketing tools.'],
      ['shop', 'E-commerce development', 'Shopify, headless commerce and WooCommerce builds for fast, reliable online stores.'],
      ['bolt', 'Performance engineering', 'Core Web Vitals fixes, edge caching and image pipelines that make slow sites fast.'],
      ['care', 'Ongoing development', 'Retained development time for new features, A/B tests and improvements every month.'],
    ],
    workTitle: 'Web development projects',
    workText: 'Platforms, dashboards and high-traffic websites developed by our team.',
    answer: 'Web development is the technical build of a website or web application: the code, content management system, databases, integrations and hosting that make it work. Website design and development go hand in hand — design decides how it looks and works for users, development makes it fast, secure and reliable.',
    sections: [
      { eyebrow: 'Design & development', title: 'Website design and development services in one team', html: [
        'Splitting website design and website development between two suppliers often leads to compromises: designs that are hard to build, or builds that do not match the design. We do both, so the website design and development process is one continuous conversation — from wireframes to code to launch.',
        'Our web development services cover marketing websites, ecommerce stores, customer portals, booking systems, calculators and integrations with CRMs, accounting software and APIs. We build with modern, well-supported technology such as Next.js, WordPress, Shopify and Webflow.',
      ] },
      { eyebrow: 'Quality', title: 'What every development project includes', list: [
        'Responsive, accessible front-end code tested across devices and browsers.',
        'Performance budgets for fast Core Web Vitals.',
        'Technical SEO: semantic HTML, schema, sitemaps and redirects.',
        'Security best practice, backups and documented handover.',
        'Analytics and Search Console set-up at launch.',
      ] },
    ],
    work: ['ledger-co', 'oakwood-estates', 'pawfect-grooming', 'clutch-driving'],
    whyTitle: 'Why choose our web development company',
    why: [
      ['Senior engineers', 'Experienced developers who write tested, documented, maintainable code.'],
      ['Modern, proven stack', 'TypeScript, Next.js, Astro, Node.js and edge hosting — no legacy lock-in.'],
      ['Security first', 'OWASP best practices, dependency monitoring and automated backups.'],
      ['You own everything', 'Full access to your code repository, hosting and accounts from day one.'],
    ],
    pricing: { title: 'Web development pricing', text: 'Every project is quoted at a fixed price. These are typical starting points.', pkgs: [
      ['Marketing website', 'Fast, SEO-ready sites with a headless CMS.', 'From £500', ['Custom design & development', 'Headless CMS', 'On-page SEO & schema', 'Analytics & tracking'], false],
      ['Web application', 'Portals, dashboards and internal tools.', 'From £1,500', ['Discovery & specification', 'Secure authentication', 'API integrations', 'Automated testing'], true],
      ['Retained development', 'An extension of your team every month.', 'From £250/mo', ['Monthly development hours', 'Priority support', 'Performance monitoring', 'Roadmap planning'], false],
    ] },
    faqs: [
      ['What does a web development agency do?', 'A web development agency plans, builds and maintains websites and web applications — writing the code, integrating systems, hosting and keeping everything secure and fast.'],
      ['Do you offer custom web development services for existing websites?', 'Yes. We regularly take over existing codebases, fix performance and security issues, and add new features.'],
      ['Which technologies do you use?', 'Mainly Next.js, React, Astro, TypeScript and Node.js, plus WordPress, Shopify and headless CMS platforms such as Sanity and Contentful.'],
      ['Are you a UK web development company?', 'Yes. We are a UK web development company working with clients across London, Manchester, Birmingham, Suffolk and beyond.'],
    ],
    ctaTitle: 'Have a web development project in mind?', ctaText: 'Tell us what you need to build and we will send a fixed-price proposal within 48 hours.',
  },
  {
    route: '/ecommerce-web-design', slug: 'ecommerce', kind: 'service', crumb: 'E-commerce Web Design', parent: ['Services', '/services'], serviceType: 'E-commerce web design',
    title: 'Ecommerce Website Design UK | Ecommerce Web Design Agency',
    description: 'Ecommerce website design and development from a UK ecommerce web design agency: fast Shopify and WooCommerce stores built to convert, from £350.',
    eyebrow: 'Ecommerce web design agency',
    h1: 'Ecommerce web design <em>that sells around the clock.</em>',
    lead: 'We are an ecommerce web design agency helping UK brands launch and grow online stores that load fast, look premium and turn browsers into repeat customers.',
    stats: [['From £350', 'online stores'], ['Shopify', '& WooCommerce'], ['Mobile-first', 'checkouts']],
    introTitle: 'Ecommerce web design and development under one roof',
    intro: [
      'A great online store is equal parts design and engineering. Shoppers need beautiful product pages, clear sizing and delivery information, and a checkout that takes seconds. Behind the scenes you need inventory, payments, shipping rules and email flows that simply work. Our ecommerce web design team handles both.',
      'We design around your customers’ buying journey, then handle the ecommerce web development: custom themes, headless storefronts, payment gateways, subscriptions and integrations with your warehouse, accounting and marketing tools.',
    ],
    servicesTitle: 'Our ecommerce web design services',
    services: [
      ['shop', 'Custom store design', 'Product, collection and checkout pages designed to lift conversion and average order value.'],
      ['code', 'Ecommerce web development', 'Custom Shopify themes, WooCommerce builds and headless storefronts.'],
      ['refresh', 'Store migrations', 'Move from Magento, Wix or WooCommerce to Shopify without losing products, customers or SEO.'],
      ['plug', 'Integrations', 'Klaviyo, ERP, stock, delivery, reviews and accounting connected to your store.'],
      ['chart', 'Conversion optimisation', 'Testing, analytics and merchandising improvements to grow revenue month after month.'],
      ['seo', 'Ecommerce SEO', 'Category structure, product schema and fast pages that help products rank on Google.'],
    ],
    workTitle: 'Ecommerce websites we have designed',
    workText: 'Fashion, food, beauty and lifestyle stores.',
    answer: 'Ecommerce website design is the design and build of an online shop: product and category pages, basket, checkout, payments, delivery options and the admin your team uses to run it. A good ecommerce website loads fast on mobile, makes products easy to find and compare, and keeps checkout to as few steps as possible. Our online stores start from £350 on Shopify or WooCommerce.',
    sections: [
      { eyebrow: 'Ecommerce website designers', title: 'An ecommerce website design company that thinks like a retailer', html: [
        'Our ecommerce website designers start with the numbers that matter to you: conversion rate, average order value and repeat purchases. Every design decision — from how filters work on mobile to where delivery costs appear — is made to remove friction between a shopper and the checkout.',
        'We offer ecommerce website design and development as one service, so the store we design is exactly the store we build. That includes product data, payment gateways, shipping rules, VAT settings, email marketing and analytics, configured and tested before launch.',
      ] },
      { eyebrow: 'Packages', title: 'Ecommerce website design packages and costs', html: [
        'Our ecommerce website design packages start from £350 for a small Shopify or WooCommerce store with a handful of products. Larger catalogues, custom themes, subscriptions and integrations are quoted at a fixed price after a short call. Looking for cheap ecommerce website design? Our <a href="/affordable-web-design">affordable web design</a> range keeps costs low without template-shop shortcuts.',
      ], list: [
        '<strong>Starter store</strong> — up to 20 products, mobile-first theme, payments and delivery set up.',
        '<strong>Growth store</strong> — custom design, collections, reviews, email marketing and SEO set-up.',
        '<strong>Custom ecommerce</strong> — bespoke themes, B2B ecommerce website design, integrations and headless builds.',
      ] },
      { eyebrow: 'SEO', title: 'Ecommerce websites built to rank', html: [
        'Every store we build has SEO-friendly category and product templates, Product schema, clean URLs and fast images. For ongoing growth, our <a href="/ecommerce-seo">ecommerce SEO services</a> focus on the category pages that drive revenue.',
      ] },
    ],
    work: ['crumb-and-crust', 'hillside-farm-shop', 'petal-stem', 'bloom-hair'],
    whyTitle: 'Why brands choose our ecommerce web design agency',
    why: [
      ['Revenue-focused design', 'Every layout decision is tied to conversion, basket size or repeat purchase.'],
      ['Platform experts', 'Deep experience with Shopify, Shopify Plus, WooCommerce and headless commerce.'],
      ['Fast on mobile', 'Lightweight themes and optimised images for shoppers on the move.'],
      ['Launch with confidence', 'Full QA, test orders and a launch checklist that covers every payment and shipping rule.'],
    ],
    pricing: { title: 'Ecommerce web design pricing', text: 'Fixed-price packages for online stores of every size.', pkgs: [
      ['Starter store', 'Launch your first online shop.', 'From £350', ['Up to 50 products', 'Premium theme customisation', 'Payments & shipping set-up', 'Basic SEO'], false],
      ['Growth store', 'A custom store built to convert.', 'From £750', ['Custom design & theme', 'Unlimited products', 'Email & reviews integrations', 'Conversion-focused UX'], true],
      ['Headless / Plus', 'For high-volume brands.', 'From £1,500', ['Headless storefront', 'ERP & inventory integrations', 'Multi-currency & markets', 'Performance engineering'], false],
    ] },
    faqs: [
      ['How much does ecommerce web design cost?', 'Starter stores begin at just £350, custom-designed stores at £750 and headless or Shopify Plus builds at £1,500. You will receive a fixed quote before we begin.'],
      ['Shopify or WooCommerce — which is better?', 'Shopify suits most brands thanks to its reliability and app ecosystem. WooCommerce is a good fit if you already run WordPress or need full control. We will recommend the best option for you.'],
      ['Can you migrate my existing online store?', 'Yes. We migrate products, customers, orders and URLs, and set up redirects so you keep your search rankings.'],
      ['Do you offer ecommerce web development for custom features?', 'Yes — subscriptions, product configurators, B2B pricing, bundles and custom checkout logic are all part of our ecommerce web development service.'],
    ],
    ctaTitle: 'Ready to sell more online?', ctaText: 'Get a fixed-price proposal for your new online store within 48 hours.',
  },
  {
    route: '/shopify-web-design', slug: 'shopify', kind: 'service', crumb: 'Shopify Web Design', parent: ['Services', '/services'], serviceType: 'Shopify web design',
    title: 'Shopify Web Design & Development Agency | The Fast Designs',
    description: 'Shopify web design and Shopify web development for UK brands: custom themes, store migrations, Shopify Plus and apps — fast stores built to convert.',
    eyebrow: 'Shopify web design',
    h1: 'Shopify web design <em>for ambitious brands.</em>',
    lead: 'Custom Shopify web design and Shopify web development for brands that have outgrown templates. We build fast, flexible stores your team can run without a developer on call.',
    stats: [['From £300', 'Shopify set-up'], ['OS 2.0', 'custom themes'], ['Fixed', 'prices']],
    introTitle: 'Shopify stores designed around your customers',
    intro: [
      'Shopify gives you the most reliable e-commerce engine on the market — but most stores look and feel the same. Our Shopify web design service gives your brand a storefront that stands out, tells your story and answers every buying question before the customer has to ask.',
      'Our Shopify web development team builds custom Online Store 2.0 themes with flexible sections, so you can create new landing pages and campaigns in minutes. We also handle Shopify Plus checkout extensions, Markets, subscriptions and app integrations.',
    ],
    servicesTitle: 'Shopify web design and development services',
    services: [
      ['design', 'Custom Shopify themes', 'Bespoke design and theme development with reusable sections and blocks.'],
      ['code', 'Shopify web development', 'Liquid, Hydrogen and app development for features your store needs.'],
      ['refresh', 'Migration to Shopify', 'Move from WooCommerce, Magento, BigCommerce or Wix without losing SEO.'],
      ['bolt', 'Speed optimisation', 'Faster themes, fewer apps and optimised media for better Core Web Vitals.'],
      ['plug', 'Apps & integrations', 'Klaviyo, Recharge, Judge.me, ERP and fulfilment set up correctly.'],
      ['chart', 'Shopify CRO', 'Product page, cart and checkout improvements that increase revenue.'],
    ],
    workTitle: 'Shopify stores we have designed and developed',
    workText: 'Fashion, footwear, flowers and furniture brands.',
    answer: 'Shopify website design is the design and set-up of an online store on Shopify, a hosted ecommerce platform. It covers choosing or building a theme, designing product and collection pages, configuring payments, delivery and taxes, adding apps, and launching on your domain. Shopify suits most small and growing UK retailers because it is secure, reliable and easy to manage.',
    sections: [
      { eyebrow: 'Shopify website designers', title: 'Shopify website design services', html: [
        'Our Shopify website designers build stores that look unique without the performance cost of stacking apps. We customise themes where they fit, build custom sections where they do not, and keep the store fast on mobile — which matters for both conversion and SEO.',
      ], list: [
        'New Shopify store design and set-up, including products, collections, payments and delivery.',
        'Custom Shopify theme development and Online Store 2.0 sections your team can edit.',
        'Migration to Shopify from WooCommerce, Wix, Squarespace or Magento with URL redirects.',
        'Speed optimisation and app clean-up for existing Shopify stores.',
        'Shopify SEO set-up — see our <a href="/ecommerce-seo">Shopify SEO experts</a>.',
      ] },
      { eyebrow: 'Shopify vs WooCommerce', title: 'Is Shopify right for your business?', html: [
        'Shopify is the best fit for most retailers who want a reliable store they can run without managing hosting or updates. WooCommerce suits businesses already on WordPress or needing deep customisation. We build on both, so our advice is honest — see <a href="/ecommerce-web-design">ecommerce web design</a> for the alternatives.',
      ] },
    ],
    work: ['crumb-and-crust', 'petal-stem', 'hillside-farm-shop', 'copper-kettle'],
    whyTitle: 'Why brands pick us for Shopify',
    why: [
      ['Design that converts', 'Premium, on-brand stores designed around conversion data.'],
      ['Clean, fast themes', 'No bloated page builders — just well-structured Liquid and sections.'],
      ['Easy to manage', 'Your team controls content, collections and campaigns.'],
      ['Long-term partner', 'Monthly Shopify support and growth retainers available.'],
    ],
    pricing: { title: 'Shopify web design pricing', text: 'Fixed prices for Shopify projects.', pkgs: [
      ['Theme customisation', 'Refine a premium theme for your brand.', 'From £300', ['Theme set-up & styling', 'Homepage & product templates', 'Apps & payments', 'Training video'], false],
      ['Custom Shopify store', 'A bespoke design and theme.', 'From £750', ['Custom design', 'Custom OS 2.0 theme', 'Integrations', 'SEO & speed optimisation'], true],
      ['Shopify Plus', 'For high-growth brands.', 'From £1,500', ['Checkout extensions', 'Markets & B2B', 'Hydrogen headless option', 'Dedicated developer'], false],
    ] },
    faqs: [
      ['How much does Shopify web design cost?', 'Theme customisations start at £300, custom Shopify stores at £750 and Shopify Plus projects at £1,500.'],
      ['Do you build custom Shopify themes?', 'Yes. Our Shopify web development team builds custom Online Store 2.0 themes so you can edit every section without code.'],
      ['Can you move my store to Shopify?', 'Yes, including products, customers, order history and URL redirects to protect your SEO.'],
      ['Do you work with Shopify Plus?', 'Yes — checkout extensibility, Shopify Markets, B2B and Hydrogen headless builds.'],
    ],
    ctaTitle: 'Planning a new Shopify store?', ctaText: 'Get a free Shopify proposal with fixed pricing within 48 hours.',
  },
  {
    route: '/wordpress-web-design', slug: 'wordpress', kind: 'service', crumb: 'WordPress Web Design', parent: ['Services', '/services'], serviceType: 'WordPress web design',
    title: 'WordPress Web Design Agency UK | The Fast Designs',
    description: 'A WordPress web design agency building fast, secure, easy-to-edit WordPress websites — plus a WordPress website redesign service that keeps your rankings.',
    eyebrow: 'WordPress web design agency',
    h1: 'The WordPress web design agency for <em>fast, secure sites.</em>',
    lead: 'We design and build custom WordPress websites that load quickly, stay secure and are a pleasure to edit — no bloated page builders, no plugin chaos.',
    stats: [['From £250', 'WordPress websites'], ['Lean', 'custom themes'], ['SEO', 'built in']],
    introTitle: 'WordPress, done the right way',
    intro: [
      'WordPress powers over 40% of the web because it is flexible and easy to use. But many WordPress sites end up slow, insecure and fragile under the weight of heavy themes and dozens of plugins. As a specialist WordPress web design agency, we build lean custom themes that keep the editing experience simple and the site fast.',
      'We use the block editor and custom fields so your team can edit every page with confidence, and we keep plugins to a minimum. Hosting, updates and security monitoring can all be handled on one of our care plans.',
    ],
    servicesTitle: 'WordPress web design services',
    services: [
      ['design', 'Custom WordPress websites', 'Bespoke designs built as lightweight custom themes.'],
      ['refresh', 'WordPress website redesign service', 'Modernise an old WordPress site while keeping your content and rankings.'],
      ['shop', 'WooCommerce', 'Online stores on WordPress with fast product pages and smooth checkout.'],
      ['bolt', 'Speed & security fixes', 'Remove bloat, fix Core Web Vitals and harden security.'],
      ['code', 'Custom blocks & plugins', 'Editor blocks and functionality built specifically for your site.'],
      ['care', 'WordPress care plans', 'Managed hosting, updates, backups and monitoring.'],
    ],
    workTitle: 'WordPress websites by our team',
    workText: 'Professional services, healthcare, construction and retail.',
    answer: 'WordPress website design is the design and build of a website on WordPress, the most widely used content management system. It lets you edit pages, blog posts and products yourself. A good WordPress website uses a lightweight theme or custom build, a small number of well-chosen plugins, quality hosting and proper SEO set-up, so it stays fast and secure.',
    sections: [
      { eyebrow: 'Custom WordPress', title: 'Custom WordPress website design', html: [
        'Many WordPress sites are slow because they are built with heavy multipurpose themes and page builders. Our custom WordPress website design uses lightweight, purpose-built themes with editable blocks, so your team gets easy editing without sacrificing speed.',
        'We design WordPress websites for small businesses, professional firms, charities and WooCommerce shops across the UK — including WordPress website design in London, Manchester and Birmingham, delivered remotely.',
      ] },
      { eyebrow: 'Packages', title: 'WordPress website design packages', html: [
        'Our <a href="/website-design-packages">website design packages</a> can all be built on WordPress: Starter from £100, Standard from £250 and Premium from £500 with a blog and training. Affordable WordPress website design does not mean cutting corners — every site includes security hardening, backups guidance and SEO plugin set-up. For ongoing rankings, see our <a href="/wordpress-seo-services">WordPress SEO services</a>.',
      ] },
    ],
    work: ['brightsmile-dental', 'summit-roofing', 'hartley-cole', 'flowfix-plumbing'],
    whyTitle: 'Why choose our WordPress web design agency',
    why: [
      ['No page-builder bloat', 'Custom themes built with native blocks for speed and stability.'],
      ['Easy editing', 'Clear, structured fields so updates never break the design.'],
      ['Secure by default', 'Hardening, firewalls, automatic backups and monitored updates.'],
      ['SEO built in', 'Schema, sitemaps, clean URLs and fast pages from day one.'],
    ],
    faqs: [
      ['Do you offer a WordPress website redesign service?', 'Yes. We redesign existing WordPress websites, migrate content, rebuild the theme for speed and set up redirects so you keep your rankings.'],
      ['How much does a WordPress website cost?', 'WordPress websites start from £250 for small businesses and £500 for larger custom builds. WooCommerce stores start from £350.'],
      ['Will I be able to edit the website myself?', 'Yes. We build with the WordPress block editor and custom fields, and include a recorded training session.'],
      ['Can you look after hosting and updates?', 'Yes. Our WordPress care plans include managed hosting, updates, backups, uptime and security monitoring.'],
    ],
    ctaTitle: 'Need a WordPress web design agency?', ctaText: 'Tell us about your WordPress project and get a fixed quote within 48 hours.',
  },
  {
    route: '/website-redesign', slug: 'redesign', kind: 'service', crumb: 'Website Redesign Service', parent: ['Services', '/services'], serviceType: 'Website redesign',
    title: 'Website Redesign Service UK | The Fast Designs',
    description: 'Website redesign service for UK businesses: custom, WordPress and small business website redesigns that keep your Google rankings and lift conversions.',
    eyebrow: 'Website redesign service UK',
    h1: 'Website redesign service <em>without losing your rankings.</em>',
    lead: 'Our website redesign service turns slow, outdated websites into fast, modern ones that convert — while protecting the Google rankings and traffic you have already earned.',
    stats: [['From £250', 'small business redesigns'], ['301', 'redirects mapped'], ['4–8 wks', 'typical redesign']],
    introTitle: 'A website redesign service agency you can trust with your traffic',
    intro: [
      'A redesign is the riskiest project most businesses ever run on their website. Change too much without a plan and you can lose years of search rankings overnight. Change too little and nothing improves. As a website redesign service agency, we start by measuring what already works — your top pages, keywords, backlinks and conversion paths — and protect it.',
      'Then we redesign everything else: clearer messaging, a modern design system, faster code and a better route to enquiry or checkout. Every old URL is mapped and redirected, and we monitor Search Console closely for weeks after launch.',
    ],
    servicesTitle: 'What our website redesign service includes',
    services: [
      ['seo', 'SEO-safe migration', 'URL mapping, 301 redirects, metadata and schema carried over and improved.'],
      ['design', 'Custom website redesign service', 'A fresh, bespoke design built around your brand and customers.'],
      ['refresh', 'WordPress website redesign service', 'Rebuild an existing WordPress site as a fast, lean custom theme.'],
      ['pound', 'Website redesign for small business', 'Affordable, fixed-price redesigns for small businesses and sole traders.'],
      ['bolt', 'Performance upgrade', 'Move to modern hosting and code for sub-second load times.'],
      ['chart', 'Conversion improvements', 'Better calls to action, forms and journeys based on your analytics.'],
    ],
    workTitle: 'Website redesign results',
    workText: 'Redesigns that improved speed, rankings and enquiries.',
    answer: 'A website redesign replaces the design, structure or technology of an existing website to improve how it looks, performs and converts. A safe redesign benchmarks current traffic, keeps or redirects every existing URL, improves speed and content, and is tested before launch, so you gain rankings instead of losing them.',
    sections: [
      { eyebrow: 'Signs', title: 'Signs your website needs a redesign', list: [
        'It looks dated next to competitors or does not reflect your business today.',
        'It is slow or awkward to use on a phone.',
        'Enquiries have dropped even though traffic has not.',
        'You cannot update it without paying a developer every time.',
        'It is built on an outdated platform or has security warnings.',
      ] },
      { eyebrow: 'SEO-safe', title: 'Redesign without losing your Google rankings', html: [
        'The biggest risk in a redesign is losing search traffic. We crawl your current site, export your best-performing pages from Search Console, map every old URL to a new one and test redirects before launch. Read more about <a href="/seo-audit-services">website migration SEO</a> and <a href="/blog/website-redesign-cost-uk">website redesign costs in the UK</a>.',
      ] },
    ],
    work: ['summit-roofing', 'harbour-lights', 'voltworks-electrical', 'greenedge-landscapes'],
    whyTitle: 'Why businesses choose our website redesign service',
    why: [
      ['Rankings protected', 'A documented SEO migration plan for every redesign.'],
      ['Data-led decisions', 'We redesign based on your analytics, not guesswork.'],
      ['Fixed price', 'A clear, itemised quote — including small business options.'],
      ['Post-launch monitoring', 'We watch rankings, errors and conversions after go-live.'],
    ],
    pricing: { title: 'Website redesign pricing', text: 'Fixed-price redesign packages.', pkgs: [
      ['Small business redesign', 'Refresh a 5–10 page website.', 'From £250', ['New design', 'Mobile-first rebuild', 'SEO-safe redirects', 'Speed optimisation'], false],
      ['Custom redesign', 'A full redesign and rebuild.', 'From £500', ['Discovery & analytics audit', 'Custom design system', 'CMS migration', 'Conversion improvements'], true],
      ['Platform redesign', 'Complex sites & stores.', 'From £1,000', ['Large-scale URL mapping', 'Integrations', 'E-commerce migration', 'Post-launch monitoring'], false],
    ] },
    faqs: [
      ['Will a website redesign affect my Google rankings?', 'Not if it is done properly. We map every URL, set up 301 redirects, keep metadata and monitor Search Console after launch so your rankings are protected.'],
      ['Do you offer a website redesign service for small businesses?', 'Yes. Our small business website redesign starts from £250 and includes a new mobile-first design, SEO-safe redirects and speed optimisation.'],
      ['Can you redesign a WordPress website?', 'Yes. Our WordPress website redesign service rebuilds your site as a lightweight custom theme while keeping your content.'],
      ['How long does a website redesign take?', 'Most redesigns take four to eight weeks depending on the number of pages and integrations.'],
    ],
    ctaTitle: 'Is it time to redesign your website?', ctaText: 'Get a free redesign review and a fixed-price proposal within 48 hours.',
  },
  {
    route: '/affordable-web-design', slug: 'affordable', kind: 'service', crumb: 'Affordable Web Design', parent: ['Services', '/services'], serviceType: 'Affordable web design and development',
    title: 'Affordable Web Design UK | Website Design from £100',
    description: 'Looking for affordable Web Design in the UK? We create inexpensive Website Design for UK businesses to get online without stretching their budget. Get a quote today!',
    eyebrow: 'Affordable web design service',
    h1: 'Affordable web design <em>from just £100.</em>',
    lead: 'Affordable website design for UK start-ups, sole traders and small businesses. Get a professional, mobile-friendly website that helps customers find you — at a fixed price, without stretching your budget.',
    stats: [['£100', 'starting price'], ['1–2 wks', 'typical launch'], ['£0', 'hidden costs']],
    introTitle: 'Low cost web design in the UK, without cutting corners',
    intro: [
      'If you have been searching for cheap web design in the UK, you will know the options are often a do-it-yourself builder or a template that looks like everyone else’s. We offer something better: low cost web design from a real design and development team, with simple fixed packages starting at just £100.',
      'Our affordable website designing keeps prices down by focusing on what a small business actually needs — clear pages, fast loading, a way for customers to contact you and the SEO basics that help you appear on Google. No bloated extras, no long contracts and no surprise invoices.',
      'Affordable website design should not mean a website you are embarrassed to share. Every package is designed by a person, built mobile-first and handed over with the page titles, descriptions and sitemap Google needs — so inexpensive web design still gives you a site that works hard for your business.',
    ],
    compare: {
      title: 'Affordable website design compared',
      text: 'How a fixed-price package compares with the other ways UK small businesses get a website. Builder prices are published UK annual-billing rates; freelancer costs use the UK median web designer day rate.',
      head: ['Option', 'Upfront cost', 'Typical 3-year cost', 'Your time', 'Who does the work'],
      rows: [
        ['Website builder (e.g. £16/month plan)', '£0', '£576 + add-ons', '2–3 days', 'You'],
        ['Freelance web designer (3–5 days)', '£1,089–£1,815', '£1,150–£1,950', 'A few hours', 'A designer'],
        ['Traditional web design agency', 'Several thousand pounds', 'Usually £3,000+', 'A few hours', 'An agency team'],
        ['The Fast Designs Standard package', '£250', 'Roughly £300–£400', 'A few hours', 'A senior designer', true],
      ],
      note: 'Figures are explained, with sources, in our guide to <a href="/blog/how-much-does-a-website-cost-uk">how much a website costs in the UK</a>.',
    },
    servicesTitle: 'Affordable web design services for UK businesses',
    services: [
      ['design', 'Professional website design', 'Clean, modern layouts that make your business look credible from the very first visit.'],
      ['code', 'Affordable web design and development', 'Your site is designed and built by the same team, so it works properly on every phone, tablet and computer.'],
      ['bolt', 'Fast, mobile-friendly pages', 'Lightweight websites that load quickly, even on a slow mobile connection.'],
      ['seo', 'SEO basics included', 'Page titles, meta descriptions and a sitemap so Google can find and list your website.'],
      ['pin', 'Local visibility', 'Contact details, maps and Google Business Profile advice to help nearby customers find you.'],
      ['ux', 'Easy to update', 'Simple editing on our higher packages, or quick, low-cost changes whenever you need them.'],
    ],
    workTitle: 'Affordable web designs for real businesses',
    workText: 'Examples of the clean, practical websites we design for clinics, shops and local service businesses.',
    answer: 'Affordable website design is a professionally designed website at a lower, fixed price, usually achieved by focusing on the pages and features a small business really needs. Our affordable website design services start at £100 for a one-page site, £250 for five pages and £500 for ten pages, with mobile-friendly design and basic SEO included.',
    sections: [
      { eyebrow: 'For small businesses', title: 'Affordable website design for small businesses in the UK', html: [
        'Most of our clients are sole traders, start-ups and small local businesses who need a professional website without agency prices. Our affordable website designers work to fixed packages, reuse proven layouts where it makes sense and avoid features you will never use — which is how we keep affordable website design in the UK genuinely affordable.',
        'We also offer affordable ecommerce website design for small shops, affordable WordPress website design for businesses that want to edit their own pages, and <a href="/trades-website-design">affordable website design for tradesmen</a>. Compare all options on our <a href="/website-design-packages">website design packages</a> page.',
      ] },
    ],
    work: ['sparkle-shine', 'peak-physio', 'precision-autos', 'copper-kettle'],
    whyTitle: 'Why choose our low cost web design company?',
    why: [
      ['Honest, fixed prices', 'Starter, Standard and Premium packages from £100 — you know the full price before we begin.'],
      ['Real designers, not templates', 'Unlike many cheap website designers in the UK, every site is put together by an experienced designer.'],
      ['Quick turnaround', 'Most affordable websites go live within one to two weeks.'],
      ['Room to grow', 'Start small and upgrade to more pages, a shop or custom web development later.'],
    ],
    pricing: { title: 'Affordable website design packages', text: 'Three simple, fixed-price web design packages — our cheapest starts at £100. Domain names and hosting can be added at cost if you need them.', pkgs: [
      ['Starter', 'A one-page website to get you online fast.', 'From £100', ['1-page responsive website', 'Contact form or click-to-email', 'Mobile-friendly design', 'Basic SEO set-up'], false],
      ['Standard', 'Our most popular small business website.', 'From £250', ['Up to 5 pages', 'Contact form & Google Map', 'On-page SEO for every page', 'Social media links'], true],
      ['Premium', 'More pages and features to grow your business.', 'From £500', ['Up to 10 pages', 'Blog, news or gallery', 'Google Analytics & Search Console', 'Easy editing & training'], false],
    ] },
    faqs: [
      ['How much does an affordable website cost?', 'Our cheap web design packages start at £100 for a one-page Starter website, £250 for the Standard five-page website and £500 for the Premium package with up to ten pages.'],
      ['Do you offer affordable web development in the UK?', 'Yes. Alongside our affordable web design service we offer low-cost web development for features such as booking forms, galleries and simple online shops. Larger projects are quoted separately with a fixed price.'],
      ['How can your prices be so low?', 'We use a streamlined process and proven layouts, and focus on the features small businesses really need. That lets us offer low cost web design in the UK without lowering the quality of the work.'],
      ['Are there any monthly fees?', 'No monthly fees are required. If you would like us to handle your domain, hosting or ongoing updates, we can add that for a small, clearly priced fee.'],
      ['Will my website be on Google?', 'Yes. Every package includes the SEO basics, and our Premium package also sets up Google Analytics and Search Console so you can track your visitors.'],
      ['What is included in affordable website design?', 'Every package includes a custom design, mobile-friendly build, contact form or click-to-email, page titles and meta descriptions, and a sitemap for Google. Higher packages add more pages, a Google Map, a blog or gallery, and easy editing.'],
      ['Is cheap web design worth it?', 'It can be, if a real designer builds it and you own the finished site. Avoid packages that lock you into monthly fees or use the same template for every client. Our guide to choosing a low-cost web design company lists the questions to ask.'],
      ['How long does affordable website design take?', 'Most Starter and Standard websites go live within one to two weeks of receiving your content. Premium websites usually take two to three weeks.'],
      ['Do you work with businesses across the UK?', 'Yes. We work remotely with businesses all over the UK, from sole traders to growing companies, so you get affordable web design wherever you are based.'],
    ],
    ctaTitle: 'Get an affordable website for your business', ctaText: 'Choose a package or tell us what you need — get a quick quote within 48 hours.',
  },
];

LANDING.push(...DESIGN_PAGES, ...INDUSTRY_PAGES, ...SEO_PAGES);

/* ---------------- Locations hub ---------------- */
export const LOCATIONS_PAGE = {
  route: '/locations', slug: 'locations', kind: 'hub', crumb: 'Locations',
  title: 'Web Design Near Me | UK Locations | The Fast Designs',
  description: 'Looking for web design near me? The Fast Designs is a UK web design agency working with businesses in London, Manchester, Birmingham, Suffolk and across the UK.',
};

/* ---------------- Templates ---------------- */
function faqSchema(faqs) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

export function faqHtml(faqs) {
  return `<div class="faq" data-reveal>${faqs.map(([q, a]) => `<details><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="faq__a"><p>${esc(a)}</p></div></details>`).join('')}</div>`;
}

const GROUP_OF = (x) => x.group || (x.kind === 'city' ? 'city' : 'service');
function relatedLinks(d) {
  const g = GROUP_OF(d);
  const same = LANDING.filter((x) => x.route !== d.route && GROUP_OF(x) === g);
  const other = LANDING.filter((x) => x.route !== d.route && GROUP_OF(x) !== g && (x.core || x.kind === 'city'));
  const all = [...[...same, ...other].map((x) => [x.crumb, x.route]), ['Web Design Services', '/services'], ['Website Generator', '/affordable-website-design-generator'], ['Portfolio', '/portfolio']];
  return `<ul class="industry-cloud" data-stagger=".03">${all.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul>`;
}

const sectionsHtml = (list) => (list || []).map((x) => `<section class="section--tight"${x.id ? ` id="${x.id}"` : ''}>
  <div class="container cs-two">
    <div>${x.eyebrow ? `<p class="eyebrow" data-reveal>${esc(x.eyebrow)}</p>` : ''}<h2 class="h-md" data-split>${esc(x.title)}</h2></div>
    <div data-reveal>${(x.html || []).map((t) => `<p class="cs-text">${t}</p>`).join('')}${x.list ? `<ul class="lp-list">${x.list.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}${x.after ? x.after.map((t) => `<p class="cs-text">${t}</p>`).join('') : ''}</div>
  </div>
</section>`).join('\n');

export function landingPage(d, SITE) {
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: strip(d.h1), serviceType: d.serviceType || 'Web design', description: d.description,
      provider: { '@type': 'ProfessionalService', name: 'The Fast Designs', url: SITE.url + '/' },
      areaServed: d.city ? { '@type': d.city === 'Suffolk' ? 'AdministrativeArea' : 'City', name: d.city } : { '@type': 'Country', name: 'United Kingdom' },
      ...(d.pricing && d.pricing.pkgs.every(([, , p]) => /\d/.test(p)) ? { offers: d.pricing.pkgs.map(([n, , p]) => ({ '@type': 'Offer', name: n, priceCurrency: 'GBP', price: (p.match(/[\d,]+/) || ['0'])[0].replace(/,/g, '') })) } : {}),
    },
    faqSchema(d.faqs),
  ];
  const work = (d.work || []).map((s) => PORTFOLIO.find((p) => p.slug === s)).filter(Boolean);
  const body = `
<section class="phero">
  <div class="phero__bg"><div class="grid-bg"></div></div>
  <div class="container">
    <ol class="crumbs" data-reveal><li><a href="/">Home</a></li><li><a href="${d.parent[1]}">${d.parent[0]}</a></li><li aria-current="page">${esc(d.crumb)}</li></ol>
    <div class="phero__grid">
      <div>
        <p class="eyebrow" data-reveal>${esc(d.eyebrow)}</p>
        <h1 class="h-xl" data-split>${d.h1}</h1>
      </div>
      <div class="phero__aside" data-reveal style="--d:.3s"><p style="margin:0 0 22px">${esc(d.lead)}</p><a href="/get-a-quote" class="btn btn--primary" data-magnetic><span>Get a Free Quote</span><i class="btn__arrow" aria-hidden="true">→</i></a></div>
    </div>
    <div class="lp-stats" data-stagger=".08">${d.stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>
  </div>
</section>

${d.answer ? `<section class="section--tight" style="padding-bottom:0">
  <div class="container"><div class="lp-answer" data-reveal><p class="eyebrow">Quick answer</p><p>${d.answer}</p></div></div>
</section>` : ''}

<section class="section--tight">
  <div class="container cs-two">
    <div><h2 class="h-md" data-split>${esc(d.introTitle)}</h2></div>
    <div data-reveal>${d.intro.map((t) => `<p class="cs-text">${d.rich ? t : esc(t)}</p>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Services</p><h2 class="h-lg" data-split>${esc(d.servicesTitle)}</h2></div></div>
    <div class="svc-grid" data-stagger=".06">${d.services.map(([ic, h, p]) => `<div class="svc">${icon(ic)}<h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>

${sectionsHtml(d.sections)}

${work.length ? `<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Our work</p><h2 class="h-lg" data-split>${esc(d.workTitle)}</h2><p data-reveal>${esc(d.workText)}</p></div><a href="/portfolio" class="btn btn--ghost" data-magnetic data-reveal><span>View full portfolio</span><i class="btn__arrow" aria-hidden="true">→</i></a></div>
    <div class="work-grid work-grid--stagger">${work.map((p, i) => workCard(p, i + 2, { h: 'h3', context: d.crumb })).join('')}</div>
    <p class="cs-note" data-reveal>These are design concepts for fictional businesses, created by our team to show the kind of websites we build.</p>
  </div>
</section>` : ''}

${d.towns ? `<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Local web design</p><h2 class="h-lg" data-split>${esc(d.towns.title)}</h2></div><p data-reveal>${esc(d.towns.text)}</p></div>
    <div class="values lp-why" data-stagger=".06">${d.towns.list.map(([h, t, href]) => `<div class="value"><div class="value__ic">⌖</div><h3>${href ? `<a href="${href}">${esc(h)}</a>` : esc(h)}</h3><p>${esc(t)}</p></div>`).join('')}</div>
  </div>
</section>` : ''}

${d.areas ? `<section class="section--tight">
  <div class="container two-col" style="align-items:start">
    <div><p class="eyebrow" data-reveal>Areas we cover</p><h2 class="h-md" data-split>${esc(d.areas.title)}</h2><p class="muted" data-reveal style="margin-top:18px">${esc(d.areas.text)}</p></div>
    <ul class="industry-cloud" data-stagger=".03">${d.areas.list.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
  </div>
</section>` : ''}

<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>How we work</p><h2 class="h-lg" data-split>${esc(d.processTitle || 'From first call to launch in weeks')}</h2></div></div>
    <div class="lp-process" data-stagger=".08">${(d.process || PROCESS).map(([h, t, p], i) => `<div><span class="lp-process__n">${String(i + 1).padStart(2, '0')}</span><small>${t}</small><h3>${h}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Why us</p><h2 class="h-lg" data-split>${esc(d.whyTitle)}</h2></div></div>
    <div class="values lp-why" data-stagger=".08">${d.why.map(([h, p]) => `<div class="value"><div class="value__ic">✦</div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>

${d.slug === 'affordable' || d.genCat ? `<section class="section--tight">
  <div class="container">
    <div class="cta" data-reveal="scale" style="text-align:left">
      <p class="eyebrow">New · Free tool</p>
      <h2 class="h-lg">Try our affordable website design generator</h2>
      <p>Pick your business type, add your details and preview your new website in under a minute — 50 business types, 5 templates each. Free to try, live from £100.</p>
      <div class="cta__actions" style="justify-content:flex-start"><a href="/affordable-website-design-generator${d.genCat ? '#cat=' + d.genCat : ''}" class="btn btn--primary btn--lg" data-magnetic><span>Build my free preview</span><i class="btn__arrow" aria-hidden="true">→</i></a></div>
    </div>
  </div>
</section>` : ''}

${d.compare ? `<section class="section--tight">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Compare</p><h2 class="h-lg" data-split>${esc(d.compare.title)}</h2></div><p data-reveal>${esc(d.compare.text)}</p></div>
    <div class="table-wrap lp-table"><table><thead><tr>${d.compare.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${d.compare.rows.map(([...c]) => { const us = c[5] === true; return `<tr${us ? ' class="is-us"' : ''}>${c.slice(0, 5).map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>
    <p class="muted" style="font-size:15px">${d.compare.note}</p>
  </div>
</section>` : ''}

${d.pricing ? `<section class="section">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Pricing</p><h2 class="h-lg" data-split>${esc(d.pricing.title)}</h2></div><p data-reveal>${esc(d.pricing.text)}</p></div>
    <div class="packages" data-stagger=".1">${d.pricing.pkgs.map(([n, f, pr, items, hot]) => `<div class="pkg ${hot ? 'pkg--hot' : ''}">${hot ? '<span class="pkg__badge">Most popular</span>' : ''}<h3>${esc(n)}</h3><p class="pkg__for">${esc(f)}</p><div class="pkg__time">${esc(pr)}</div><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><a href="/get-a-quote" class="btn ${hot ? 'btn--primary' : 'btn--ghost'}"><span>Get a quote</span></a></div>`).join('')}</div>
  </div>
</section>` : ''}

<section class="section">
  <div class="container faq-wrap">
    <div><p class="eyebrow" data-reveal>FAQ</p><h2 class="h-lg" data-split>${esc(d.crumb)} FAQs</h2></div>
    ${faqHtml(d.faqs)}
  </div>
</section>

${d.slug === 'affordable' || d.blog ? blogRelatedHtml() : ''}

<section class="section--tight">
  <div class="container">
    <p class="eyebrow" data-reveal>Explore more</p>
    <h2 class="h-md" data-split style="margin-bottom:28px">Related services and locations</h2>
    ${relatedLinks(d)}
  </div>
</section>

<section class="section--tight" style="padding-bottom:clamp(80px,10vw,140px)">
  <div class="container">
    <div class="cta" data-reveal="scale">
      <p class="eyebrow">Free proposal in 48 hours</p>
      <h2 class="h-lg">${esc(d.ctaTitle)}</h2>
      <p>${esc(d.ctaText)}</p>
      <div class="cta__actions"><a href="/get-a-quote" class="btn btn--primary btn--lg" data-magnetic><span>Get a Free Quote</span><i class="btn__arrow" aria-hidden="true">→</i></a><a href="/contact" class="btn btn--ghost btn--lg" data-magnetic><span>Contact Us</span></a></div>
    </div>
  </div>
</section>`;
  return { meta: { route: d.route, slug: 'landing', crumb: d.crumb, parent: d.parent, priority: 0.85, title: d.title, description: d.description, schema }, body };
}

export function locationsPage(SITE) {
  const d = LOCATIONS_PAGE;
  const cities = LANDING.filter((x) => x.kind === 'city');
  const faqs = [
    ['Is there a web design agency near me?', 'The Fast Designs works with businesses across the whole of the UK. Whether you are in London, Manchester, Birmingham, Suffolk or anywhere else, you get the same senior team, fixed pricing and fast turnaround.'],
    ['Do I need a local web designer?', 'Not necessarily. What matters is a team that understands your market and local search. We research your area, competitors and local keywords for every project, and run everything smoothly over video calls and live previews.'],
    ['Which areas do you cover?', 'We work with clients throughout England, Scotland, Wales and Northern Ireland, with dedicated pages for London, Manchester, Birmingham, Suffolk and Ipswich.'],
    ['Are there affordable website design services near me?', 'Yes. Our website design packages start at £100 for a one-page website, £250 for up to five pages and £500 for up to ten pages, available to businesses anywhere in the UK.'],
    ['How do I choose between website design companies near me?', 'Compare fixed prices, portfolios, what is included (especially SEO and mobile design), who owns the finished website and how quickly they reply. A local office matters less than a clear process and good communication.'],
  ];
  const body = `
<section class="phero">
  <div class="phero__bg"><div class="grid-bg"></div></div>
  <div class="container">
    <ol class="crumbs" data-reveal><li><a href="/">Home</a></li><li aria-current="page">Locations</li></ol>
    <div class="phero__grid">
      <div><p class="eyebrow" data-reveal>Web design near me</p><h1 class="h-xl" data-split>Web design near you, <em>anywhere in the UK.</em></h1></div>
      <p class="phero__aside" data-reveal style="--d:.3s">Searching for “web design near me”? The Fast Designs is a UK web design agency that works with businesses in every region — with local SEO expertise for the places your customers are searching from.</p>
    </div>
  </div>
</section>

<section class="section--tight" style="padding-top:0">
  <div class="container">
    <h2 class="h-md" data-split style="margin-bottom:30px">Web design by city and county</h2>
    <div class="lp-cities" data-stagger=".08">${cities.map((c) => `<a href="${c.route}" class="lp-city"><small>${esc(c.eyebrow)}</small><h3>${esc(c.crumb)}</h3><p>${esc(c.lead)}</p><span class="link-arrow"><span>Explore ${esc(c.city)}</span></span></a>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container cs-two">
    <div><h2 class="h-md" data-split>A UK web design agency with local know-how</h2></div>
    <div data-reveal>
      <p class="cs-text">Local search is one of the most valuable sources of new customers for any business. When someone searches for a service near them, Google shows the businesses it trusts most for that area — so your website needs clear location signals, fast pages and structured data.</p>
      <p class="cs-text">Every website we build includes local SEO foundations: location-aware content, LocalBusiness and Service schema, Google Business Profile integration and fast, mobile-first pages. Wherever you are in the UK, we help nearby customers find you first.</p>
    </div>
  </div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>Choosing locally</p><h2 class="h-md" data-split>Website designers near me: what to look for</h2></div>
    <div data-reveal>
      <p class="cs-text">When you search for website designers near you, you will find everyone from freelancers to large website design companies. Distance matters far less than it used to — most projects run on video calls and shared previews — but local knowledge still matters. Look for a website design service that:</p>
      <ul class="lp-list">
        <li>Researches how customers search in your area, not just generic keywords.</li>
        <li>Shows clear, fixed prices before you commit.</li>
        <li>Has a portfolio of websites for businesses like yours, which you can test on your phone.</li>
        <li>Includes local SEO basics: location content, schema markup and Google Business Profile advice.</li>
        <li>Lets you own your domain, website and content.</li>
      </ul>
      <p class="cs-text">Our local website design packages start at £100, so affordable website design near you does not have to mean a DIY builder. For more visibility in your town, add our <a href="/local-seo-services">local SEO services</a>.</p>
    </div>
  </div>
</section>

<section class="section--tight">
  <div class="container cs-two">
    <div><p class="eyebrow" data-reveal>Local business websites</p><h2 class="h-md" data-split>Local business website design that works anywhere in the UK</h2></div>
    <div data-reveal>
      <p class="cs-text">A local business website has one job: turn people searching nearby into calls, bookings and visits. We design every local website around that job, with click-to-call buttons, service-area pages, opening hours, maps and reviews, all fast on mobile.</p>
      <p class="cs-text">As well as the city and county pages above, we regularly design websites for businesses in towns across England, Scotland, Wales and Northern Ireland. Wherever you are, you get the same team, the same fixed prices and the same turnaround — see our <a href="/small-business-website-design">small business website design</a> and <a href="/website-design-packages">website design packages</a>.</p>
    </div>
  </div>
</section>

{{EXPLORE}}

<section class="section">
  <div class="container faq-wrap">
    <div><p class="eyebrow" data-reveal>FAQ</p><h2 class="h-lg" data-split>Web design near me FAQs</h2></div>
    ${faqHtml(faqs)}
  </div>
</section>

<section class="section--tight" style="padding-bottom:clamp(80px,10vw,140px)">
  <div class="container"><div class="cta" data-reveal="scale"><p class="eyebrow">Wherever you are</p><h2 class="h-lg">Let’s build your new website.</h2><p>Get a fixed-price proposal within 48 hours.</p><div class="cta__actions"><a href="/get-a-quote" class="btn btn--primary btn--lg" data-magnetic><span>Get a Free Quote</span><i class="btn__arrow" aria-hidden="true">→</i></a></div></div></div>
</section>`;
  return { meta: { route: d.route, slug: 'landing', crumb: 'Locations', priority: 0.8, title: d.title, description: d.description, schema: [faqSchema(faqs)] }, body };
}

/* ---------------- Site-wide "explore" block (internal links by intent) ---------------- */
export function exploreHtml(title = 'Find the right service for your business') {
  const by = (g) => LANDING.filter((x) => (x.group || (x.kind === 'city' ? 'city' : 'service')) === g);
  const cols = [
    ['Website design services', 'Fixed-price websites, online shops and custom builds.', [...by('design'), ...by('service')]],
    ['Websites by business type', 'Designs shaped around how your customers choose.', [...by('industry'), { crumb: 'Free Website Generator', route: '/affordable-website-design-generator' }]],
    ['SEO services', 'Get found on Google once your website is live.', by('seo')],
    ['Web design near you', 'Local pages for the areas we work with most.', [...by('city'), { crumb: 'All locations', route: '/locations' }]],
  ];
  return `<section class="section--tight" aria-labelledby="explore-title">
  <div class="container">
    <div class="shead"><div><p class="eyebrow" data-reveal>Explore</p><h2 id="explore-title" class="h-lg" data-split>${esc(title)}</h2></div></div>
    <div class="explore" data-stagger=".06">${cols.map(([h, p, items]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p><ul>${items.map((x) => `<li><a href="${x.route}">${esc(x.crumb)}</a></li>`).join('')}</ul></div>`).join('')}</div>
  </div>
</section>`;
}
