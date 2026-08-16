import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const html = await readFile("static/index.html", "utf8");

test("the page has one primary heading", () => {
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
});

test("every blank-target link protects the opener", () => {
  const links = html.match(/<a[\s\S]*?>/g) ?? [];
  const externalLinks = links.filter((link) => link.includes('target="_blank"'));

  assert.ok(externalLinks.length > 0);
  for (const link of externalLinks) {
    assert.match(link, /rel="[^"]*noreferrer[^"]*"/);
  }
});

test("primary sections have matching navigation anchors", () => {
  for (const id of ["work", "about", "contact"]) {
    assert.match(html, new RegExp(`id="${id}"`));
    assert.match(html, new RegExp(`href="#${id}"`));
  }
});

test("the public profile avoids private personal details", () => {
  const privateTerms = ["salary", "mortgage", "children", "health", "weight"];

  for (const term of privateTerms) {
    assert.ok(!html.toLowerCase().includes(term));
  }
});
