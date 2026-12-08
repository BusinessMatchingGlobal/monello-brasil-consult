import hr from "@/data/displayTranslations/hr.json";
import { lookup, sourceKey } from "./pageTranslator";
import type { Country } from "./countries";
import type { Airport } from "./airports";

const croatianCatalogue: Record<string, string> = hr;

/** Use supplied Croatian text synchronously for controls and stateful metadata. */
export function displayText(source: string, display?: string | null) {
  if (display === "pl") return lookup(source) ?? source;
  return display === "hr"
    ? croatianCatalogue[sourceKey(source.replace(/\s+/g, " ").trim())] ?? source
    : source;
}

export function countryDisplayName(country: Country, display?: string | null) {
  if (display === "pl") return polishRegionNames?.of(country.code) ?? country.name;
  if (display !== "hr") return country.name;
  for (const alias of country.name.split(" / ")) {
    const known = croatianCatalogue[sourceKey(alias)];
    if (known) return known;
  }
  return country.name;
}

export function countrySearchValue(country: Country, display?: string | null) {
  return display === "hr" || display === "pl"
    ? `${country.code} ${countryDisplayName(country, display)} ${country.name}`
    : `${country.code} ${country.name}`;
}

export function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

/** Italian airport-country labels whose approved Croatian text is stored under the English name. */
const AIRPORT_COUNTRY_CATALOGUE_ALIASES: Record<string, string> = {
  "Belgio": "Belgium",
  "Bosnia ed Erzegovina": "Bosna i Hercegovina",
  "Cechia": "Czechia",
  "Cipro": "Cyprus",
  "Croazia": "Croatia",
  "Danimarca": "Denmark",
  "Finlandia": "Finland",
  "Grecia": "Greece",
  "Irlanda": "Ireland",
  "Islanda": "Iceland",
  "Lituania": "Lithuania",
  "Macedonia del Nord": "North Macedonia",
  "Moldavia": "Moldova",
  "Norvegia": "Norway",
  "Polonia": "Poland",
  "Slovacchia": "Slovakia",
  "Svezia": "Sweden",
  "Turchia": "Turkey",
  "Ucraina": "Ukraine",
  "Ungheria": "Hungary",
};

/** Airport-country labels with no catalogue entry: shown with the standard Croatian region name. */
const AIRPORT_COUNTRY_REGION_CODES: Record<string, string> = {
  "Guyana": "GY",
  "Guyana francese": "GF",
  "Isole Falkland": "FK",
  "Suriname": "SR",
  "Armenia": "AM",
  "Azerbaigian": "AZ",
  "Bielorussia": "BY",
  "Gibilterra": "GI",
  "Isola di Man": "IM",
  "Isole Fær Øer": "FO",
  "Montenegro": "ME",
  "Bahamas": "BS",
  "Sri Lanka": "LK",
  "Dominica": "DM",
  "Jamaica": "JM",
  "Liberia": "LR",
  "New Caledonia": "NC",
  "Puerto Rico": "PR",
  "Saint Lucia": "LC",
  "U.S. Virgin Islands": "VI",
  "Namibia": "NA",
};

const polishRegionNames = typeof Intl.DisplayNames === "function"
  ? new Intl.DisplayNames(["pl"], { type: "region", fallback: "none" })
  : undefined;

let croatianRegionNames: Intl.DisplayNames | null | undefined;

function croatianRegionName(code: string) {
  if (croatianRegionNames === undefined) {
    try {
      croatianRegionNames = new Intl.DisplayNames(["hr"], { type: "region" });
    } catch {
      croatianRegionNames = null;
    }
  }
  const name = croatianRegionNames?.of(code);
  return name && name !== code ? name : undefined;
}

/** Country shown beside an airport; only Croatian changes, other locales keep the source label. */
export function airportCountryDisplayName(country: string, display?: string | null) {
  if (display === "pl") {
    const code = AIRPORT_COUNTRY_REGION_CODES[country];
    return (code && polishRegionNames?.of(code)) || displayText(AIRPORT_COUNTRY_CATALOGUE_ALIASES[country] ?? country, display);
  }
  if (display !== "hr") return country;
  const alias = AIRPORT_COUNTRY_CATALOGUE_ALIASES[country];
  if (alias) return displayText(alias, display);
  const code = AIRPORT_COUNTRY_REGION_CODES[country];
  if (code) return croatianRegionName(code) ?? displayText(country, display);
  return displayText(country, display);
}

/** Region in brackets beside an airport: Brazilian UF codes stay as they are. */
export function airportRegionLabel(airport: Airport, display?: string | null) {
  if (airport.uf) return airport.uf;
  return airport.country ? airportCountryDisplayName(airport.country, display) : undefined;
}

export function airportDisplayLabel(airport: Airport, display?: string | null) {
  if (airport.isCity) return `${display === "hr" ? "Zračne luke na području" : display === "pl" ? "Lotniska w okolicy" : "Aeroporti Area"} ${airport.city}`;
  if (airport.city && airport.uf) return `${airport.city} (${airport.uf}) — ${airport.name}`;
  if (airport.city && airport.country) return `${airport.city} (${airportCountryDisplayName(airport.country, display)}) — ${airport.name}`;
  return airport.name;
}
