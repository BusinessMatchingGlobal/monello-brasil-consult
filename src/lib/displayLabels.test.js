import { test, expect } from "bun:test";
import { COUNTRIES } from "./countries";
import { countrySearchValue, normalizeSearch } from "./displayLabels";

const matchingCodes = (search, display) => COUNTRIES
  .filter(country => normalizeSearch(countrySearchValue(country, display)).includes(normalizeSearch(search)))
  .map(country => country.code);

test("Croatian country search finds Hrvatska with the original HR country code", () => {
  expect(matchingCodes("Hrvatska", "hr")).toEqual(["HR"]);
});

test("Croatian country search finds Njemačka with the original DE country code", () => {
  expect(matchingCodes("Njemačka", "hr")).toEqual(["DE"]);
  expect(matchingCodes("Njemacka", "hr")).toEqual(["DE"]);
});

test("Croatian searches retain country-code and original-name aliases", () => {
  expect(matchingCodes("Germany", "hr")).toEqual(["DE"]);
  expect(matchingCodes("HR Hrvatska", "hr")).toEqual(["HR"]);
});

test("other country editions retain their existing search values", () => {
  for (const country of COUNTRIES) {
    for (const display of [undefined, "de", "es", "fr"]) {
      expect(countrySearchValue(country, display)).toBe(`${country.code} ${country.name}`);
    }
  }
});
import { AIRPORTS } from "./airports";
import { airportCountryDisplayName, airportDisplayLabel, airportRegionLabel } from "./displayLabels";

const airport = (code) => AIRPORTS.find(a => a.code === code);
const firstIn = (country) => AIRPORTS.find(a => a.country === country && a.city && !a.isCity);
// Same haystack the combobox builds for Croatian: source fields plus the displayed label.
const airportCodesFor = (search, display) => AIRPORTS
  .filter(a => !a.isCity && normalizeSearch(
    `${a.code} ${a.name} ${a.city ?? ""} ${a.uf ?? ""} ${a.country ?? ""}${display === "hr" ? ` ${airportDisplayLabel(a, display)}` : ""}`,
  ).includes(normalizeSearch(search)))
  .map(a => a.code);

test("Croatian airport labels show the Croatian country name", () => {
  const expected = { Croazia: "Hrvatska", Norvegia: "Norveška", Svezia: "Švedska", Irlanda: "Irska", Armenia: "Armenija" };
  for (const [source, croatian] of Object.entries(expected)) {
    const a = firstIn(source);
    expect(airportCountryDisplayName(source, "hr")).toBe(croatian);
    expect(airportRegionLabel(a, "hr")).toBe(croatian);
    expect(airportDisplayLabel(a, "hr")).toBe(`${a.city} (${croatian}) — ${a.name}`);
  }
});

test("region-coded airport countries use the standard Croatian region names", () => {
  expect(airportCountryDisplayName("Isole Falkland", "hr")).toBe("Falklandski Otoci");
  expect(airportCountryDisplayName("Isole Fær Øer", "hr")).toBe("Farski Otoci");
  expect(airportCountryDisplayName("Guyana francese", "hr")).toBe("Francuska Gijana");
  expect(airportCountryDisplayName("Bielorussia", "hr")).toBe("Bjelorusija");
});

test("no listed airport country stays in Italian for Croatian readers", () => {
  const listed = ["Belgio", "Bosnia ed Erzegovina", "Cechia", "Cipro", "Croazia", "Danimarca", "Finlandia", "Grecia", "Irlanda", "Islanda", "Lituania", "Macedonia del Nord", "Moldavia", "Norvegia", "Polonia", "Slovacchia", "Svezia", "Turchia", "Ucraina", "Ungheria", "Guyana francese", "Isole Falkland", "Azerbaigian", "Bielorussia", "Gibilterra", "Isola di Man", "Isole Fær Øer"];
  for (const source of listed) expect(airportCountryDisplayName(source, "hr")).not.toBe(source);
});

test("Croatian country search finds the right airports, with and without diacritics", () => {
  expect(airportCodesFor("Hrvatska", "hr").sort()).toEqual(AIRPORTS.filter(a => a.country === "Croazia" && !a.isCity && a.city).map(a => a.code).sort());
  expect(airportCodesFor("Hrvatska", "hr")).toContain("SPU");
  expect(airportCodesFor("Norveska", "hr")).toContain("TOS");
  expect(airportCodesFor("Švedska", "hr")).toContain("BMA");
  expect(airportCodesFor("Irska", "hr")).toContain(firstIn("Irlanda").code);
  expect(airportCodesFor("Armenija", "hr")).toContain(firstIn("Armenia").code);
  expect(airportCodesFor("Croazia", "hr")).toContain("SPU");
});

test("Brazilian UF, codes and proper names are untouched in Croatian", () => {
  const gru = airport("GRU");
  expect(airportRegionLabel(gru, "hr")).toBe(gru.uf);
  expect(airportDisplayLabel(gru, "hr")).toBe(airportDisplayLabel(gru, undefined));
  const spu = airport("SPU");
  expect(airportDisplayLabel(spu, "hr")).toContain(spu.city);
  expect(airportDisplayLabel(spu, "hr")).toContain(spu.name);
});

test("other editions keep the source airport labels", () => {
  for (const a of AIRPORTS) {
    for (const display of [undefined, "de", "es", "fr"]) {
      expect(airportRegionLabel(a, display)).toBe(a.uf || a.country);
      if (a.city && !a.uf && a.country && !a.isCity) expect(airportDisplayLabel(a, display)).toBe(`${a.city} (${a.country}) — ${a.name}`);
    }
  }
});
