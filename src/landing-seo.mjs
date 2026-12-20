// SEO service landing pages (group: seo). Rendered by landingPage() in landing.mjs.
// Copy is written around Semrush keyword clusters (low KD), one cluster per page to avoid cannibalisation.

export const SEO_PROCESS = [
  ['Review', 'Week 1', 'A free review of your website, Google Business Profile and competitors, so you know where you stand before you spend anything.'],
  ['Plan', 'Week 1–2', 'A short, prioritised plan: the keywords worth chasing, the pages to fix or create and the local signals to strengthen.'],
  ['Fix & build', 'Weeks 2–6', 'We fix technical issues, rewrite titles and content, add schema and build the pages your customers are searching for.'],
  ['Report & grow', 'Monthly', 'Plain-English reports from Google Search Console and Analytics, then the next set of improvements.'],
];

const SEO_PKGS = (title, text, pkgs) => ({ title, text, pkgs });

export const SEO_PAGES = [
  /* ============================ SEO SERVICES HUB ============================ */
  {
    route: '/seo-services', slug: 'seo', kind: 'service', group: 'seo', core: true, crumb: 'SEO Services', parent: ['Services', '/services'], serviceType: 'Search engine optimisation',
    title: 'SEO Services UK for Small Businesses | The Fast Designs',
    description: 'Affordable SEO services for UK small businesses: technical fixes, local SEO, on-page SEO and content, with simple monthly SEO packages and no long contracts.',
    eyebrow: 'Small business SEO services',
    h1: 'SEO services that get small businesses <em>found on Google.</em>',
    lead: 'Practical, affordable SEO for UK small businesses. We fix what is holding your website back, write the pages your customers are searching for and help you climb the local results — with plain-English reporting and no lock-in contracts.',
    stats: [['Free', 'SEO review to start'], ['Monthly', 'rolling SEO packages'], ['0', 'long contracts']],
    answer: 'Small business SEO services make your website easier for Google to understand and more useful for the people searching. A good SEO company fixes technical problems, improves each page’s titles and content, strengthens your local signals such as your Google Business Profile, and reports progress monthly. Results usually build over three to six months, and nobody can honestly guarantee a number-one ranking.',
    introTitle: 'An affordable SEO agency for businesses that are not household names',
    rich: true,
    intro: [
      'Most SEO companies are built for big brands with big budgets. We are not. The Fast Designs is a small, senior team that builds fast websites and then helps them rank — so our <strong>SEO services for small business</strong> owners focus on the work that actually moves the needle: technical health, on-page SEO, local SEO and content that answers real customer questions.',
      'You get one SEO consultant who knows your business, not a rotating account manager. We explain what we are changing and why, share the data from your own Google Search Console, and never lock you into a twelve-month contract. If the work is not helping, you can stop.',
      'Already have a website we did not build? No problem. Our SEO specialists work on WordPress, Shopify, Wix, Squarespace and custom sites. If your site is too slow or too dated to rank, we will tell you honestly and quote for a fix — see our <a href="/seo-website-design">SEO website design</a> service.',
    ],
    servicesTitle: 'What our SEO services include',
    services: [
      ['seo', 'On-page SEO', 'Keyword research, page titles, meta descriptions, headings, internal links and copy that matches what people search for.'],
      ['code', 'Technical SEO', 'Crawling, indexing, site speed, Core Web Vitals, redirects, canonical tags and structured data fixed at the source.'],
      ['pin', 'Local SEO', 'Google Business Profile optimisation, citations, reviews strategy and location pages for searches “near me”.'],
      ['design', 'SEO content & copywriting', 'Service pages, location pages and blog posts written by people, around questions your customers actually ask.'],
      ['chart', 'Reporting you can read', 'A monthly report covering clicks, impressions, rankings and enquiries — and what we are doing next.'],
      ['refresh', 'Website migration SEO', 'Changing platform or redesigning? We map every URL and redirect so you keep the rankings you have earned.'],
    ],
    sections: [
      {
        eyebrow: 'Packages', title: 'SEO packages for small businesses',
        html: [
          'Every business starts in a different place, so we do not sell one-size-fits-all SEO packages. Instead, we start with a free review and then recommend one of three simple options. All of them are fixed-price, rolling monthly or one-off, and include the same honest reporting.',
        ],
        list: [
          '<strong>SEO audit</strong> — a one-off technical and on-page audit with a prioritised fix list. Ideal if you have a developer or want to do the work yourself. <a href="/seo-audit-services">See SEO audit services</a>.',
          '<strong>Local SEO set-up</strong> — Google Business Profile, citations, location pages and on-page fixes for local businesses. <a href="/local-seo-services">See local SEO services</a>.',
          '<strong>Monthly SEO management</strong> — an ongoing allowance of technical fixes, content and link-earning, reviewed every month.',
        ],
      },
      {
        eyebrow: 'Cost', title: 'How much do SEO services cost in the UK?',
        html: [
          'SEO costs in the UK vary widely. As a rough guide from quotes we see, freelance SEO consultants often charge from a few hundred pounds a month, small agencies from around £500 a month and larger agencies several thousand pounds a month. One-off SEO audits range from a couple of hundred pounds to well over £1,000 depending on the size of the site.',
          'What you pay should match the opportunity. A plumber covering one town does not need the same SEO management as a national ecommerce store. That is why we quote after a free review, keep everything fixed-price and explain exactly what each month buys. Ask for a quote and you will have a clear number within 48 hours. For a full breakdown, read <a href="/blog/how-much-does-seo-cost-uk">how much SEO costs in the UK</a>.',
        ],
      },
      {
        eyebrow: 'Avoid', title: 'Red flags when you buy SEO services',
        html: ['Cheap SEO can do real damage. Before you sign with any SEO company — including us — watch out for:'],
        list: [
          'Guaranteed number-one rankings. Nobody controls Google, so nobody can promise this.',
          'Hundreds of backlinks for a tiny fee. Bought links can get a site penalised.',
          'Reports with no access to your own Google Search Console or Analytics data.',
          'Long contracts with nothing in writing about the work each month.',
          'Content written purely for keywords instead of for customers.',
        ],
      },
    ],
    work: [],
    processTitle: 'How our SEO process works',
    process: SEO_PROCESS,
    whyTitle: 'Why choose our SEO company?',
    why: [
      ['Senior SEO specialists', 'The person who reviews your site is the person who does the work.'],
      ['Web design and SEO in one team', 'We can fix slow pages, templates and code directly — not just recommend changes.'],
      ['Honest, white-hat SEO', 'No bought links, no spam, no shortcuts that put your business at risk.'],
      ['No lock-in', 'Rolling monthly SEO packages. Stay because it works, not because of a contract.'],
    ],
    pricing: SEO_PKGS('Small business SEO packages', 'Fixed-price SEO packages, quoted after a free review so you only pay for what your business needs.', [
      ['SEO Audit', 'One-off technical and on-page audit.', 'Fixed quote', ['Full technical crawl', 'On-page review of key pages', 'Prioritised fix list', 'Video walk-through'], false],
      ['Local SEO', 'For businesses serving a town or region.', 'Fixed quote', ['Google Business Profile optimisation', 'Citations & NAP clean-up', 'Location & service pages', 'Monthly report'], true],
      ['Monthly SEO', 'Ongoing SEO management.', 'Rolling monthly', ['Technical fixes', 'New SEO content each month', 'Link earning & digital PR', 'Search Console reporting'], false],
    ]),
    faqs: [
      ['How long does SEO take to work?', 'Technical fixes and better page titles can show results within weeks, but most small businesses see meaningful growth in three to six months. Competitive keywords and new websites can take longer.'],
      ['Can you guarantee first-page rankings?', 'No, and you should be wary of any SEO company that does. We guarantee the work we do and report on it honestly, using data from your own Google Search Console.'],
      ['Do you offer affordable SEO for small businesses?', 'Yes. Our SEO services are built for small businesses and sole traders, with fixed prices, rolling monthly packages and no long contracts.'],
      ['Do I need a new website for SEO?', 'Not always. Many sites rank well after technical and content fixes. If your site is very slow, not mobile-friendly or built on a platform that blocks SEO, we will explain the options, including a new SEO-friendly website.'],
      ['What is the difference between SEO and local SEO?', 'SEO is about ranking your website in Google’s main results. Local SEO focuses on searches with local intent, such as “plumber near me”, and includes your Google Business Profile and the map pack.'],
      ['Do you write SEO content?', 'Yes. Our SEO copywriting services cover service pages, location pages and blog posts, written by people and checked against what your customers search for.'],
      ['Which platforms do you work with?', 'WordPress, Shopify, WooCommerce, Wix, Squarespace, Webflow and custom-built websites.'],
      ['Is there an SEO company near me?', 'We work remotely with businesses across the UK, so you get the same SEO consultant and fixed pricing wherever you are based.'],
    ],
    ctaTitle: 'Get a free SEO review', ctaText: 'Tell us your website and the customers you want to reach. We will send back an honest review and a fixed-price plan within 48 hours.',
  },

  /* ============================ LOCAL SEO ============================ */
  {
    route: '/local-seo-services', slug: 'local-seo', kind: 'service', group: 'seo', crumb: 'Local SEO Services', parent: ['SEO Services', '/seo-services'], serviceType: 'Local SEO',
    title: 'Local SEO Services UK | Local SEO Packages | The Fast Designs',
    description: 'Local SEO services for UK small businesses: Google Business Profile optimisation, citations, reviews and location pages to win more “near me” searches.',
    eyebrow: 'Local SEO company',
    h1: 'Local SEO services that put you <em>on the map.</em>',
    lead: 'When someone nearby searches for what you do, you should be one of the first businesses they see. Our local SEO services help UK small businesses win the map pack, rank for “near me” searches and turn local searches into calls.',
    stats: [['Map pack', 'and organic results'], ['Free', 'local SEO review'], ['Monthly', 'or one-off set-up']],
    answer: 'Local SEO is the work that helps a business appear in Google’s map pack and local results. It covers your Google Business Profile, consistent name, address and phone details (citations), reviews, location and service pages on your website, and local links. For most local businesses it is the fastest SEO win available.',
    introTitle: 'Local SEO for small businesses that serve real places',
    rich: true,
    intro: [
      'Local search is where small businesses can beat bigger competitors. Google ranks local results on three things: relevance, distance and prominence. You cannot move your premises, but our <strong>local SEO services</strong> improve the other two — making it obvious what you do, where you do it and why customers trust you.',
      'We work with trades, clinics, salons, restaurants, shops and professional firms across the UK. Whether you have a shop front or serve customers at their address, we tailor the local SEO strategy to how your customers search — from “emergency electrician near me” to “best Sunday lunch in Ipswich”.',
      'Our local SEO company is part of a web design team, so we can also build the location and service pages your website is missing. Prefer to manage it yourself? Our free <a href="#local-seo-checklist">local SEO checklist</a> below covers the essentials.',
    ],
    servicesTitle: 'Local SEO optimisation services',
    services: [
      ['pin', 'Google Business Profile optimisation', 'Categories, services, products, photos, opening hours, posts and Q&A set up the way Google’s local algorithm expects.'],
      ['chart', 'Local SEO citations', 'We find and fix inconsistent business details across UK directories and build the citations that matter for your sector.'],
      ['ux', 'Reviews strategy', 'A simple, compliant process for asking happy customers for Google reviews, and replying to every one.'],
      ['design', 'Location & service pages', 'Useful, unique pages for the towns and services you cover — never thin copies with the place name swapped.'],
      ['seo', 'Local on-page SEO', 'Titles, headings, LocalBusiness schema, embedded maps and internal links that reinforce where you work.'],
      ['bolt', 'Local links & mentions', 'Local sponsorships, suppliers, associations and press that earn genuine local authority.'],
    ],
    sections: [
      {
        id: 'local-seo-checklist', eyebrow: 'Checklist', title: 'Local SEO checklist for small businesses',
        html: ['Use this local SEO checklist to see where your business stands. If you can tick everything, you are ahead of most local competitors.'],
        list: [
          'Your Google Business Profile is verified, with the right primary category and every relevant secondary category.',
          'Your business name, address and phone number are identical on your website, Google and the major UK directories.',
          'Each main service has its own page on your website, with prices or a clear way to get a quote.',
          'You have real photos of your work, team or premises on Google and your website.',
          'You ask every happy customer for a review and reply to every review, good or bad.',
          'Your website loads fast on a phone and has click-to-call buttons.',
          'You have LocalBusiness schema markup and an embedded map on your contact page.',
        ],
        after: ['Missing a few? That is normal. Our local SEO packages start with exactly this review.'],
      },
      {
        eyebrow: 'Packages', title: 'Local SEO packages',
        html: [
          'Our local SEO packages are designed around how much competition you face. A one-off set-up suits businesses in quieter areas; an ongoing monthly package suits busy towns and cities where competitors are investing too. Both are fixed-price and quoted after a free review.',
          'Local SEO works best with a website built to convert. If yours is slow or dated, our <a href="/small-business-website-design">small business website design</a> packages start from £100.',
        ],
      },
    ],
    work: [],
    processTitle: 'How our local SEO works',
    process: SEO_PROCESS,
    whyTitle: 'Why choose our local SEO agency?',
    why: [
      ['Local SEO specialists', 'We focus on small and local businesses, not national brands.'],
      ['Profile and website together', 'We optimise your Google Business Profile and your website as one system.'],
      ['Real, local content', 'Location pages that help customers, written about the places you actually work.'],
      ['Clear reporting', 'Calls, direction requests and website clicks from Google, explained simply.'],
    ],
    pricing: SEO_PKGS('Local SEO packages', 'Fixed-price local SEO, quoted after a free review of your area and competitors.', [
      ['Local Set-up', 'A one-off local SEO foundation.', 'Fixed quote', ['Google Business Profile optimisation', 'Top citations built or fixed', 'LocalBusiness schema', 'Review request process'], false],
      ['Local Growth', 'Ongoing local SEO management.', 'Rolling monthly', ['Everything in Set-up', 'New location & service pages', 'Monthly Google posts', 'Local links & monthly report'], true],
      ['Multi-location', 'For businesses with several branches.', 'Fixed quote', ['A profile per location', 'Location page per branch', 'Central review management', 'Combined reporting'], false],
    ]),
    faqs: [
      ['What are local SEO services?', 'Local SEO services improve how a business appears in local search, including the Google map pack and “near me” results. They typically include Google Business Profile optimisation, citations, reviews, local content and local links.'],
      ['How long does local SEO take?', 'Profile improvements can make a difference within weeks. Ranking in competitive towns and cities usually takes three to six months of steady work.'],
      ['Do I need a physical address for local SEO?', 'No. Service-area businesses such as plumbers and cleaners can hide their address on Google and still rank for the areas they cover.'],
      ['How important are Google reviews?', 'Very. Review count, rating and recency all influence local rankings and, just as importantly, whether people choose you. We help you ask for reviews in a way that follows Google’s rules.'],
      ['Can you do local SEO for small businesses on a budget?', 'Yes. A one-off local SEO set-up is often the most affordable way to see results, and many small businesses only need light monthly support after that.'],
      ['Do you offer local SEO services near me?', 'We provide local SEO services to businesses across the UK, working remotely, including London, Manchester, Birmingham, Suffolk and Ipswich.'],
    ],
    ctaTitle: 'Win more local customers', ctaText: 'Get a free local SEO review: we will check your Google Business Profile, citations and website and send you a fixed-price plan.',
  },

  /* ============================ SEO AUDIT ============================ */
  {
    route: '/seo-audit-services', slug: 'seo-audit', kind: 'service', group: 'seo', crumb: 'SEO Audit Services', parent: ['SEO Services', '/seo-services'], serviceType: 'Technical SEO audit',
    title: 'SEO Audit Services UK | Technical SEO Audit | The Fast Designs',
    description: 'Website SEO audit services: a technical SEO audit, on-page and content audit with a clear, prioritised fix list. Ideal before a redesign or site migration.',
    eyebrow: 'Technical SEO audit',
    h1: 'SEO audit services with <em>a fix list you can use.</em>',
    lead: 'Find out exactly why your website is not ranking. Our website SEO audit covers technical SEO, on-page SEO and content, then turns hundreds of possible issues into a short, prioritised list — so you or your developer know what to fix first.',
    stats: [['1–2 wks', 'typical audit time'], ['Prioritised', 'by impact and effort'], ['Video', 'walk-through included']],
    answer: 'An SEO audit is a structured check of everything that affects how Google crawls, understands and ranks your website. A technical SEO audit looks at indexing, speed, redirects, canonical tags and structured data; an on-page and content audit looks at titles, headings, internal links and whether each page matches search intent. The output should be a prioritised fix list, not a 100-page PDF.',
    introTitle: 'A technical SEO audit that does not end in a PDF nobody reads',
    rich: true,
    intro: [
      'Automated SEO tools are useful, but they flag hundreds of warnings without telling you which ones matter. Our <strong>SEO audit services</strong> combine a full technical crawl with a human review by a technical SEO consultant, so every recommendation is ranked by likely impact and the effort it will take.',
      'We look at your website the way Google does: can it find every important page, does it understand what each page is about, and is there anything stopping it from trusting your site? Then we look at it the way your customers do — speed on a phone, clear answers and an easy way to get in touch.',
      'If you want us to do the work, we can quote for the fixes. Many businesses use an audit before a <a href="/website-redesign">website redesign</a> or platform change, so the new site keeps — and improves on — the rankings of the old one.',
    ],
    servicesTitle: 'What our SEO audit covers',
    services: [
      ['code', 'Technical SEO audit', 'Crawlability, indexing, XML sitemaps, robots.txt, redirects, broken links, canonicals, hreflang and duplicate content.'],
      ['bolt', 'Speed & Core Web Vitals', 'Field and lab data for LCP, INP and CLS, with the specific images, scripts and templates causing problems.'],
      ['seo', 'On-page SEO review', 'Titles, meta descriptions, headings, internal links and keyword targeting for your most valuable pages.'],
      ['design', 'SEO content audit', 'Thin, duplicate and cannibalising pages identified, with a keep, merge, improve or remove decision for each.'],
      ['chart', 'Search Console analysis', 'The queries and pages gaining or losing clicks, and the quick wins sitting on page two.'],
      ['plug', 'Schema & AI search readiness', 'Structured data, entity signals and content structure that help Google and AI assistants cite your pages.'],
    ],
    sections: [
      {
        eyebrow: 'Migrations', title: 'Website migration SEO',
        html: [
          'Changing domain, platform or URL structure is one of the riskiest things you can do to your search traffic. A careful SEO website migration protects the rankings you have built. We benchmark your current traffic, map every old URL to its new home, check redirects before launch and monitor Search Console closely for the weeks after.',
          'Our SEO migration service works for moves between WordPress, Shopify, WooCommerce, Wix, Squarespace and custom builds — including projects where another agency is building the new site.',
        ],
      },
      {
        eyebrow: 'Deliverables', title: 'What you receive',
        html: ['Every SEO audit service includes:'],
        list: [
          'A prioritised fix list in a shared spreadsheet, grouped into quick wins, important fixes and longer-term projects.',
          'A recorded video walk-through explaining the biggest issues in plain English.',
          'Page-by-page recommendations for titles, meta descriptions and headings on your key pages.',
          'A content plan for missing pages that your competitors rank for.',
          'A follow-up call to answer questions from you or your developer.',
        ],
      },
    ],
    work: [],
    processTitle: 'How the SEO audit works',
    process: [
      ['Access', 'Day 1', 'You share read access to Google Search Console and Analytics. No passwords to your website are needed.'],
      ['Crawl', 'Days 2–4', 'A full technical crawl, speed tests and Search Console analysis.'],
      ['Review', 'Days 5–8', 'A technical SEO specialist reviews every issue and ranks it by impact.'],
      ['Handover', 'Week 2', 'Your fix list, video walk-through and follow-up call.'],
    ],
    whyTitle: 'Why choose our SEO audit service?',
    why: [
      ['Reviewed by a person', 'Every tool finding is checked by a technical SEO consultant.'],
      ['Developer-ready', 'Clear, specific fixes your developer can act on straight away.'],
      ['We can fix it too', 'As a web design and development team, we can implement the changes.'],
      ['Fixed price', 'A fixed quote based on the size of your website.'],
    ],
    faqs: [
      ['What is a technical SEO audit?', 'A technical SEO audit checks the parts of your website that affect how search engines crawl, index and render it, such as site speed, redirects, canonical tags, sitemaps, structured data and mobile usability.'],
      ['How long does an SEO audit take?', 'Most small business websites are audited within one to two weeks. Large ecommerce sites can take longer.'],
      ['How often should I get an SEO audit?', 'A full audit once a year is sensible for most businesses, plus a check before and after any redesign or platform change.'],
      ['Will you fix the problems you find?', 'We can. You can take the fix list to your own developer, or ask us for a fixed-price quote to implement it.'],
      ['Do you audit Shopify and WordPress sites?', 'Yes. We regularly audit WordPress, WooCommerce, Shopify, Wix, Squarespace and custom websites.'],
      ['What do you need from me?', 'Read access to Google Search Console and Google Analytics if you have them, plus a list of your most important services or products.'],
    ],
    ctaTitle: 'Book your SEO audit', ctaText: 'Send us your website and we will reply within 48 hours with a fixed price for your SEO audit.',
  },

  /* ============================ ECOMMERCE SEO ============================ */
  {
    route: '/ecommerce-seo', slug: 'ecommerce-seo', kind: 'service', group: 'seo', crumb: 'Ecommerce SEO', parent: ['SEO Services', '/seo-services'], serviceType: 'Ecommerce SEO',
    title: 'Ecommerce SEO Services UK | Shopify SEO Experts',
    description: 'Ecommerce SEO services for UK online shops: category and product page SEO, technical fixes, Shopify and WooCommerce SEO, and content that sells.',
    eyebrow: 'Ecommerce SEO agency UK',
    h1: 'Ecommerce SEO services that <em>sell more products.</em>',
    lead: 'More organic traffic to the pages that actually make you money. Our ecommerce SEO specialists optimise category pages, product pages and site structure for Shopify, WooCommerce and custom stores across the UK.',
    stats: [['Shopify', 'WooCommerce & custom'], ['Category-first', 'SEO strategy'], ['Free', 'store review']],
    answer: 'Ecommerce SEO is search engine optimisation for online shops. It focuses on category pages (which usually rank for the most valuable searches), product pages, site structure, faceted navigation, duplicate content, product schema and page speed. Done well, it brings in buyers who are ready to purchase, without paying for every click.',
    introTitle: 'An ecommerce SEO agency that understands online stores',
    rich: true,
    intro: [
      'Online shops have SEO problems that brochure websites never face: thousands of near-identical product pages, filters that create endless URLs, out-of-stock products and manufacturer descriptions copied across hundreds of other stores. Our <strong>ecommerce SEO services</strong> are built to solve exactly these.',
      'We start where the money is. For most stores, category pages target the searches with the most buying intent — “women’s waterproof walking boots” rather than a single product code — so we make those pages genuinely useful, well structured and properly linked. Then we fix the technical issues that waste Google’s time on your site.',
      'Because we also design and build online shops, our ecommerce SEO consultants can make template-level changes directly. See our <a href="/ecommerce-web-design">ecommerce web design</a> and <a href="/shopify-web-design">Shopify web design</a> services if your store needs more than SEO.',
    ],
    servicesTitle: 'Our ecommerce SEO services',
    services: [
      ['shop', 'Category page SEO', 'Keyword-led category structure, unique intro copy, FAQs and internal links on the pages that drive most revenue.'],
      ['design', 'Product page optimisation', 'Unique descriptions, titles, image alt text, reviews and Product schema for rich results.'],
      ['code', 'Technical ecommerce SEO', 'Faceted navigation, pagination, canonicals, duplicate content, out-of-stock handling and crawl budget.'],
      ['bolt', 'Speed for online stores', 'Apps, scripts and images trimmed so product pages load quickly on mobile.'],
      ['seo', 'Shopify SEO experts', 'Shopify-specific fixes for URL structures, collections, duplicate product paths and theme code.'],
      ['chart', 'Ecommerce SEO audit', 'A full review of your store with a prioritised fix list and keyword opportunities.'],
    ],
    sections: [
      {
        eyebrow: 'Strategy', title: 'Our ecommerce SEO strategy',
        html: ['Every store is different, but most ecommerce SEO strategies follow the same order of priorities:'],
        list: [
          '<strong>Fix the foundations</strong> — indexing, duplicate URLs, speed and structured data.',
          '<strong>Build the right categories</strong> — matched to how customers search, not just how your stock system is organised.',
          '<strong>Strengthen the money pages</strong> — unique copy, FAQs and internal links for your top categories and products.',
          '<strong>Create helpful content</strong> — buying guides and comparisons that earn links and support category pages.',
          '<strong>Earn authority</strong> — digital PR, supplier and partner links that are relevant to your products.',
        ],
      },
      {
        eyebrow: 'Platforms', title: 'Shopify, WooCommerce and Magento SEO',
        html: [
          'We work as Shopify SEO experts, WooCommerce SEO specialists and with custom and Magento stores. Each platform has its own quirks — Shopify’s collection-based product URLs, WooCommerce’s plugin bloat, Magento’s layered navigation — and our ecommerce SEO packages are tailored to the platform you use.',
        ],
      },
    ],
    work: ['crumb-and-crust', 'petal-stem', 'hillside-farm-shop'],
    workTitle: 'Online shops we have designed',
    workText: 'Ecommerce design concepts built with SEO-ready category and product templates.',
    processTitle: 'How our ecommerce SEO works',
    process: SEO_PROCESS,
    whyTitle: 'Why choose our ecommerce SEO company?',
    why: [
      ['Revenue-focused', 'We prioritise the pages and keywords that drive sales, not vanity traffic.'],
      ['Designers and developers', 'We can change templates and code, not just write recommendations.'],
      ['Platform experience', 'Shopify, WooCommerce, Magento and custom stores.'],
      ['Transparent reporting', 'Organic revenue, clicks and rankings for the categories that matter.'],
    ],
    faqs: [
      ['What is ecommerce SEO?', 'Ecommerce SEO is the process of improving an online shop so its category and product pages rank in search engines for searches made by people ready to buy.'],
      ['Is Shopify good for SEO?', 'Shopify is a solid platform for SEO, but it has limitations such as fixed URL structures and duplicate product paths. A Shopify SEO expert can work around most of them.'],
      ['Should I write my own product descriptions?', 'Yes, for your most important products. Copying manufacturer descriptions makes your pages near-identical to every other store selling the same items.'],
      ['How long does ecommerce SEO take?', 'Technical fixes can show results within weeks. Building category rankings in a competitive market usually takes three to nine months.'],
      ['Do you offer ecommerce SEO packages?', 'Yes. We offer a one-off ecommerce SEO audit and rolling monthly ecommerce SEO packages, both quoted at a fixed price after a free review.'],
      ['Can you help with Google Shopping?', 'We optimise product data and schema, which supports free Google Shopping listings. Paid Shopping campaigns are outside our core service.'],
    ],
    ctaTitle: 'Grow your online shop’s organic sales', ctaText: 'Get a free ecommerce SEO review and a fixed-price plan within 48 hours.',
  },

  /* ============================ WORDPRESS SEO ============================ */
  {
    route: '/wordpress-seo-services', slug: 'wordpress-seo', kind: 'service', group: 'seo', crumb: 'WordPress SEO Services', parent: ['SEO Services', '/seo-services'], serviceType: 'WordPress SEO',
    title: 'WordPress SEO Services UK | WordPress SEO Expert',
    description: 'WordPress SEO services from a WordPress SEO expert: speed fixes, plugin set-up, technical SEO, schema and on-page SEO for UK WordPress websites.',
    eyebrow: 'WordPress SEO agency',
    h1: 'WordPress SEO services from <em>people who build WordPress.</em>',
    lead: 'WordPress can rank brilliantly — or be dragged down by slow themes, plugin clutter and duplicate pages. Our WordPress SEO consultants fix the technical issues, set up your SEO plugin properly and optimise every important page.',
    stats: [['Speed', 'and Core Web Vitals fixes'], ['Plugin', 'set-up done properly'], ['Free', 'WordPress SEO check']],
    answer: 'WordPress SEO is the process of optimising a WordPress website for search engines. It includes choosing and configuring an SEO plugin, fixing speed and Core Web Vitals, cleaning up archives and duplicate pages, adding schema markup, and optimising titles, content and internal links. Most WordPress SEO problems come from themes and plugins, not WordPress itself.',
    introTitle: 'A WordPress SEO expert, not just an SEO plugin',
    rich: true,
    intro: [
      'Installing an SEO plugin is not the same as doing SEO. Many WordPress sites we review have a plugin showing green lights while Google struggles with slow page builders, thousands of tag and attachment pages, and broken redirects from old redesigns. Our <strong>WordPress SEO services</strong> fix the causes, not just the scores.',
      'As a <a href="/wordpress-web-design">WordPress web design</a> team, we know the platform from the inside: themes, page builders, caching, hosting and the database. That means our WordPress SEO consultant can make changes safely on staging, test them and deploy them without breaking your site.',
      'Whether you run a local service business, a WooCommerce shop or a busy blog, we tailor the WordPress SEO work to the pages that bring you customers.',
    ],
    servicesTitle: 'Our WordPress SEO services',
    services: [
      ['bolt', 'WordPress speed optimisation', 'Caching, image compression, script clean-up and hosting advice for faster Core Web Vitals.'],
      ['plug', 'SEO plugin configuration', 'Yoast, Rank Math or SEOPress set up properly: titles, sitemaps, archives, breadcrumbs and schema.'],
      ['code', 'Technical WordPress SEO', 'Thin archive pages, attachment URLs, redirects, canonicals and indexing problems fixed.'],
      ['seo', 'On-page WordPress SEO', 'Keyword-led titles, headings, internal links and content updates for your key pages and posts.'],
      ['shop', 'WooCommerce SEO', 'Category structure, product schema and filter URLs for WordPress online shops.'],
      ['care', 'WordPress SEO maintenance', 'Monthly updates, monitoring and SEO improvements so your rankings do not slip.'],
    ],
    sections: [
      {
        eyebrow: 'Plugins', title: 'What is the best SEO plugin for WordPress?',
        html: [
          'Yoast SEO, Rank Math and SEOPress are all good choices, and any of them will handle titles, meta descriptions, XML sitemaps and basic schema. The plugin matters far less than how it is configured. We usually recommend keeping the plugin you already have, unless it is causing conflicts, and focusing on the settings most sites get wrong: noindexing thin archives, consistent title templates and clean breadcrumbs.',
        ],
      },
      {
        eyebrow: 'Common issues', title: 'Common WordPress SEO problems we fix',
        list: [
          'Heavy page builders and sliders that make mobile pages slow.',
          'Tag, category, author and attachment pages indexed with no useful content.',
          'Two SEO plugins fighting over the same settings.',
          'Old URLs from a previous redesign returning 404 errors.',
          'Duplicate homepage versions (www, non-www, http, https, /index.php).',
          'Images uploaded at full camera size with no alt text.',
        ],
      },
    ],
    work: ['brightsmile-dental', 'summit-roofing', 'hartley-cole'],
    workTitle: 'WordPress website designs',
    workText: 'WordPress design concepts built with clean code and SEO in mind.',
    processTitle: 'How our WordPress SEO works',
    process: SEO_PROCESS,
    whyTitle: 'Why choose our WordPress SEO agency?',
    why: [
      ['WordPress developers', 'We build WordPress sites, so we can fix themes and plugins safely.'],
      ['Speed specialists', 'Fast WordPress is our default, not an upsell.'],
      ['Staging first', 'Every change is tested before it reaches your live site.'],
      ['Clear reporting', 'Monthly updates on rankings, clicks and enquiries.'],
    ],
    faqs: [
      ['Is WordPress good for SEO?', 'Yes. WordPress powers a large share of the web and can rank very well, as long as the theme, plugins and hosting are chosen with speed and SEO in mind.'],
      ['Do I need an SEO plugin for WordPress?', 'Yes. A plugin such as Yoast SEO, Rank Math or SEOPress handles titles, meta descriptions, sitemaps and basic schema. Pick one and configure it carefully.'],
      ['Why is my WordPress site slow?', 'The most common causes are heavy page builders, too many plugins, unoptimised images and cheap hosting. We identify the specific causes on your site.'],
      ['Can you do SEO on my existing WordPress site?', 'Yes. We work on WordPress websites built by other agencies and freelancers, as well as our own.'],
      ['Do you offer WordPress SEO maintenance?', 'Yes. Our monthly WordPress SEO service combines updates, backups and monitoring with ongoing SEO improvements.'],
    ],
    ctaTitle: 'Get your WordPress site ranking', ctaText: 'Send us your WordPress site for a free SEO check and a fixed-price plan within 48 hours.',
  },

  /* ============================ INDUSTRY SEO ============================ */
  {
    route: '/seo-for-small-business', slug: 'industry-seo', kind: 'service', group: 'seo', crumb: 'SEO by Industry', parent: ['SEO Services', '/seo-services'], serviceType: 'Industry SEO',
    title: 'SEO for Dentists, Law Firms, Accountants & Trades | UK',
    description: 'SEO for small businesses by industry: dental SEO, law firm SEO, SEO for accountants, plumber and roofing SEO, restaurant SEO and estate agent SEO in the UK.',
    eyebrow: 'SEO for small businesses',
    h1: 'SEO for small businesses, <em>tailored to your industry.</em>',
    lead: 'A dentist, a solicitor and a roofer all need SEO — but their customers search in completely different ways. We tailor SEO to your sector, from dental SEO and law firm SEO to SEO for accountants, trades, restaurants and estate agents.',
    stats: [['Sector', 'specific keyword research'], ['Local', 'and national SEO'], ['Free', 'industry SEO review']],
    answer: 'Industry SEO means shaping keyword research, content and local SEO around how customers in a particular sector search and decide. Dentists need treatment pages and reviews, law firms need trustworthy practice-area content, trades need fast mobile pages and the map pack, and restaurants need menus, bookings and local listings that Google can read.',
    introTitle: 'Why one-size-fits-all SEO does not work',
    rich: true,
    intro: [
      'Generic SEO packages treat every business the same. But a family looking for a new dentist reads reviews and checks treatment prices; someone with a burst pipe wants a phone number in seconds; a business owner choosing an accountant compares expertise and fees. Our <strong>SEO for small business</strong> work starts by understanding these differences.',
      'We research the searches that bring customers in your sector, study the businesses already ranking in your area and build the pages, profiles and trust signals your industry needs. Below are the sectors we work with most often — if yours is not listed, <a href="/get-a-quote">ask us anyway</a>.',
    ],
    servicesTitle: 'SEO by industry',
    services: [
      ['care', 'SEO for dentists', 'Dental SEO services with treatment pages, local SEO for dentists, patient reviews and NHS/private clarity.'],
      ['design', 'Law firm SEO', 'SEO for law firms and solicitors with practice-area pages, author expertise and local visibility.'],
      ['chart', 'SEO for accountants', 'Accountant SEO focused on services, sectors and locations, plus content that answers tax and business questions.'],
      ['pin', 'Plumber & roofing SEO', 'Trade SEO for plumbers, roofers, electricians and builders: emergency searches, service areas and the map pack.'],
      ['shop', 'SEO for restaurants', 'Restaurant and hotel SEO: menus, booking links, local listings and “near me” searches.'],
      ['ux', 'Estate agent SEO', 'SEO for estate agents with area guides, valuation pages and local authority.'],
    ],
    sections: [
      {
        eyebrow: 'Healthcare', title: 'Dental SEO and healthcare SEO',
        html: [
          'Patients search by treatment and location: “emergency dentist Ipswich”, “Invisalign cost”, “private dentist near me”. Our dental SEO services build clear treatment pages with prices or price ranges, optimise your Google Business Profile for each clinic, and help you collect genuine patient reviews. The same approach works for physios, opticians, clinics and therapists — always written carefully, with no misleading medical claims.',
          'Need a new practice website as well? See our <a href="/dental-website-design">dental website design</a> service.',
        ],
      },
      {
        eyebrow: 'Professional services', title: 'SEO for law firms, accountants and financial advisers',
        html: [
          'Legal and financial searches are high-value and trust-sensitive. Google expects clear expertise, real authors and accurate information. We create practice-area and service pages that explain your approach, show who will handle the work and answer the questions clients ask before they call — from “conveyancing solicitor near me” to “accountant for limited company”.',
          'Pair it with a professional website from our <a href="/law-firm-website-design">law firm website design</a> service.',
        ],
      },
      {
        eyebrow: 'Trades', title: 'SEO for plumbers, roofers, electricians and builders',
        html: [
          'Trade customers often search on a phone, in a hurry. Plumber SEO and roofing SEO are about winning the map pack, having a page for every service and area you cover, loading instantly and making it effortless to call. We combine local SEO with fast, mobile-first service pages and a steady flow of Google reviews.',
          'See also our <a href="/trades-website-design">trades website design</a> packages from £100.',
        ],
      },
      {
        eyebrow: 'Hospitality', title: 'SEO for restaurants, hotels and travel businesses',
        html: [
          'Diners and travellers compare menus, photos, prices and reviews before they book. Restaurant SEO focuses on your Google Business Profile, a crawlable menu (not a PDF), booking links, local listings and pages for events and occasions. Hotel and travel SEO adds room and experience pages, area guides and structured data. See our <a href="/restaurant-website-design">restaurant website design</a> service.',
        ],
      },
    ],
    work: ['brightsmile-dental', 'hartley-cole', 'summit-roofing', 'harbour-lights'],
    workTitle: 'Industry website designs',
    workText: 'Design concepts for dentists, solicitors, trades and restaurants, built with SEO-ready page structures.',
    processTitle: 'How our industry SEO works',
    process: SEO_PROCESS,
    whyTitle: 'Why choose us for industry SEO?',
    why: [
      ['Sector research first', 'Keyword and competitor research specific to your industry and area.'],
      ['Trust signals built in', 'Reviews, expertise and clear information that Google and customers expect.'],
      ['Websites and SEO together', 'We can build the industry pages your site is missing.'],
      ['Honest advice', 'If SEO is not the right investment for you yet, we will say so.'],
    ],
    faqs: [
      ['Do you offer SEO for dentists?', 'Yes. Our dental SEO services cover treatment pages, local SEO for each practice, Google Business Profile optimisation and patient review strategy.'],
      ['Do you do SEO for law firms?', 'Yes. We provide SEO for law firms and solicitors, focusing on practice-area pages, author expertise, local search and trustworthy content.'],
      ['Is SEO worth it for plumbers and roofers?', 'For most trades, yes. Local SEO brings in customers searching for exactly your service in your area, often with urgent needs.'],
      ['Do you offer SEO for accountants?', 'Yes. Accountant SEO focuses on your services, the sectors you specialise in and the locations you cover.'],
      ['Can you help restaurants with SEO?', 'Yes. Restaurant SEO includes Google Business Profile optimisation, crawlable menus, booking links and local listings.'],
      ['My industry is not listed. Can you still help?', 'Almost certainly. We work with a wide range of small businesses across the UK. Get in touch for a free review.'],
    ],
    ctaTitle: 'Get SEO built for your industry', ctaText: 'Tell us your sector and area. We will send a free SEO review and fixed-price plan within 48 hours.',
  },
];
