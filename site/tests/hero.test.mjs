import { test } from "node:test";
import assert from "node:assert/strict";
import { page } from "./support/page.mjs";

test("hero: headline, lede, and CTA link map", () => {
  const html = page();
  assert.match(html, /If they can't find you, they'll find/);
  assert.match(html, /another agent\./);
  // The home page carries no prices; the hero sends price questions to the
  // services page instead.
  assert.match(html, /href="\/services\/"[^>]*>See services →/);
  assert.doesNotMatch(html, /\$\d/, "a dollar price is back on the home page");
  // Schedule a call goes to the hosted form in a new tab (spec CTA link map)
  assert.match(
    html,
    /href="https:\/\/formrobin\.com\/f\/344no93"[^>]*target="_blank"[^>]*>[\s\S]{0,40}?Schedule a call/
  );
});

test("trust strip has all four items", () => {
  const html = page();
  for (const item of [
    "Live in a couple weeks",
    "SEO from day one",
    "You own the site",
    "No long-term contracts",
  ]) {
    assert.match(html, new RegExp(item));
  }
});
