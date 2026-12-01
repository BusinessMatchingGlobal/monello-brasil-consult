import { test, expect } from "bun:test";
import { JSDOM } from "jsdom";
import { loadCatalogue, startPageTranslator, translateSubtree, lookup } from "./pageTranslator";

// Markup shaped like the banner, preferences panel and floating button Iubenda inserts.
const VENDOR = `
<div id="iubenda-cs-banner" class="iubenda-cs-default-floating iubenda-cs-visible">
  <div class="iubenda-cs-container"><div class="iubenda-cs-content">
    <p class="iub-p">Read our <a class="iubenda-cs-cookie-policy-lnk" href="/privacy" title="Privacy Policy">Privacy Policy</a></p>
    <a class="vendor-internal" href="/hr/br/About_us?x=1#a">Chi siamo</a>
    <button class="iubenda-cs-accept-btn" aria-label="Accetta">Accetta</button>
    <input type="button" value="Accetta">
    <textarea placeholder="Privacy Policy"></textarea>
  </div></div>
</div>
<div id="iubenda-iframe" class="iubenda-iframe-visible"><div id="iubenda-iframe-popup">
  <button id="iubFooterBtn" title="Privacy Policy">Privacy Policy</button><a href="/privacy">Privacy Policy</a>
</div></div>
<a class="iubenda-tp-btn iubenda-cs-preferences-link" href="/privacy" title="Privacy Policy">Privacy Policy</a>`;

const APP = `<div id="root"><main>
  <p id="app-text">Privacy Policy</p>
  <button id="app-button" aria-label="Privacy Policy">Privacy Policy</button>
  <a id="app-link" href="/hr/br/About_us?x=1#a">Privacy Policy</a>
  <footer><a id="legal" href="https://www.iubenda.com/privacy-policy/22477622" target="_blank">Privacy Policy</a> <span id="note" data-no-translate>(na engleskom)</span></footer>
</main></div>`;

const flush = () => new Promise(resolve => setTimeout(resolve, 0));

function page(path) {
  const dom = new JSDOM(`<!doctype html><html><head><title>t</title></head><body>${APP}</body></html>`, { url: `https://businessmatching.global${path}` });
  globalThis.MutationObserver = dom.window.MutationObserver;
  globalThis.window = dom.window;
  return dom.window.document;
}

function insertVendor(doc) {
  const holder = doc.createElement("div");
  holder.innerHTML = VENDOR;
  const nodes = [...holder.children];
  nodes.forEach(n => doc.body.appendChild(n));
  return nodes;
}

test("Croatian pages leave Iubenda DOM inserted after translation starts exactly as served", async () => {
  const doc = page("/hr/br/analysis");
  await loadCatalogue("/hr/br/analysis");
  const croatian = lookup("Privacy Policy");
  expect(croatian).toBeTruthy();
  expect(croatian).not.toBe("Privacy Policy");

  const observer = startPageTranslator(doc);
  const nodes = insertVendor(doc);
  const served = nodes.map(n => n.outerHTML);
  await flush();
  expect(nodes.map(n => n.outerHTML)).toEqual(served);

  // Later vendor updates: new children, changed text and changed attributes stay untouched too.
  const banner = doc.getElementById("iubenda-cs-banner");
  const late = doc.createElement("a");
  late.setAttribute("href", "/privacy");
  late.setAttribute("title", "Privacy Policy");
  late.textContent = "Privacy Policy";
  banner.querySelector(".iubenda-cs-content").appendChild(late);
  banner.querySelector(".iub-p").firstChild.data = "Privacy Policy";
  doc.getElementById("iubFooterBtn").setAttribute("aria-label", "Privacy Policy");
  doc.querySelector(".iubenda-tp-btn").setAttribute("href", "/hr/br/privacy");
  const updated = nodes.map(n => n.outerHTML);
  await flush();
  expect(nodes.map(n => n.outerHTML)).toEqual(updated);
  expect(late.getAttribute("href")).toBe("/privacy");
  expect(late.hasAttribute("data-cross-edition")).toBe(false);
  // A direct pass over a vendor root or one of its text nodes changes nothing either.
  translateSubtree(banner);
  translateSubtree(late.firstChild);
  translateSubtree(doc.body);
  expect(nodes.map(n => n.outerHTML)).toEqual(updated);

  // Ordinary app content beside it is still translated and routed.
  expect(doc.getElementById("app-text").textContent).toBe(croatian);
  expect(doc.getElementById("app-button").textContent).toBe(croatian);
  expect(doc.getElementById("app-button").getAttribute("aria-label")).toBe(croatian);
  expect(doc.getElementById("app-link").getAttribute("href")).toBe("/hr/About_us?x=1#a");
  expect(doc.getElementById("app-link").hasAttribute("data-cross-edition")).toBe(true);
  // The app's own legal link is not vendor DOM: label translated, destination and language note kept.
  expect(doc.getElementById("legal").textContent).toBe(croatian);
  expect(doc.getElementById("legal").getAttribute("href")).toBe("https://www.iubenda.com/privacy-policy/22477622");
  expect(doc.getElementById("note").textContent).toBe("(na engleskom)");

  // App content rendered after the vendor DOM is still translated.
  const later = doc.createElement("p");
  later.textContent = "Privacy Policy";
  doc.querySelector("main").appendChild(later);
  await flush();
  expect(later.textContent).toBe(croatian);
  observer.disconnect();
});

test("other display languages keep their existing handling of the same DOM", async () => {
  for (const [path, privacy, accept] of [
    ["/de", "Datenschutzerklärung", "Akzeptieren"],
    ["/es", "Política de privacidad", "Aceptar"],
    ["/fr", "Politique de confidentialité", "Accepter"],
  ]) {
    const doc = page(path);
    await loadCatalogue(path);
    const observer = startPageTranslator(doc);
    insertVendor(doc);
    await flush();
    expect(doc.querySelector("#iubenda-cs-banner .iubenda-cs-cookie-policy-lnk").textContent).toBe(privacy);
    expect(doc.querySelector("#iubenda-cs-banner .iubenda-cs-accept-btn").textContent).toBe(accept);
    expect(doc.getElementById("iubFooterBtn").textContent).toBe(privacy);
    expect(doc.getElementById("app-text").textContent).toBe(privacy);
    observer.disconnect();
  }
});
