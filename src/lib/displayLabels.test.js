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