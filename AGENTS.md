# Architecture rules

- Service family metadata owns localized paths; family cards reuse the original catalogs through an explicit partition, with Export Desk retaining its four catalog levels, to preserve copy and prevent duplication.

- Homepage editorial copy lives in its own localized data module; optional SiteContactForm copy overrides are presentation-only and opt-in, so homepage updates do not alter internal pages or submission behaviour.
- Homepage SEO uses dedicated localized data, while the prerender composer copies all captured JSON-LD (including removals) to preserve page-specific schemas and exclude absent homepage FAQs.

- Router Link targets are prefix-free because BrowserRouter owns the language basename; use pathForLang only with native anchors.
- Webinar pages are hosted externally on swarmigenza.com; the old on-site webinar URLs redirect there with a full navigation, preserving query and hash.
- Header and footer navigation share language-aware data in siteNavigation; service anchor IDs come from the same list to prevent link drift.
- Language-exclusive editorial pages declare only their published languages in route metadata and hreflang, so unavailable translations are not advertised.
- Before-you-choose Portuguese editorial content is stored separately from its renderer to preserve supplied copy and stable section anchors.
- Before-entrusting-Brazil copy stays in a dedicated EN/IT data module; its renderer links numbered citations to references and adds no contact form or extra CTA, preserving the supplied editorial text.
- Page chrome is shared: SiteContactForm (with hidden page field) and SiteFooter are the only contact form and footer; content pages without their own Nav, including privacy and the practical business guide, are wrapped by SiteLayout to prevent inconsistent header/footer. Dedicated travel-request and direct-access tourism pages retain their intentional standalone layouts.
- Public sign-up is disabled and the admin page offers login only, because admin roles are tied to fixed email addresses.
- newsletter-subscribe never overwrites an existing signup with caller input; it only re-sends the stored confirmation link, with a cooldown, so strangers cannot hijack another person's subscription.
- assistant-weekly-digest accepts only service-role (scheduler) tokens, so signed-in users cannot read visitor questions or trigger the email.
- ask-bmg stays public but is capped per visitor and site-wide per day via assistant_bump_rate_limit, to bound AI costs.
- Exported CSV cells go through csvSafe to neutralise spreadsheet formulas.
- The PT-BR export page lives at root-level /brasilexportacao (old /servicos-exportacao-brasil redirects there keeping query/hash); public links to it use the literal www URL in EXPORT_SERVICES_PUBLIC_URL while canonical stays on the apex host, as the owner requested.
- DE/ES/FR are display languages: /de|/es|/fr mirror the Italian (Europe → Brazil) routes, /<lang>/br mirrors /pt (Brazil → Europe) and /<lang>/brasilexportacao mirrors the export page; components keep rendering IT/PT content and src/lib/pageTranslator swaps text from the verified catalogue (src/data/displayTranslations, hashed source keys), so EN/IT/PT stay untouched and the commercial direction is never mixed.
- Shared PT copy falls back to its Italian twin's catalogue entry only when both texts name the same markets (src/lib/displayAliases), so Brazil → Europe copy is never given Europe → Brazil wording.
- Verified display-language revisions override the original hashed catalogues at load time; sentence-specific inline plans validate source segments before changing text nodes, preserving nested links and emphasis. Keep source-language pages untouched and translated root-level export canonicals self-referential.
- The FAQ is one page per site language at the slugs in src/lib/faqPages (IT at root /domande-frequenti, EN root, PT /pt, DE/ES/FR on the IT layout); copy comes verbatim from editorial-review/faq + src/data/frequentQuestions, is marked data-no-translate so the display translator never rewrites approved text, and language switching maps through the slug table.
- Iubenda uses one snippet for all six languages: an inline script in index.html sets <html lang> from the URL before the snippet loads (it reads the language once), and footer legal links come from LEGAL_DOCUMENTS keyed by the displayed language, so DE/ES/FR never fall back to IT/PT/EN documents.
- Assistant UI language hints opt Croatian display routes into hr while other editions retain their content language; newsletter/email payloads must stay within the backend's supported languages to avoid silent fallback.
- Croatian (hr) is a display language like DE/ES/FR (html lang hr, hreflang hr-HR, og hr_HR, FAQ at /hr/cesto-postavljana-pitanja); its catalogue and FAQ are the reviewed copy and are never retranslated. HR alone also mirrors /hr/br/before-you-choose and sends /hr/br article links to the shared /hr article edition (full navigation), so other display languages stay unchanged.
- Croatian article SEO resolves public group slugs instead of source suffixes; utility pages share reciprocal alternate clusters, and form prefills/starters translate before initialization while textarea values stay untouched, to keep navigation and user data consistent.
- Croatian Article JSON-LD uses the display locale and the practical guide uses Croatian self-referential identifiers; source editions retain their identities so crawlers do not attribute Croatian content to English or Italian pages.
- Croatian navigation rewrites only explicit shared-page tails and mislocalized CTAs, preserving query/hash and using full navigation for corrected React links; distinct Brazil-to-Europe services retain their basename to prevent direction drift.
- Flight dialing defaults are a pure helper outside the page so their regression tests do not load browser-only map libraries.
- Control labels and stateful metadata reuse supplied Croatian catalogue text synchronously via displayLabels; country search includes displayed names and source aliases while retaining ISO/IATA identifiers, and airport-area wording leaves proper names untouched.
- Confirmation metadata follows the rendered confirmation state and tourism descriptions reuse page copy; shared canonical handling owns route-specific robots tags to avoid competing effects.
- Croatian newsletter consent inserts a presentation-only space before the privacy link when rendered from Italian; source-language apostrophe joins and submission payloads stay unchanged.
- Croatian path rules live in the pure src/lib/croatianPaths module, shared by the language switch, the App-level stale-alias redirect and the DOM link rewriter, so /hr/br never serves a shared page or article and i18n stays free of a translator import cycle.
- Languages without hosted Iubenda documents declare an explicit fallback set in LEGAL_FALLBACK (Croatian → English) and the footer shows the destination language in a separate data-no-translate span, so labels stay exact catalogue keys and readers are not misled.
- The prerender loop must not clear #root before renderPage: renderPage unmounts and replaces the container itself, and pre-clearing causes React DOM-removal errors.
- Croatian airport-country labels come from one pure helper in displayLabels (catalogue alias first, then standard region names, then the catalogue fallback), used by both the selected label and the option list; UF codes and source form values are never translated.
