import { describe, expect, test } from "bun:test";
import { DISPLAY_HREFLANG, DISPLAY_HTML_LANG, DISPLAY_OG_LOCALE, SITE_LANGS, SITE_LANG_LABEL, SITE_LANG_NAME, assistantUiLanguage, displayPathFor, parseDisplayPath } from "./displayLang";
import { availablePageLanguages } from "./langPath";
import { FAQ_LABELS, FAQ_PATHS, faqLangForPath, faqRoutePath } from "./faqPages";
import { articleLanguage, canonicalUrl, utilityAlternates } from "./useCanonical";
import { croatianPreferredPath } from "./croatianPaths";
import { crossEditionArticle, loadCatalogue } from "./pageTranslator";
import { airportCountryDisplayName, airportDisplayLabel, countryDisplayName, countrySearchValue, displayText, normalizeSearch } from "./displayLabels";
import { COUNTRIES } from "./countries";
import { AIRPORTS } from "./airports";
import { defaultPhonePrefix } from "./flightPrefixes";
import { legalLinks, getFooterNavigation } from "./siteNavigation";
import { guideSchemaIdentity } from "../pages/DoingBusinessGuide";
import { buildSitemap } from "../../scripts/sitemap";
import pl from "../data/displayTranslations/pl.json";
import hr from "../data/displayTranslations/hr.json";
import de from "../data/displayTranslations/de.json";
import plFaq from "../../editorial-review/faq/pl.json";
import hrFaq from "../../editorial-review/faq/hr.json";

const SITE = "https://businessmatching.global";
const POLISH_LETTERS = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/;
// Letters Croatian has and Polish lacks: a leftover Croatian sentence would show them.
const CROATIAN_ONLY = /[čđšžČĐŠŽ]/;

