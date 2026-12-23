// State reports: one entry per report page under /reports/<slug>/.
//
// The report content (maps, tables, methods) lives in src/data/reports/<slug>.html,
// taken from the state reporting site and restyled by src/styles/reports.css.
// The map pages load their data from public/reports/data/ through the
// <script id="report-config"> block inside that file.
//
// Everything on /reports/ (cards, counts, hero stats) derives from this list.

// Where report requests and calls go. `customReport` is the free custom report
// request form in the AutomateNexus CRM ("Free custom report request"), which
// files each request as a contact tagged "Custom report request". Change it
// here and every button on the reports pages follows.
export const REPORT_CONTACT = {
  customReport: "https://app.automatenexuscrm.com/form/s/custom-report",
  call: "https://formrobin.com/f/344no93",
};

export const reports = [
  {
    slug: "oklahoma-home-risk",
    state: "Oklahoma",
    kind: "map",
    label: "Interactive map",
    edition: "October 2026",
    short: "Home risk map",
    title: "Oklahoma Home Risk Map",
    card: "Check severe weather and wildfire risk across 664 ZIP codes and 77 counties.",
    description:
      "Severe weather and wildfire risk to homes for every Oklahoma ZIP code and county, with the ZIP codes that combine lower risk and strong homeowner demographics.",
    image: { src: "/images/reports/oklahoma.png", width: 1100, height: 592, alt: "Oklahoma counties colored by severe weather tier" },
  },
  {
    slug: "texas-home-value-size",
    state: "Texas",
    kind: "map",
    label: "Interactive map",
    edition: "December 2026",
    short: "Home value and size",
    title: "Texas Home Value and Size Targeting Report",
    card: "Homes under $500,000 and under 2,500 square feet by ZIP code, with the top 50 target ZIPs.",
    description:
      "Where the Texas homes valued under $500,000 and smaller than 2,500 square feet are, ZIP code by ZIP code. Built to pick the ZIP codes for a home campaign aimed at that part of the market, with the same list at two other pairs of thresholds.",
    image: { src: "/images/reports/texas.png", width: 600, height: 569, alt: "Texas counties shaded by qualifying homes" },
  },
  {
    slug: "maryland-homeowner-market",
    state: "Maryland",
    kind: "map",
    label: "Interactive map",
    edition: "November 2026",
    short: "Homeowner market",
    title: "Maryland Homeowner Market Brief",
    card: "Owner occupancy, household income and home value by ZIP code, with prime target ZIPs.",
    description:
      "Where owner-occupied, higher-income households are concentrated in Maryland, ZIP code by ZIP code, and which ZIP codes hold homes valued under $400,000. Built to decide which ZIP codes to target or expand into for home and auto.",
    image: { src: "/images/reports/maryland.png", width: 600, height: 325, alt: "Maryland counties shaded by home value band" },
  },
  {
    slug: "illinois-hail-exposure",
    state: "Illinois",
    kind: "map",
    label: "Interactive map",
    edition: "October 2026",
    short: "Hail exposure",
    title: "Illinois Hail Exposure Report",
    card: "Hail exposure by county and ZIP code, with 72 Tier 1 target ZIPs led by the southwest Chicago suburbs.",
    description:
      "Where roof-damaging hail and owner-occupied homes overlap, 2021 to 2026. All 102 counties scored, and the 484 ZIP codes in the top 15 counties ranked into three targeting tiers.",
    image: { src: "/images/reports/illinois.png", width: 600, height: 1040, alt: "Illinois counties colored by hail tier" },
  },
  {
    slug: "california-brush-fire-risk",
    state: "California",
    kind: "brief",
    label: "Research brief",
    edition: "July 2026",
    short: "Brush fire risk",
    title: "California Brush Fire Risk by ZIP Code",
    card: "Brush fire risk tier for every populated ZIP code, with the Extreme and High tier ZIPs and county exposure.",
    description:
      "Brush fire risk tiers for all 1,803 populated California ZIP codes from FEMA National Risk Index tract data, with the Extreme and High tier ZIP codes, county exposure and how the score compares with commercial wildfire models.",
    image: { src: "/images/reports/california-fire.png", width: 600, height: 693, alt: "Dot map of California ZIP codes colored by brush fire tier" },
  },
  {
    slug: "california-demographics",
    state: "California",
    kind: "brief",
    label: "Research brief",
    edition: "July 2026",
    short: "Demographics",
    title: "California Demographics by ZIP Code",
    card: "Income, homeownership, age and vehicles for every populated ZIP code, with prime target ZIPs and urban renter cores.",
    description:
      "Household income, homeownership, age and vehicles for all 1,803 populated California ZIP codes, with the prime target ZIP codes and the household screens that set ZIP targeting apart from county targeting.",
    image: { src: "/images/reports/california-demographics.png", width: 600, height: 693, alt: "Dot map of California ZIP codes shaded by household income" },
  },
];

export const reportStates = [...new Set(reports.map((r) => r.state))];
