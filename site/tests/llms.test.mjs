import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { page } from "./support/page.mjs";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const txt = () => page("llms.txt");

test("llms.txt ships in the spec's shape and links only to pages that exist", () => {
  assert.ok(existsSync(join(dist, "llms.txt")), "dist/llms.txt missing");
  const t = txt();
  const lines = t.split("\n");
  // One H1, then a blockquote summary, per llmstxt.org.
  assert.equal(lines[0], "# InsurePages");
  assert.equal((t.match(/^# /gm) ?? []).length, 1, "exactly one H1");
  assert.match(lines[2], /^> \S/, "line 3 should be the blockquote summary");
  // Below the first H2 every list item is a link with a description, and no
  // bare prose sits inside a section.
  const firstH2 = t.indexOf("\n## ");
  assert.ok(firstH2 > 0, "no H2 sections");
  for (const line of t.slice(firstH2).split("\n")) {
    if (!line.trim() || line.startsWith("## ")) continue;
    assert.match(line, /^- \[[^\]]+\]\(https?:\/\/[^)]+\): \S/, `not a link-list item: ${line}`);
  }
  // Every own-site URL resolves to a built page, and nothing noindexed is listed.
  for (const [, path] of t.matchAll(/https:\/\/www\.insurepages\.com(\/[^)\s]*)/g)) {
    assert.doesNotMatch(path, /^\/demos\//, `noindexed demo listed: ${path}`);
    assert.ok(existsSync(join(dist, path, "index.html")), `llms.txt links a page that does not exist: ${path}`);
  }
  // House voice.
  assert.doesNotMatch(t, /[\u2013\u2014]/, "em/en dash in llms.txt");
});

test("llms.txt stays in step with the site's prices and contact paths", () => {
  const t = txt();
  const home = page();
  // Each price llms.txt quotes is on the service page that sells it (the home
  // page carries no prices), so a pricing change fails here until both agree.
  const pricedOn = {
    "services/web/index.html": ["$699", "$1,100", "$299", "$399", "$249", "$25"],
    "services/custom-software/index.html": ["$399 to $1,000", "$299", "$799", "By quote"],
    "services/content-research/index.html": ["$299 to $1,000", "$25"],
  };
  for (const [path, prices] of Object.entries(pricedOn)) {
    const html = page(path);
    for (const price of prices) {
      assert.ok(html.includes(price), `${path} no longer shows ${price}`);
      const inTxt = price === "By quote" ? "Priced by quote" : price === "$25" ? "$25 a month" : price;
      assert.ok(t.includes(inTxt), `llms.txt lost ${inTxt}`);
    }
  }
  // The retired package prices are gone from both.
  for (const old of ["$499", "$599", "$75 a month"]) {
    assert.ok(!t.includes(old), `llms.txt still quotes the retired ${old}`);
  }
  for (const url of ["https://share.kiwiform.com/to/ofwodo6p", "https://formrobin.com/f/344no93"]) {
    assert.ok(t.includes(url), `llms.txt lost ${url}`);
    assert.ok(home.includes(url), `home page no longer links ${url}`);
  }
  assert.match(t, /a couple weeks/, "turnaround claim drifted from the site");
});
