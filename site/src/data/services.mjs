// The services InsurePages sells and the three pages they are grouped into.
// Everything on /services/ and its three sub-pages derives from this file:
// the numbered sections, the price tiles, the splash cards, the jump links
// and the "More services" cards. To change a price, change it here, then in
// public/llms.txt (tests/llms.test.mjs fails until the two agree).
//
// Every price is a starting price or a typical range. A service with no
// published price carries `label: "Pricing"` and `price: "By quote"` rather
// than a placeholder.

export const CONTACT = {
  form: "https://share.kiwiform.com/to/ofwodo6p",
  call: "https://formrobin.com/f/344no93",
};

export const services = {
  websites: {
    id: "websites",
    short: "Websites",
    from: "from $699",
    eyebrow: "Website design & build",
    title: "A site that turns searches into quote requests.",
    lede: "Start from one of our insurance templates and make it yours, or have us design from a blank page. Either way it is written for you, reads right on a phone, and is built so everyone can use it.",
    bullets: [
      "Pages written for you, line of business by line of business",
      "Click-to-call and quote forms that reach your inbox",
      "Set up so Google can find you",
      "You own the site and the domain",
    ],
    prices: [
      {
        name: "Template-designed site",
        label: "Starting at",
        price: "$699",
        note: "One of our insurance templates, fitted to your brand.",
      },
      {
        name: "100% custom website",
        label: "Starting at",
        price: "$1,100",
        note: "Designed from scratch, with working forms and your Google reviews built in.",
      },
    ],
    cta: "Start a website →",
    link: { href: "/templates/", text: "Browse the templates →" },
    example: "website",
  },
  seo: {
    id: "seo",
    short: "SEO",
    from: "from $249",
    eyebrow: "SEO",
    title: "Show up when someone nearby searches for coverage.",
    lede: "We look at how your agency shows up on Google today, tell you in plain English what is holding it back, and fix it. Start with an audit, or pair it with content.",
    bullets: [
      "A written audit of your site and your local listings",
      "Fixes listed in the order worth doing them",
      "Page titles, descriptions and structure cleaned up",
      "Google Business Profile set up or tuned",
    ],
    prices: [
      { name: "SEO audit", label: "Starting at", price: "$299" },
      { name: "SEO + content", label: "Starting at", price: "$399" },
      { name: "Google Business Profile", label: "Starting at", price: "$249" },
    ],
    cta: "Get an SEO audit →",
    link: { href: "/tools/", text: "Try the free SEO tools →" },
    example: "seo",
  },
  content: {
    id: "content",
    short: "Content",
    from: "from $25/mo",
    eyebrow: "Content",
    title: "Fresh pages every month, without writing a word.",
    lede: "A site that keeps publishing keeps getting found. We write insurance content for your site every month, around the questions your clients actually ask.",
    bullets: [
      "Articles and page updates written for your market",
      "Topics picked from what people search for",
      "Every piece reviewed by a person before it goes live",
      "Posted to your site for you",
    ],
    prices: [
      {
        name: "Ongoing monthly content",
        label: "Starting at",
        price: "$25",
        unit: "/mo",
        note: "Want it tied to an audit first? See SEO + content, starting at $399.",
      },
    ],
    cta: "Start monthly content →",
    example: "content",
  },
  tools: {
    id: "tools",
    short: "Custom tools",
    from: "from $399",
    eyebrow: "Custom software & tools",
    title: "The tool you keep wishing existed, built for how you work.",
    lede: "Quote estimators, intake forms, client portals, internal dashboards. If your team keeps doing something by hand, there is a good chance we can build a tool for it. The first conversation is free.",
    bullets: [
      "A free consultation to scope the idea",
      "A quote before any work starts",
      "Built to work with the software you already use",
      "Handed over with a walkthrough for your team",
    ],
    prices: [
      { name: "Consultation", label: "Always", price: "Free" },
      { name: "Custom builds", label: "Typical range", price: "$399 to $1,000+" },
    ],
    cta: "Book a free consultation →",
    example: "tool",
  },
  software: {
    id: "software",
    short: "Software & CRM",
    from: "from $299",
    eyebrow: "Software recommendation & implementation",
    title: "The right CRM, picked and set up for you.",
    lede: "There are hundreds of tools sold to agencies. We help you choose the one that fits how you sell and service, then set it up so your team actually uses it.",
    bullets: [
      "A review of how your team works today",
      "A shortlist with a straight recommendation",
      "Pipelines, fields and templates set up to match",
      "A walkthrough for the team at handoff",
    ],
    prices: [
      { name: "CRM recommendation & selection", label: "Starting at", price: "$299" },
      { name: "CRM implementation & customization", label: "Starting at", price: "$799" },
    ],
    cta: "Find the right CRM →",
    link: { href: "/resources/", text: "See 300+ agency tools →" },
    example: "crm",
  },
  automation: {
    id: "automation",
    short: "Automation",
    from: "by quote",
    eyebrow: "Automation",
    title: "Hand the repetitive work to software.",
    lede: "New-lead follow-up, renewal reminders, review requests, copying data between systems. We map the busywork and automate it, so your team spends its time on clients.",
    bullets: [
      "A map of where your team's time goes today",
      "Automations that connect the tools you already pay for",
      "Tested with your team before anything goes live",
      "Plain notes on what each automation does",
    ],
    prices: [
      {
        name: "Automation build",
        label: "Pricing",
        price: "By quote",
        note: "Scoped on a call. You get a firm quote before any work begins.",
      },
    ],
    cta: "Automate something →",
    example: "automation",
  },
  research: {
    id: "research",
    short: "Market research",
    from: "from $299",
    eyebrow: "Market research",
    title: "Know your market before you spend on it.",
    lede: "Custom research on the areas, lines and competitors that matter to your agency, so your next marketing dollar goes where it can work.",
    bullets: [
      "A snapshot of your local market and who you are up against",
      "Where the demand is for the lines you write",
      "Clear recommendations, not a data dump",
      "Scoped to the questions you need answered",
    ],
    prices: [
      { name: "Custom market research", label: "Typical range", price: "$299 to $1,000+" },
    ],
    cta: "Scope a research project →",
    example: "research",
  },
};

