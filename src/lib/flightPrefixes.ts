/** Flight dialing defaults depend on the displayed edition, not its source copy. */
export function defaultPhonePrefix(lang: string, display?: string | null) {
  return display === "pl" ? "+48" : display === "hr" ? "+385" : lang === "pt" ? "+55" : lang === "es" ? "+54" : "+39";
}

/** Locale changes may reset only untouched dialing fields. */
export function prefixAfterLocaleChange(current: string, nextDefault: string, hasUserInput: boolean) {
  return hasUserInput ? current : nextDefault;
}