import hr from "@/data/displayTranslations/hr.json";
import { sourceKey } from "./pageTranslator";
import type { Country } from "./countries";
import type { Airport } from "./airports";

const croatianCatalogue: Record<string, string> = hr;

/** Use supplied Croatian text synchronously for controls and stateful metadata. */
export function displayText(source: string, display?: string | null) {
  return display === "hr"
    ? croatianCatalogue[sourceKey(source.replace(/\s+/g, " ").trim())] ?? source
    : source;
}

export function countryDisplayName(country: Country, display?: string | null) {
  if (display !== "hr") return country.name;
  for (const alias of country.name.split(" / ")) {
    const known = croatianCatalogue[sourceKey(alias)];
    if (known) return known;
  }
  return country.name;
}

export function countrySearchValue(country: Country, display?: string | null) {
  return display === "hr"
    ? `${country.code} ${countryDisplayName(country, display)} ${country.name}`
    : `${country.code} ${country.name}`;
}

export function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function airportDisplayLabel(airport: Airport, display?: string | null) {
  if (airport.isCity) return `${display === "hr" ? "Zračne luke na području" : "Aeroporti Area"} ${airport.city}`;
  if (airport.city && airport.uf) return `${airport.city} (${airport.uf}) — ${airport.name}`;
  if (airport.city && airport.country) return `${airport.city} (${airport.country}) — ${airport.name}`;
  return airport.name;
}