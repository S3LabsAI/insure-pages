import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { page } from "./support/page.mjs";
import { reports, REPORT_CONTACT } from "../src/data/reports.mjs";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");

test("/reports/ links every report and offers the free custom report", () => {
  const html = page("reports/index.html");
  for (const r of reports) {
    assert.ok(html.includes(`href="/reports/${r.slug}/"`), `/reports/ should link ${r.slug}`);
    assert.ok(existsSync(join(dist, r.image.src)), `${r.image.src} is missing`);
  }
  assert.ok(html.includes(`href="${REPORT_CONTACT.customReport}"`), "custom report button is missing");
  assert.match(html, /Get a free custom report/);
  assert.match(html, /id="contact"/);
});

test("the header's Market research link opens /reports/ and marks it current", () => {
  assert.match(page("index.html"), /<a class="sticker nav-link" href="\/reports\/"[^>]*>Market research<\/a>/);
  assert.match(page("reports/index.html"), /<a class="sticker nav-link" href="\/reports\/"[^>]*aria-current="page"[^>]*>Market research<\/a>/);
  assert.match(page(`reports/${reports[0].slug}/index.html`), /<a class="sticker nav-link" href="\/reports\/"[^>]*aria-current="true"[^>]*>Market research<\/a>/);
});

for (const r of reports) {
  test(`${r.slug}: report content, scripts and no source branding`, () => {
    const html = page(`reports/${r.slug}/index.html`);
    assert.match(html, /<main id="main" class="srs/);
    assert.doesNotMatch(html, /\bGOAL\b|goal-wordmark/, "source site branding leaked in");
    assert.ok(html.includes(`href="${REPORT_CONTACT.customReport}"`), "custom report band is missing");
    if (r.kind === "map") {
      assert.match(html, /src="\/reports\/js\/heatmap\.js"/);
      const cfg = JSON.parse(html.match(/<script type="application\/json" id="report-config">([\s\S]*?)<\/script>/)[1]);
      for (const key of ["geo", "attrs"]) {
        assert.match(cfg[key], /^\/reports\/data\//, `${key} should load from /reports/data/`);
        assert.ok(existsSync(join(dist, cfg[key])), `${cfg[key]} is missing`);
      }
    } else {
      assert.match(html, /src="\/reports\/js\/brief\.js"/);
    }
    // Every internal link on the page lands on a built file.
    for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const file = href.endsWith("/") ? join(dist, href, "index.html") : join(dist, href);
      assert.ok(existsSync(file), `${r.slug} links to ${href}, which is not built`);
    }
  });
}

test("the map script and its modules ship", () => {
  for (const f of ["heatmap.js", "format.js", "brief.js", "vendor/d3-zoom.min.js"]) {
    assert.ok(existsSync(join(dist, "reports/js", f)), `reports/js/${f} is missing`);
  }
  assert.match(readFileSync(join(dist, "reports/js/heatmap.js"), "utf-8"), /from '\.\/format\.js'/);
});
