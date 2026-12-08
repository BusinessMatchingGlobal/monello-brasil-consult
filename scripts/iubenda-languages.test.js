import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { LEGAL_DOCUMENTS, getFooterNavigation, legalLinks } from "../src/lib/siteNavigation.ts";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

describe("Iubenda language alignment", () => {
  test("each published language links its own Iubenda documents", () => {
    const expected = {
      en: ["22477622", "terms-and-conditions"],
      it: ["32646575", "termini-e-condizioni"],
      pt: ["16979386", "termos-e-condicoes"],
      de: ["12628537", "nutzungsbedingungen"],
      es: ["60387317", "condiciones-de-uso"],
      fr: ["90988126", "conditions-generales"],
    };
    for (const [lang, [id, terms]] of Object.entries(expected)) {
      expect(legalLinks(lang)).toEqual({
        privacy: `https://www.iubenda.com/privacy-policy/${id}`,
        cookies: `https://www.iubenda.com/privacy-policy/${id}/cookie-policy`,
        terms: `https://www.iubenda.com/${terms}/${id}`,
      });
    }
  });

  test("DE/ES/FR footers, on both the Italian and the Portuguese layout, never link another language's documents", () => {
    const iubenda = (content, site) => getFooterNavigation(content, site).flatMap(g => g.children ?? []).map(l => l.href).filter(h => h.includes("iubenda.com"));
    for (const site of ["de", "es", "fr"]) {
      for (const content of ["it", "pt"]) expect(iubenda(content, site)).toEqual(Object.values(legalLinks(site)));
    }
    for (const lang of ["en", "it", "pt"]) expect(iubenda(lang)).toEqual(Object.values(legalLinks(lang)));
  });

  test("Polish has no hosted documents yet: it links the English set and flags the destination language", () => {
    expect(legalLinks("pl")).toEqual(legalLinks("en"));
    for (const content of ["it", "pt"]) {
      const hosted = getFooterNavigation(content, "pl").flatMap(g => g.children ?? []).filter(l => l.href.includes("iubenda.com"));
      expect(hosted.map(l => l.href)).toEqual(Object.values(legalLinks("en")));
      expect(hosted.map(l => l.languageNote)).toEqual(["(w języku angielskim)", "(w języku angielskim)", "(w języku angielskim)"]);
      const own = getFooterNavigation(content, content).flatMap(g => g.children ?? []).filter(l => l.href.includes("iubenda.com"));
      expect(hosted.map(l => l.label)).toEqual(own.map(l => l.label));
    }
  });

  test("Croatian has no hosted documents: it links the English set and flags the destination language", () => {
    expect(Object.keys(LEGAL_DOCUMENTS)).toEqual(["en", "it", "pt", "de", "es", "fr"]);
    expect(legalLinks("hr")).toEqual(legalLinks("en"));
    for (const content of ["it", "pt"]) {
      const hosted = getFooterNavigation(content, "hr").flatMap(g => g.children ?? []).filter(l => l.href.includes("iubenda.com"));
      expect(hosted.map(l => l.href)).toEqual(Object.values(legalLinks("en")));
      expect(hosted.map(l => l.languageNote)).toEqual(["(na engleskom)", "(na engleskom)", "(na engleskom)"]);
      // The note stays out of the label, which is the exact key of the catalogue translation.
      const own = getFooterNavigation(content, content).flatMap(g => g.children ?? []).filter(l => l.href.includes("iubenda.com"));
      expect(hosted.map(l => l.label)).toEqual(own.map(l => l.label));
    }
    for (const site of ["en", "it", "pt", "de", "es", "fr"]) {
      expect(getFooterNavigation(site === "en" || site === "pt" ? site : "it", site).flatMap(g => g.children ?? []).some(l => l.languageNote)).toBe(false);
    }
  });

  test("the page language is set from the address before the single Iubenda snippet loads", () => {
    const setter = html.indexOf('<script id="bmg-html-lang">');
    const snippets = html.match(/embeds\.iubenda\.com\/widgets\//g) ?? [];
    expect(snippets.length).toBe(1);
    expect(setter).toBeGreaterThan(-1);
    expect(setter).toBeLessThan(html.indexOf("embeds.iubenda.com/widgets/"));

    const code = html.match(/<script id="bmg-html-lang">([\s\S]*?)<\/script>/)[1];
    const langFor = pathname => {
      const document = { documentElement: { lang: "en" } };
      new Function("location", "document", code)({ pathname }, document);
      return document.documentElement.lang;
    };
    const cases = {
      "/": "en", "/About_us": "en", "/frequently-asked-questions": "en",
      "/it": "it", "/it/About_us": "it", "/domande-frequenti": "it",
      "/pt": "pt-BR", "/pt/perguntas-frequentes": "pt-BR", "/brasilexportacao": "pt-BR",
      "/de": "de", "/de/br": "de", "/de/brasilexportacao": "de", "/de/haeufig-gestellte-fragen": "de",
      "/es/": "es", "/es/br/About_us": "es", "/es/preguntas-frecuentes": "es",
      "/fr": "fr", "/fr/br": "fr", "/fr/foire-aux-questions": "fr",
      "/hr": "en", "/hr/br": "en", "/hr/brasilexportacao": "en", "/hr/cesto-postavljana-pitanja": "en",
      "/pl": "en", "/pl/br": "en", "/pl/brasilexportacao": "en", "/pl/najczesciej-zadawane-pytania": "en",
      "/nl": "en",
    };
    for (const [path, lang] of Object.entries(cases)) expect(langFor(path)).toBe(lang);
  });
});
