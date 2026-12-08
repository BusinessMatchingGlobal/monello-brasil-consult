import type { DisplayLang, DisplayRoute } from "./displayLang";
import { displayPathFor, parseDisplayPath } from "./displayLang";
import { getArticleByPath, getGroupSlug } from "./analysis";

/**
 * Pure Croatian path rules, kept free of the translator and i18n so the language
 * switch, the stale-alias redirect and the DOM link rewriter share one source.
 */

/** Display languages whose Brazil → Europe pages link to the shared (Italian-route) article edition. */
const CROSS_EDITION_LANGS = new Set<DisplayLang>(["hr", "pl"]);

/** /hr/br/<article> or /pt/<article> on a /hr/br page → common /hr/<article group>. */
export function crossEditionArticlePath(path: string, r: DisplayRoute | null): string | null {
  if (!r || r.contentLang !== "pt" || r.variant !== "br" || !CROSS_EDITION_LANGS.has(r.display)) return null;
  const m = path.match(new RegExp(`^(?:/${r.display}/br|/pt)(/[^/]+)/?$`, "i"));
  const article = m && getArticleByPath(m[1]);
  return article ? displayPathFor(r.display, "it", "/" + getGroupSlug(article)) : null;
}

const SHARED_TAILS = new Set(["/About_us", "/Transfer_the_method", "/ethics", "/fly", "/privacy", "/sample-report", "/news"]);
const CTA_PATHS: Record<string, string> = {
  "/services/is-brazil-worth-it": "/servizi/il-brasile-conviene",
  "/services/prepare-your-entry": "/servizi/preparare-ingresso",
  "/servicos/a-europa-vale-a-pena": "/br/servicos/a-europa-vale-a-pena",
  "/servicos/preparar-a-entrada": "/br/servicos/preparar-a-entrada",
};

export function croatianNavigationPath(path: string, r: DisplayRoute | null): string | null {
  if (!r || !CROSS_EDITION_LANGS.has(r.display)) return null;
  const clean = path.replace(/\/+$/, "") || "/";
  const prefix = "/" + r.display;
  if (clean.startsWith(prefix + "/")) {
    const target = CTA_PATHS[clean.slice(prefix.length)];
    if (target) return prefix + target;
  }
  if (clean === "/privacy") return prefix + clean;
  const tail = clean.startsWith(prefix + "/br/") ? clean.slice(prefix.length + 3) : clean.replace(/^\/pt(?=\/)/, "");
  if (SHARED_TAILS.has(tail) && tail !== clean) return prefix + tail;
  return null;
}

/**
 * Preferred address of a Croatian URL that points at a shared page or article through
 * the Brazil → Europe basename (or a mislocalized CTA), or null when it is already right.
 */
export function croatianPreferredPath(pathname: string): string | null {
  const r = parseDisplayPath(pathname);
  if (!r || !CROSS_EDITION_LANGS.has(r.display)) return null;
  const clean = pathname.replace(/\/+$/, "") || "/";
  const next = croatianNavigationPath(clean, r) ?? crossEditionArticlePath(clean, r);
  return next && next !== clean ? next : null;
}
