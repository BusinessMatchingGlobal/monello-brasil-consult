import hr from "@/data/displayTranslations/hr.json";
import { lookup, sourceKey } from "./pageTranslator";
import { EDITION_UI, isFullEdition } from "./displayLang";
import type { Country } from "./countries";
import type { Airport } from "./airports";

const croatianCatalogue: Record<string, string> = hr;

/** Catalogue text of a complete edition: Croatian is bundled, Polish reuses the catalogue the translator has loaded. */
function catalogueText(source: string, display?: string | null): string | undefined {
  if (display === "hr") return croatianCatalogue[sourceKey(source.replace(/\s+/g, " ").trim())];
  if (display === "pl") return lookup(source) ?? undefined;
  return undefined;
}

/** Use supplied Croatian or Polish text synchronously for controls and stateful metadata. */
export function displayText(source: string, display?: string | null) {
  return catalogueText(source, display) ?? source;
}

export function countryDisplayName(country: Country, display?: string | null) {
  if (!isFullEdition(display)) return country.name;
  for (const alias of country.name.split(" / ")) {
    const known = catalogueText(alias, display);
    if (known) return known;
  }
  return country.name;
}

export function countrySearchValue(country: Country, display?: string | null) {
  return isFullEdition(display)
    ? `${country.code} ${countryDisplayName(country, display)} ${country.name}`
    : `${country.code} ${country.name}`;
}

export function normalizeSearch(value: string) {
  // Polish ł has no decomposed form, so it is folded explicitly.
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ł/g, "l");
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

const regionNames: Record<string, Intl.DisplayNames | null> = {};

function croatianRegionName(code: string, display = "hr") {
  if (regionNames[display] === undefined) {
    try {
      regionNames[display] = new Intl.DisplayNames([display], { type: "region" });
    } catch {
      regionNames[display] = null;
    }
  }
  const name = regionNames[display]?.of(code);
  return name && name !== code ? name : undefined;
}

/** Country shown beside an airport; only complete editions change, other locales keep the source label. */
export function airportCountryDisplayName(country: string, display?: string | null) {
  if (!isFullEdition(display)) return country;
  const alias = AIRPORT_COUNTRY_CATALOGUE_ALIASES[country];
  if (alias) return displayText(alias, display);
  const code = AIRPORT_COUNTRY_REGION_CODES[country];
  if (code) return croatianRegionName(code, display) ?? displayText(country, display);
  return displayText(country, display);
}

/** Region in brackets beside an airport: Brazilian UF codes stay as they are. */
export function airportRegionLabel(airport: Airport, display?: string | null) {
  if (airport.uf) return airport.uf;
  return airport.country ? airportCountryDisplayName(airport.country, display) : undefined;
}

export function airportDisplayLabel(airport: Airport, display?: string | null) {
  if (airport.isCity) return `${isFullEdition(display) ? EDITION_UI[display].cityAirports : "Aeroporti Area"} ${airport.city}`;
  if (airport.city && airport.uf) return `${airport.city} (${airport.uf}) — ${airport.name}`;
  if (airport.city && airport.country) return `${airport.city} (${airportCountryDisplayName(airport.country, display)}) — ${airport.name}`;
  return airport.name;
}