// The three service pages. `sections` lists the services each page details,
// in order. Content is sold on two pages: Content & research carries the full
// section, and Web carries a shorter one (`short: true`) that links across.
export const areas = [
  {
    slug: "web",
    href: "/services/web/",
    anchor: "web",
    n: "01",
    color: "red",
    name: "Web",
    sticker: "Web services",
    jump: "websites, SEO, content",
    lead: "Get found online, and turn the visit into",
    mark: "a quote request.",
    lede: "Your website, where it ranks, and the content that keeps both working. Start with a new site, or fix the one you have.",
    rows: [
      {
        name: "Website design & build",
        desc: "One of our templates made yours, or 100% custom",
        label: "Starting at",
        price: "$699",
      },
      {
        name: "SEO",
        desc: "Audits, SEO + content, and your Google Business Profile",
        label: "Starting at",
        price: "$249",
      },
      {
        name: "Content",
        desc: "New insurance pages on your site every month",
        label: "Starting at",
        price: "$25",
        unit: "/mo",
      },
    ],
    cta: "See web services →",
    example: "website",
    sections: [
      { service: "websites", color: "red" },
      { service: "seo", color: "yellow" },
      { service: "content", color: "blue", short: true },
    ],
    title: "Websites, SEO and content for insurance agencies | InsurePages",
    description:
      "Insurance agency websites from $699, SEO audits from $299 and monthly content from $25 a month. See what each one includes and where the price starts.",
  },
  {
    slug: "custom-software",
    href: "/services/custom-software/",
    anchor: "software",
    n: "02",
    color: "green",
    name: "Custom software",
    sticker: "Custom software",
    jump: "tools, CRM, automation",
    lead: "Software that fits how your agency",
    mark: "actually works.",
    lede: "The right tools picked, set up and connected, and a custom one built when nothing off the shelf fits. The first conversation is free.",
    rows: [
      {
        name: "Custom software & tools",
        desc: "Quote estimators, client portals, dashboards",
        label: "Free consultation · builds",
        price: "$399 to $1,000+",
      },
      {
        name: "Software selection & CRM",
        desc: "The right CRM recommended, then set up for your team",
        label: "Starting at",
        price: "$299",
      },
      {
        name: "Automation",
        desc: "Follow-up, reminders and data entry handled for you",
        label: "Pricing",
        price: "By quote",
      },
    ],
    cta: "See custom software →",
    example: "tool",
    sections: [
      { service: "tools", color: "green" },
      { service: "software", color: "red" },
      { service: "automation", color: "yellow" },
    ],
    title: "Custom software, CRM setup and automation for insurance agencies | InsurePages",
    description:
      "Custom tools from $399, CRM selection from $299 and setup from $799, and automation for the repetitive work. The first consultation is free.",
  },
  {
    slug: "content-research",
    href: "/services/content-research/",
    anchor: "research",
    n: "03",
    color: "lavender",
    name: "Content & research",
    sticker: "Content & research",
    jump: "market research, content",
    lead: "Know your market, then",
    mark: "publish for it.",
    lede: "Research that shows where the demand is for the lines you write, and monthly content written around what it finds.",
    rows: [
      {
        name: "Market research",
        desc: "Your area, your lines and who you are up against",
        label: "Typical range",
        price: "$299 to $1,000+",
      },
      {
        name: "Content",
        desc: "Articles and page updates, reviewed by a person",
        label: "Starting at",
        price: "$25",
        unit: "/mo",
      },
    ],
    cta: "See content and research →",
    example: "research",
    sections: [
      { service: "research", color: "lavender" },
      { service: "content", color: "blue" },
    ],
    title: "Market research and content for insurance agencies | InsurePages",
    description:
      "Custom market research from $299 and monthly insurance content from $25 a month, written around where the demand is for the lines you write.",
  },
];

// What the Web page shows in place of the full Content section.
export const contentShort = {
  lede: "A site that keeps publishing keeps getting found. We write insurance content for your site every month, and every piece is reviewed by a person before it goes live.",
  note: "Pairs with SEO + content above, starting at $399.",
  link: { href: "/services/content-research/#content", text: "See how content works →" },
};

export const steps = [
  { n: "1", color: "red", name: "Talk", text: "Tell us what the agency needs. A conversation costs nothing." },
  { n: "2", color: "yellow", name: "Quote", text: "We come back with a plan and a price before any work begins." },
  { n: "3", color: "green", name: "Build", text: "We do the work and show you as we go. You send notes, we revise." },
  { n: "4", color: "blue", name: "Hand over", text: "It goes live, and it is yours. No long-term contracts." },
];
