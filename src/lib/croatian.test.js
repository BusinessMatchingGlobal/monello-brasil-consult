import { describe, expect, test } from "bun:test";
import { DISPLAY_HREFLANG, DISPLAY_HTML_LANG, DISPLAY_OG_LOCALE, SITE_LANG_LABEL, SITE_LANG_NAME, assistantUiLanguage, displayPathFor, parseDisplayPath } from "./displayLang";
import { availablePageLanguages } from "./langPath";
import { FAQ_PATHS, faqLangForPath, faqRoutePath } from "./faqPages";
import { canonicalUrl } from "./useCanonical";
import { crossEditionArticle } from "./pageTranslator";
import { buildSitemap } from "../../scripts/sitemap";
import hr from "../data/displayTranslations/hr.json";
import hrFaq from "../../editorial-review/faq/hr.json";

const SITE = "https://businessmatching.global";

describe("Croatian display language", () => {
  test("completed ten-batch catalogue has 3312 source keys", () => {
    expect(Object.keys(hr)).toHaveLength(3312);
    expect(hr["b5cafd6a.28"]).toBe("Savjetovanje o izvozu između Europe i Brazila | BMG");
    expect(hr["f5fc34c8.2d"]).toBe("Potrebno je prihvatiti Izjavu o zaštiti osobnih podataka.");
    expect(hr["b661a84e.1d"]).toBe("Verba volant, scripta manent.");
  });
  test("label and locale metadata", () => {
    expect(SITE_LANG_LABEL.hr).toBe("HR");
    expect(SITE_LANG_NAME.hr).toBe("Hrvatski");
    expect(DISPLAY_HTML_LANG.hr).toBe("hr");
    expect(DISPLAY_HREFLANG.hr).toBe("hr-HR");
    expect(DISPLAY_OG_LOCALE.hr).toBe("hr_HR");
  });
  test("catalogue holds nonblank strings without Devanagari or Bengali remnants", () => {
    expect(Object.values(hr).every(v => typeof v === "string" && v.trim().length > 0)).toBe(true);
    expect(/[\u0900-\u097f\u0980-\u09ff]/u.test(JSON.stringify(hr))).toBe(false);
    expect(hrFaq.sections.flatMap(section => section.items)).toHaveLength(22);
    expect(/[\u0900-\u097f\u0980-\u09ff]/u.test(JSON.stringify(hrFaq))).toBe(false);
  });
  test("Croatian assistant requests carry the Croatian UI hint in both business directions", () => {
    expect(assistantUiLanguage("it", "hr")).toBe("hr");
    expect(assistantUiLanguage("pt", "hr")).toBe("hr");
  });
  test("other assistant editions retain their existing content-language hint", () => {
    for (const lang of ["it", "en", "pt"]) {
      expect(assistantUiLanguage(lang)).toBe(lang);
      for (const display of ["de", "es", "fr"]) expect(assistantUiLanguage(lang, display)).toBe(lang);
    }
  });
  test("routes keep the source business direction", () => {
    expect(parseDisplayPath("/hr/Our_Services")).toMatchObject({ variant: "eu", contentLang: "it", basename: "/hr" });
    expect(parseDisplayPath("/hr/br/servicos/verificar")).toMatchObject({ variant: "br", contentLang: "pt", basename: "/hr/br" });
    expect(parseDisplayPath("/hr/brasilexportacao")).toMatchObject({ variant: "export", contentLang: "pt" });
    expect(displayPathFor("hr", "pt", "/before-you-choose")).toBe("/hr/br/before-you-choose");
  });
  test("branded FAQ path", () => {
    expect(FAQ_PATHS.hr).toBe("/hr/cesto-postavljana-pitanja");
    expect(faqLangForPath("/hr/cesto-postavljana-pitanja")).toBe("hr");
    expect(faqRoutePath("hr")).toBe("/cesto-postavljana-pitanja");
  });
  test("switches offer HR where published", () => {
    expect(availablePageLanguages("/hr/cesto-postavljana-pitanja")).toContain("hr");
    expect(availablePageLanguages("/brasilexportacao")).toContain("hr");
    expect(availablePageLanguages("/pt/before-you-choose")).toEqual(["pt", "hr", "pl"]);
    expect(availablePageLanguages("/hr/br/before-you-choose")).toEqual(["pt", "hr", "pl"]);
  });
  test("translated export page canonical is self-referential", () => {
    expect(canonicalUrl("/brasilexportacao", SITE, "/brasilexportacao", `${SITE}/brasilexportacao`, "hr")).toBe(`${SITE}/hr/brasilexportacao`);
  });
  test("/hr/br article links use the common /hr article", () => {
    const r = parseDisplayPath("/hr/br/analysis");
    expect(crossEditionArticle("/hr/br/bahia", r)).toBe("/hr/bahia");
    expect(crossEditionArticle("/pt/bahia_br", r)).toBe("/hr/bahia");
    expect(crossEditionArticle("/hr/br/Our_Services", r)).toBeNull();
    expect(crossEditionArticle("/de/br/bahia", parseDisplayPath("/de/br/analysis"))).toBeNull();
  });
  test("sitemap lists HR clusters with hr-HR", () => {
    const xml = buildSitemap();
    for (const p of ["/hr", "/hr/br", "/hr/brasilexportacao", "/hr/cesto-postavljana-pitanja"]) expect(xml).toContain(`<loc>${SITE}${p}</loc>`);
    expect(xml).toContain(`hreflang="hr-HR" href="${SITE}/hr/br"`);
  });
});