describe("Polish edition", () => {
  test("catalogue includes all reference keys and allows Polish-specific copy", () => {
    const referenceKeys = new Set([...Object.keys(hr), ...Object.keys(de)]);
    expect([...referenceKeys].filter(key => !Object.hasOwn(pl, key))).toEqual([]);
    expect(Object.values(pl).every(v => typeof v === "string" && v.trim().length > 0)).toBe(true);
  });
  test("catalogue is written in Polish, with its diacritics and without Croatian leftovers", () => {
    const long = Object.values(pl).filter(v => v.length > 80);
    expect(long.filter(v => POLISH_LETTERS.test(v)).length / long.length).toBeGreaterThan(0.97);
    // Croatian-only letters may appear only inside names carried over from the source.
    const suspicious = Object.entries(pl).filter(([k, v]) => CROATIAN_ONLY.test(v) && v === hr[k] && v.length > 40);
    expect(suspicious).toEqual([]);
    expect(/\uFFFD/.test(JSON.stringify(pl))).toBe(false);
  });
  test("FAQ has the same 22 entries and sections as the approved editions", () => {
    expect(plFaq.sections.map(s => s.items.length)).toEqual(hrFaq.sections.map(s => s.items.length));
    expect(plFaq.sections.flatMap(s => s.items)).toHaveLength(22);
    expect(plFaq.sections.map(s => "intro" in s)).toEqual(hrFaq.sections.map(s => "intro" in s));
    for (const item of plFaq.sections.flatMap(s => s.items)) { expect(item.q.trim()).not.toBe(""); expect(item.a.trim()).not.toBe(""); }
    expect(plFaq.contact).toContain("info@businessmatching.global");
    expect(POLISH_LETTERS.test(plFaq.title + plFaq.subtitle + plFaq.closing)).toBe(true);
  });
  test("label and locale metadata", () => {
    expect(SITE_LANGS).toContain("pl");
    expect(SITE_LANG_LABEL.pl).toBe("PL");
    expect(SITE_LANG_NAME.pl).toBe("Polski");
    expect(DISPLAY_HTML_LANG.pl).toBe("pl");
    expect(DISPLAY_HREFLANG.pl).toBe("pl");
    expect(DISPLAY_OG_LOCALE.pl).toBe("pl_PL");
    expect(articleLanguage("it", "pl")).toBe("pl");
    expect(guideSchemaIdentity("pl").url).toBe(`${SITE}/pl/guides/doing-business-in-brazil`);
  });
  test("routes keep the source business direction", () => {
    expect(parseDisplayPath("/pl")).toMatchObject({ variant: "eu", contentLang: "it", basename: "/pl" });
    expect(parseDisplayPath("/pl/br/servicos/verificar")).toMatchObject({ variant: "br", contentLang: "pt", basename: "/pl/br" });
    expect(parseDisplayPath("/pl/brasilexportacao")).toMatchObject({ variant: "export", contentLang: "pt" });
    expect(canonicalUrl("/brasilexportacao", SITE, "/brasilexportacao", `${SITE}/brasilexportacao`, "pl")).toBe(`${SITE}/pl/brasilexportacao`);
  });
  test("FAQ address and language switching", () => {
    expect(FAQ_PATHS.pl).toBe("/pl/najczesciej-zadawane-pytania");
    expect(FAQ_LABELS.pl).toBe("Najczęściej zadawane pytania");
    expect(faqLangForPath("/pl/najczesciej-zadawane-pytania")).toBe("pl");
    expect(faqRoutePath("pl")).toBe("/najczesciej-zadawane-pytania");
    expect(availablePageLanguages("/pl/najczesciej-zadawane-pytania")).toContain("pl");
    expect(availablePageLanguages("/it/About_us")).toContain("pl");
    expect(availablePageLanguages("/brasilexportacao")).toContain("pl");
  });
  test("shared pages and articles reached from the Portuguese edition open the common /pl page", () => {
    for (const tail of ["/About_us", "/Transfer_the_method", "/ethics", "/fly", "/privacy", "/sample-report", "/news"]) {
      expect(croatianPreferredPath(displayPathFor("pl", "pt", tail))).toBe("/pl" + tail);
      expect(croatianPreferredPath("/pl" + tail)).toBeNull();
    }
    expect(croatianPreferredPath("/pl/br/bahia_br")).toBe("/pl/bahia");
    expect(crossEditionArticle("/pt/bahia_br", parseDisplayPath("/pl/br/analysis"))).toBe("/pl/bahia");
    for (const path of ["/pl/br", "/pl/br/Our_Services", "/pl/br/servicos/verificar", "/pl/br/before-you-choose", "/pl/brasilexportacao"]) expect(croatianPreferredPath(path)).toBeNull();
    expect(croatianPreferredPath("/pl/services/is-brazil-worth-it")).toBe("/pl/servizi/il-brasile-conviene");
    expect(croatianPreferredPath("/pl/servicos/preparar-a-entrada")).toBe("/pl/br/servicos/preparar-a-entrada");
    // Editions never leak into each other.
    expect(croatianPreferredPath("/hr/br/About_us")).toBe("/hr/About_us");
    expect(croatianPreferredPath("/de/br/About_us")).toBeNull();
  });
  test("legal links fall back to the English documents with a Polish note", () => {
    expect(legalLinks("pl")).toEqual(legalLinks("en"));
    const hosted = getFooterNavigation("it", "pl").flatMap(g => g.children ?? []).filter(l => l.href.includes("iubenda.com"));
    expect(hosted.map(l => l.languageNote)).toEqual(Array(3).fill("(w języku angielskim)"));
    expect(legalLinks("hr")).toEqual(legalLinks("en"));
    expect(legalLinks("de").privacy).toBe("https://www.iubenda.com/privacy-policy/12628537");
  });
  test("assistant hint, dial code and utility alternates", () => {
    expect(assistantUiLanguage("it", "pl")).toBe("pl");
    expect(assistantUiLanguage("pt", "pl")).toBe("pl");
    expect(defaultPhonePrefix("it", "pl")).toBe("+48");
    expect(defaultPhonePrefix("it", "hr")).toBe("+385");
    expect(utilityAlternates("/turismo")).toContainEqual({ hreflang: "pl", href: `${SITE}/pl/turismo` });
  });
  test("country and airport labels are Polish, searchable with or without diacritics, codes untouched", async () => {
    await loadCatalogue("/pl/fly");
    const byCode = code => COUNTRIES.find(c => c.code === code);
    expect(countryDisplayName(byCode("PL"), "pl")).toBe("Polska");
    expect(countryDisplayName(byCode("DE"), "pl")).toBe("Niemcy");
    expect(countryDisplayName(byCode("IT"), "pl")).toBe("Włochy");
    const find = s => COUNTRIES.filter(c => normalizeSearch(countrySearchValue(c, "pl")).includes(normalizeSearch(s))).map(c => c.code);
    expect(find("Włochy")).toEqual(["IT"]);
    expect(find("Wlochy")).toEqual(["IT"]);
    expect(find("Germany")).toEqual(["DE"]);
    expect(airportCountryDisplayName("Croazia", "pl")).toBe("Chorwacja");
    expect(airportCountryDisplayName("Svezia", "pl")).toBe("Szwecja");
    expect(airportCountryDisplayName("Armenia", "pl")).toBe("Armenia");
    const brazilian = AIRPORTS.find(a => a.uf && a.city && !a.isCity);
    expect(airportDisplayLabel(brazilian, "pl")).toBe(`${brazilian.city} (${brazilian.uf}) — ${brazilian.name}`);
    const area = AIRPORTS.find(a => a.isCity);
    expect(airportDisplayLabel(area, "pl")).toBe(`Lotniska – obszar ${area.city}`);
    expect(displayText("Minas Gerais e il retail italiano", "pl")).not.toBe("Minas Gerais e il retail italiano");
    await loadCatalogue("/it");
  });
  test("sitemap lists the Polish clusters", () => {
    const xml = buildSitemap();
    for (const p of ["/pl", "/pl/br", "/pl/brasilexportacao", "/pl/najczesciej-zadawane-pytania", "/pl/About_us"]) expect(xml).toContain(`<loc>${SITE}${p}</loc>`);
    expect(xml).toContain(`hreflang="pl" href="${SITE}/pl/br"`);
    expect(xml).toContain(`hreflang="hr-HR" href="${SITE}/hr/br"`);
  });
});

