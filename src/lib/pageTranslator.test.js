import { test, expect } from "bun:test";
import { JSDOM } from "jsdom";
import { loadCatalogue, translateSubtree, lookup } from "./pageTranslator";
import { readFileSync } from "node:fs";

test("translating nested inline copy preserves the original link and consent state", async () => {
  const dom = new JSDOM('<body><p><span>Não começamos entregando uma lista de importadores tirada de um banco de dados. Começamos com um </span><span><a href="/pt/servicos/a-europa-vale-a-pena#check-up">Check-up Europa</a>: dados de comércio atualizados sobre os produtos do seu cliente (fluxos de importação, preços, origem dos concorrentes, os países onde a demanda realmente está), lidos à luz da capacidade do seu cliente. Se a Europa não vale a pena agora, você recebe essa resposta por escrito, e seu cliente evita pagar para descobrir do jeito mais caro.</span></p><input type="checkbox">');
  const doc = dom.window.document;
  const link = doc.querySelector("a");
  const checkbox = doc.querySelector("input");
  const before = doc.querySelector("p").textContent;
  await loadCatalogue("/de/br/Partner_Program");
  translateSubtree(doc.body);
  expect(doc.querySelector("a")).toBe(link);
  expect(link.getAttribute("href")).toBe("/de/br/servicos/a-europa-vale-a-pena#check-up");
  expect(doc.querySelector("input")).toBe(checkbox);
  expect(checkbox.checked).toBe(false);
  expect(doc.querySelector("p").textContent).not.toBe(before);
  const after = doc.querySelector("p").textContent;
  translateSubtree(doc.body);
  expect(doc.querySelector("p").textContent).toBe(after);
});

test("source-language pages are not translated", async () => {
  const dom = new JSDOM('<body><a href="/pt/privacy">Contato</a></body>');
  const before = dom.window.document.body.textContent;
  await loadCatalogue("/pt");
  translateSubtree(dom.window.document.body);
  expect(dom.window.document.body.textContent).toBe(before);
  expect(dom.window.document.querySelector("a").getAttribute("href")).toBe("/pt/privacy");
});

for (const tail of ["About_us", "Transfer_the_method", "ethics", "fly", "privacy", "sample-report", "news"]) {
  test(`Croatian Brazil context shares /hr/${tail} and preserves query/hash`, async () => {
    const dom = new JSDOM(`<body><a href="/hr/br/${tail}?review=1#section">Link</a></body>`);
    await loadCatalogue("/hr/br/analysis");
    translateSubtree(dom.window.document.body);
    const link = dom.window.document.querySelector("a");
    expect(link.getAttribute("href")).toBe(`/hr/${tail}?review=1#section`);
    expect(link.hasAttribute("data-cross-edition")).toBe(true);
  });
}

for (const [from, to] of [
  ["/hr/services/is-brazil-worth-it", "/hr/servizi/il-brasile-conviene"],
  ["/hr/services/prepare-your-entry", "/hr/servizi/preparare-ingresso"],
  ["/hr/servicos/a-europa-vale-a-pena", "/hr/br/servicos/a-europa-vale-a-pena"],
  ["/hr/servicos/preparar-a-entrada", "/hr/br/servicos/preparar-a-entrada"],
]) {
  test(`Croatian CTA ${from} retains its business direction`, async () => {
    const dom = new JSDOM(`<body><a href="${from}?review=1#check-up">Link</a></body>`);
    await loadCatalogue("/hr");
    translateSubtree(dom.window.document.body);
    expect(dom.window.document.querySelector("a").getAttribute("href")).toBe(`${to}?review=1#check-up`);
  });
}

test("Croatian topic consent and genuine export services use separate editions", async () => {
  const dom = new JSDOM('<body><a href="/privacy">Privacy</a><a href="/hr/br/servicos/verificar">Offer</a></body>');
  await loadCatalogue("/hr/br/analysis");
  translateSubtree(dom.window.document.body);
  expect([...dom.window.document.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual(["/hr/privacy", "/hr/br/servicos/verificar"]);
});

test("Croatian textarea translation preserves user-entered values", async () => {
  const dom = new JSDOM('<body><textarea placeholder="Descrivi brevemente la tua esigenza">User text to keep</textarea></body>');
  const textarea = dom.window.document.querySelector("textarea");
  textarea.value = "User-entered Croatian text";
  await loadCatalogue("/hr/fly");
  translateSubtree(dom.window.document.body);
  expect(textarea.value).toBe("User-entered Croatian text");
  expect(textarea.textContent).toBe("User text to keep");
  expect(textarea.placeholder).not.toBe("Descrivi brevemente la tua esigenza");
});

test("Pix 2024 spending is 346 million reais in Italian and every display language", async () => {
  const source = readFileSync(new URL("../pages/analysis/Pix.tsx", import.meta.url), "utf8");
  const match = source.match(/\{ p: "(Il metodo che nessuno finanzia\..*?)" \}/);
  expect(match).not.toBeNull();
  if (!match) return;
  const paragraph = JSON.parse('"' + match[1] + '"');
  expect(paragraph).toContain("R$346 milioni nel 2024");
  for (const [lang, amount] of [
    ["de", "346 Millionen R$ im Jahr 2024"],
    ["es", "346 millones de reales en 2024"],
    ["fr", "346 millions de R$ en 2024"],
  ]) {
    await loadCatalogue(`/${lang}/pix`);
    expect(lookup(paragraph)).toContain(amount);
  }
});