import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { page } from "./support/page.mjs";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");

const head = (p) => {
  const html = page(p);
  return html.slice(0, html.indexOf("</head>"));
};

for (const p of ["index.html", "accessibility/index.html"]) {
  test(`${p} loads the Plausible script in <head>`, () => {
    const h = head(p);
    assert.match(
      h,
      /<script async src="https:\/\/plausible\.io\/js\/pa-lK6M6sRXqqg_n0MS_nKuV\.js"><\/script>/,
    );
    assert.match(h, /plausible\.init\(\)/);
  });
}

test("every demo loads the same Plausible script in <head>, exactly once", () => {
  // The demos are static files outside Base.astro, so each carries the tag
  // by hand. Same site, same script: a demo open shows up next to /templates/
  // in the one property. One tag per demo, or an open would count twice.
  const demosDir = join(dist, "demos");
  const shipped = existsSync(demosDir) ? readdirSync(demosDir) : [];
  assert.ok(shipped.length > 0, "no demos shipped");
  for (const slug of shipped) {
    const h = head(join("demos", slug, "index.html"));
    const tags =
      h.match(
        /<script async src="https:\/\/plausible\.io\/js\/pa-lK6M6sRXqqg_n0MS_nKuV\.js"><\/script>/g,
      ) ?? [];
    assert.equal(tags.length, 1, `${slug} should load Plausible exactly once in <head>`);
    assert.match(h, /plausible\.init\(\)/, `${slug} is missing the init shim`);
  }
});

test("every page loads the AutomateNexus visitor script once, last in <body>", () => {
  // The CRM's snippet, attribute for attribute: the site key says which CRM
  // site the visit belongs to, and data-consent="where_required" leaves out
  // visitors in the UK, Europe and the other places that ask for consent
  // first (the site has no consent banner, so they are never tracked). Astro pages get it from Base.astro; the demos carry it by hand
  // in their outer <body>, the same way they carry Plausible. The file walk
  // means a new page or a re-exported demo fails here until it has the tag.
  // (Astro writes a page's own module script after </html> on /templates/,
  // so this pins the tag to the closing </body>, not to the end of the file.)
  const TAG =
    /<script src="https:\/\/app\.automatenexuscrm\.com\/v\.js" data-site="vs_3e6fc7b3e63e4ee7ac676877bb95da3f" data-consent="where_required" async><\/script>\s*<\/body>/;
  const pages = readdirSync(dist, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".html"));
  assert.ok(pages.length >= 11, "expected the Astro pages and the demos");
  for (const p of pages) {
    const html = page(p);
    assert.equal(
      html.split("app.automatenexuscrm.com/v.js").length - 1,
      1,
      `${p} should load the visitor script exactly once`,
    );
    assert.match(html, TAG, `${p} should end its <body> with the visitor script`);
  }
});
