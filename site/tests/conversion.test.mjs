import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { page } from "./support/page.mjs";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");

test("home page has no pricing section, and nothing links to one", () => {
  const html = page();
  assert.doesNotMatch(html, /id="pricing"/);
  // The package tiers left the home page with the section.
  assert.doesNotMatch(html, /A call every quarter to look at what's working/);
  // No page may keep a link to the removed anchor.
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : []
    );
  for (const file of walk(dist)) {
    if (file.includes(`${sep}demos${sep}`)) continue;
    assert.doesNotMatch(readFileSync(file, "utf-8"), /href="\/?#pricing"/, `dangling #pricing link in ${file}`);
  }
});

test("contact: two paths, hidden embed driven by the card's own button", () => {
  const html = page();
  assert.match(html, /id="contact"/);
  // the embed host is hidden — it only exists to build the popup trigger
  assert.match(
    html,
    /data-kiwiform-live="cmtd4evv70ap0dqpgd3y66f2w"[^>]*hidden|hidden[^>]*data-kiwiform-live="cmtd4evv70ap0dqpgd3y66f2w"/
  );
  // the visible button is a real link to the hosted form, so no JS still reaches it
  assert.match(
    html,
    /href="https:\/\/share\.kiwiform\.com\/to\/ofwodo6p"[^>]*data-kiwi-trigger|data-kiwi-trigger[^>]*href="https:\/\/share\.kiwiform\.com\/to\/ofwodo6p"/
  );
  assert.match(html, /Answer a few questions →/);
  // embed.js is NOT statically present — the lazy loader injects it
  assert.doesNotMatch(html, /<script[^>]*src="https:\/\/share\.kiwiform\.com/);
  assert.match(html, /"https:\/\/share\.kiwiform\.com"/); // origin held by the loader
  assert.match(html, /"\/embed\.js"/); // …joined on at load time
  // the embed's modal gets dialog semantics bolted on before it is shown
  assert.match(html, /aria-modal/);
  // second path → the hosted call form
  assert.match(html, /href="https:\/\/formrobin\.com\/f\/344no93"[^>]*>[\s\S]{0,40}?Schedule a call →/);
});
