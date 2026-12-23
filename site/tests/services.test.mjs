import { test } from "node:test";
import assert from "node:assert/strict";
import { page } from "./support/page.mjs";

// The splash page and the three pages under it.
const SPLASH = "services/index.html";
const PAGES = {
  web: "services/web/index.html",
  software: "services/custom-software/index.html",
  research: "services/content-research/index.html",
};
const ALL = [SPLASH, ...Object.values(PAGES)];
const count = (html, re) => (html.match(re) ?? []).length;

test("services: the splash page and its three pages build, one h1 each", () => {
  for (const path of ALL) {
    const html = page(path);
    assert.equal(count(html, /<h1[\s>]/g), 1, `${path} should have exactly one h1`);
    assert.match(html, /<main id="main"/, `${path} lost its main landmark`);
  }
  assert.match(page(SPLASH), /<title>Services and pricing for insurance agencies \| InsurePages<\/title>/);
  // The web title quotes the website starting price, so it moves with it.
  assert.match(page(PAGES.web), /<title>Insurance agency website design, from \$699 \| InsurePages<\/title>/);
});

test("services splash: one card per service page, each linking through", () => {
  const html = page(SPLASH);
  const cards = html.match(/<article[\s\S]*?<\/article>/g) ?? [];
  assert.equal(cards.length, 3, "three service-area cards");
  const want = [
    ["/services/web/", "See web services →", ["$699", "$249", "$25"]],
    ["/services/custom-software/", "See custom software →", ["$399 to $1,000+", "$299", "By quote"]],
    ["/services/content-research/", "See content and research →", ["$299 to $1,000+", "$25"]],
  ];
  want.forEach(([href, label, prices], i) => {
    const card = cards[i];
    assert.ok(card.includes(`href="${href}"`), `card ${i + 1} should link to ${href}`);
    assert.ok(card.includes(label), `card ${i + 1} lost its button label`);
    for (const price of prices) assert.ok(card.includes(price), `card ${i + 1} lost ${price}`);
  });
  // The hero's jump links land on the cards.
  for (const id of ["web", "software", "research"]) {
    assert.match(html, new RegExp(`href="#${id}"`), `no jump link to #${id}`);
    assert.match(html, new RegExp(`<article[^>]*id="${id}"`), `no card with id ${id}`);
  }
});

test("service pages: the right numbered sections, in order, with every price", () => {
  const want = {
    web: [
      ["websites", ["Template-designed site", "$699", "100% custom website", "$1,100"]],
      ["seo", ["SEO audit", "$299", "SEO + content", "$399", "Google Business Profile", "$249"]],
      ["content", ["Ongoing monthly content", "$25"]],
    ],
    software: [
      ["tools", ["Consultation", "Free", "Custom builds", "$399 to $1,000+"]],
      ["software", ["CRM recommendation &amp; selection", "$299", "CRM implementation &amp; customization", "$799"]],
      ["automation", ["Automation build", "By quote"]],
    ],
    research: [
      ["research", ["Custom market research", "$299 to $1,000+"]],
      ["content", ["Ongoing monthly content", "$25"]],
    ],
  };
  for (const [key, sections] of Object.entries(want)) {
    const html = page(PAGES[key]);
    const bands = html.match(/<section[^>]*class="[^"]*\bband\b[^"]*"[\s\S]*?<\/section>/g) ?? [];
    assert.equal(bands.length, sections.length, `${key}: section count`);
    sections.forEach(([id, texts], i) => {
      const band = bands[i];
      assert.match(band, new RegExp(`^<section[^>]*id="${id}"`), `${key}: section ${i + 1} should be #${id}`);
      // Numbered 01, 02, 03 down the page, whatever the service.
      assert.match(band, new RegExp(`>\\s*0${i + 1}\\s*</span>`), `${key}: section ${i + 1} is misnumbered`);
      for (const text of texts) assert.ok(band.includes(text), `${key} #${id} lost "${text}"`);
      // Every section shows an example, and its button reaches the contact band.
      assert.match(band, /<figure[^>]*aria-label="Example: /, `${key} #${id} has no example`);
      assert.match(band, /href="#contact"/, `${key} #${id} button should land on #contact`);
      // The hero's jump link lands here.
      assert.match(html, new RegExp(`href="#${id}"`), `${key}: no jump link to #${id}`);
    });
  }
});

test("service pages: a way back up and across, and both ways to start", () => {
  for (const [key, path] of Object.entries(PAGES)) {
    const html = page(path);
    assert.match(html, /<nav[^>]*aria-label="Breadcrumb"[^>]*>\s*<a[^>]*href="\/services\/"/, `${key}: breadcrumb`);
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    for (const [other, otherPath] of Object.entries(PAGES)) {
      if (other === key) continue;
      const href = `/${otherPath.replace("index.html", "")}`;
      assert.ok(main.includes(`href="${href}"`), `${key} should link across to ${href}`);
    }
  }
  for (const path of ALL) {
    const html = page(path);
    const band = html.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)?.[0];
    assert.ok(band, `${path} has no #contact band`);
    for (const url of ["https://share.kiwiform.com/to/ofwodo6p", "https://formrobin.com/f/344no93"]) {
      assert.match(
        band,
        new RegExp(`href="${url.replace(/[.\/]/g, "\\$&")}"[^>]*target="_blank"[^>]*rel="noopener"`),
        `${path} contact band should open ${url} in a new tab`
      );
    }
  }
});

test("services: the header marks the section, and the footer lists the pages", () => {
  assert.match(page(SPLASH), /href="\/services\/"[^>]*aria-current="page"[^>]*>Services<\/a>/);
  for (const path of Object.values(PAGES)) {
    // An ancestor of the page, not the page: marked, but not as "page".
    assert.match(page(path), /<a class="sticker nav-link" href="\/services\/"[^>]*aria-current="true"[^>]*>Services<\/a>/);
  }
  const home = page();
  const site = home.match(/<nav[^>]*aria-label="Site"[^>]*>[\s\S]*?<\/nav>/)?.[0];
  assert.ok(site, "footer Site column missing");
  for (const href of ["/services/", "/services/web/", "/services/custom-software/", "/services/content-research/"]) {
    assert.ok(site.includes(`href="${href}"`), `footer Site column lost ${href}`);
  }
});

test("services: no placeholder price, no retired package price, house voice holds", () => {
  for (const path of ALL) {
    const html = page(path);
    assert.doesNotMatch(html, /\[PRICE\]/, `${path} ships a placeholder price`);
    assert.doesNotMatch(html, /\$499|\$599/, `${path} quotes a retired package price`);
    assert.doesNotMatch(html, /[\u2013\u2014]/, `em/en dash on ${path}`);
    // Starting prices are never presented as fixed ones.
    assert.match(html, /You get a firm quote before any work begins\./, `${path} lost the starting-price note`);
  }
});

test("the rest of the site points price questions at the services pages", () => {
  // Nothing outside the services pages still quotes the old packages.
  for (const path of ["index.html", "templates/index.html", "tools/index.html", "resources/index.html"]) {
    assert.doesNotMatch(page(path), /\$499|\$599|Every package/, `${path} still quotes the old packages`);
  }
  const templates = page("templates/index.html");
  assert.match(templates, /Template site from \$699/);
  assert.match(templates, /Custom site from \$1,100/);
  assert.match(templates, /href="\/services\/web\/"[^>]*>See web services →/);
  assert.match(page("tools/index.html"), /href="\/services\/"[^>]*>What it costs</);
});
