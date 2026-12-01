import { test, expect } from "bun:test";
import { articleLanguage, canonicalUrl, croatianArticlePath, SITE, utilityAlternates } from "./useCanonical";

test("Croatian article JSON-LD uses hr-HR rather than its Italian source language", () => {
  expect(croatianArticlePath("/Embraer_IT")).toBe("/Embraer");
  expect(articleLanguage("it", "hr")).toBe("hr-HR");
  expect(articleLanguage("it")).toBe("it-IT");
  expect(articleLanguage("en")).toBe("en");
});

for (const lang of ["de", "es", "fr"]) {
  test(`${lang} export canonical does not inherit the Portuguese override`, () => {
    expect(canonicalUrl("/brasilexportacao", SITE, `/${lang}/brasilexportacao`, `${SITE}/brasilexportacao`, lang))
      .toBe(`${SITE}/${lang}/brasilexportacao`);
  });
}

test("original Portuguese export canonical is unchanged", () => {
  expect(canonicalUrl("/brasilexportacao", SITE, "/brasilexportacao", `${SITE}/brasilexportacao`))
    .toBe("https://businessmatching.global/brasilexportacao");
});

test("ordinary canonical overrides remain authoritative", () => {
  expect(canonicalUrl("/privacy", SITE, "/fr/privacy", `${SITE}/fr/privacy`, "fr"))
    .toBe("https://businessmatching.global/fr/privacy");
});

for (const [source, group] of [["Embraer_IT", "Embraer"], ["AiJus_IT", "aiJus"], ["Amaro_IT", "amaro"], ["asuncion_it", "asuncion"], ["lima_it", "lima"], ["rare_it", "rare"]]) {
  test(`Croatian ${group} canonical uses its public article group`, () => {
    expect(canonicalUrl(`/${source}`, SITE, `/hr/${source}`, undefined, "hr")).toBe(`${SITE}/hr/${group}`);
  });
}
test("Croatian before-you-choose keeps the Portuguese source subject", () => {
  expect(canonicalUrl("/before-you-choose", SITE, "/hr/br/before-you-choose", undefined, "hr")).toBe(`${SITE}/hr/br/before-you-choose`);
});
test("Croatian distinct export services keep their Brazil edition", () => {
  expect(canonicalUrl("/servicos/verificar", SITE, "/hr/br/servicos/verificar", undefined, "hr")).toBe(`${SITE}/hr/br/servicos/verificar`);
});
for (const path of ["/turismo", "/newsletter/confirm"]) {
  test(`${path} shared alternate cluster includes reciprocal Croatian and Portuguese URLs`, () => {
    expect(utilityAlternates(path)).toContainEqual({ hreflang: "hr-HR", href: `${SITE}/hr${path}` });
    expect(utilityAlternates(path)).toContainEqual({ hreflang: "pt-BR", href: `${SITE}/pt${path}` });
  });
}