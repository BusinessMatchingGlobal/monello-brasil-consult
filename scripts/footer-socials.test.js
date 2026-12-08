import { test, expect } from "bun:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { JSDOM } from "jsdom";
import { renderTargets } from "./prerender-render";

const THREADS_URL = "https://www.threads.com/@business_matching_global";
const THREADS_LABEL = "Threads (@business_matching_global)";
const X_URL = "https://x.com/B_M_Global";
const X_LABEL = "X (@B_M_Global)";
const LANGS = ["/", "/it", "/pt", "/de", "/es", "/fr", "/de/br", "/hr", "/hr/br", "/pl", "/pl/br"];

function sameAsOf(doc) {
  for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) {
    let data;
    try {
      data = JSON.parse(script.textContent);
    } catch {
      continue;
    }
    const nodes = Array.isArray(data) ? data : [data];
    for (const node of nodes) {
      const graph = node?.["@graph"];
      const items = Array.isArray(graph) ? graph : [node];
      for (const item of items) {
        if (item && Array.isArray(item.sameAs)) return item.sameAs;
      }
    }
  }
  return [];
}

test("footer shows Threads once, right after X, with the same link behaviour, in every language", async () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "bmg-footer-socials-"));
  fs.copyFileSync("index.html", path.join(outDir, "index.html"));
  const targets = LANGS.map(url => ({
    url,
    file: path.join(outDir, url === "/" ? "index.html" : path.join(url.slice(1), "index.html")),
  }));
  expect(await renderTargets(targets, outDir)).toBe(LANGS.length);

  for (const [i, target] of targets.entries()) {
    const doc = new JSDOM(fs.readFileSync(target.file, "utf8")).window.document;
    const links = [...doc.querySelectorAll('footer a[aria-label]')];
    const threads = links.filter(a => a.getAttribute("aria-label") === THREADS_LABEL);
    expect(threads).toHaveLength(1);
    const link = threads[0];
    expect(link.getAttribute("href")).toBe(THREADS_URL);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.querySelector("svg path")?.getAttribute("d").startsWith("M12.186 24h-.007")).toBe(true);

    const labels = links.map(a => a.getAttribute("aria-label"));
    expect(labels.indexOf(THREADS_LABEL)).toBe(labels.indexOf(X_LABEL) + 1);

    const sameAs = sameAsOf(doc);
    expect(sameAs.filter(u => u === THREADS_URL)).toHaveLength(1);
    expect(sameAs.filter(u => u === X_URL)).toHaveLength(1);
    expect(new Set(sameAs).size).toBe(sameAs.length);
    void i;
  }
}, 60000);
