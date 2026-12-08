import type { DisplayLang, DisplayRoute } from "./displayLang";
import { FULL_EDITIONS, displayPathFor, isFullEdition, parseDisplayPath } from "./displayLang";
import { getArticleByPath, getGroupSlug } from "./analysis";

/**
 * Pure path rules of the complete editions (Croatian, and Polish on the same pattern), kept free of the translator and i18n so the language
 * switch, the stale-alias redirect and the DOM link rewriter share one source.
 */

/** Display languages whose Brazil → Europe pages link to the shared (Italian-route) article edition. */
const CROSS_EDITION_LANGS = new Set<DisplayLang>(FULL_EDITIONS);

/** /hr/br/<article> or /pt/<article> on a /hr/br page → common /hr/<article group>. */
export function crossEditionArticlePath(path: string, r: DisplayRoute | null): string | null {
  if (!r || r.contentLang !== "pt" || r.variant !== "br" || !CROSS_EDITION_LANGS.has(r.display)) return null;
  const m = path.match(new RegExp(`^(?:/${r.display}/br|/pt)(/[^/]+)/?$`, "i"));
  const article = m && getArticleByPath(m[1]);
  return article ? displayPathFor(r.display, "it", "/" + getGroupSlug(article)) : null;
}

const CROATIAN_SHARED_TAILS = new Set(["/About_us", "/Transfer_the_method", "/ethics", "/fly", "/privacy", "/sample-report", "/news"]);
/** Mislocalized CTA tails (after the edition prefix) and their correct address. */
const CROATIAN_CTA_PATHS: Record<string, string> = {
  "/services/is-brazil-worth-it": "/servizi/il-brasile-conviene",
  "/services/prepare-your-entry": "/servizi/preparare-ingresso",
  "/servicos/a-europa-vale-a-pena": "/br/servicos/a-europa-vale-a-pena",
  "/servicos/preparar-a-entrada": "/br/servicos/preparar-a-entrada",
};

export function croatianNavigationPath(path: string, r: DisplayRoute | null): string | null {
  if (!r || !isFullEdition(r.display)) return null;
  const edition = "/" + r.display;
  const clean = path.replace(/\/+$/, "") || "/";
  const cta = clean.startsWith(edition + "/") ? CROATIAN_CTA_PATHS[clean.slice(edition.length)] : undefined;
  if (cta) return edition + cta;
  if (clean === "/privacy") return edition + "/privacy";
  const tail = clean.startsWith(edition + "/br/") ? clean.slice(edition.length + 3) : clean.replace(/^\/pt(?=\/)/, "");
  if (CROATIAN_SHARED_TAILS.has(tail) && tail !== clean) return edition + tail;
  return null;
}

/**
 * Preferred address of a Croatian URL that points at a shared page or article through
 * the Brazil → Europe basename (or a mislocalized CTA), or null when it is already right.
 */
export function croatianPreferredPath(pathname: string): string | null {
  const r = parseDisplayPath(pathname);
  if (!r || !isFullEdition(r.display)) return null;
  const clean = pathname.replace(/\/+$/, "") || "/";
  const next = croatianNavigationPath(clean, r) ?? crossEditionArticlePath(clean, r);
  return next && next !== clean ? next : null;
}
