import { useEffect, useRef } from "react";
import { SiteNavigationLink as Link } from "@/components/SiteNavigationLink";
import { Linkedin, Instagram, Facebook, Youtube, ExternalLink } from "lucide-react";
import { useT } from "@/lib/i18n";
import { openConsentBanner } from "@/lib/consent";
import { getFooterNavigation } from "@/lib/siteNavigation";
import { FAQ_LABELS, FAQ_PATHS } from "@/lib/faqPages";
import italcamLogo from "@/assets/italcam-associado-2026.png.asset.json";
import italiabrasilLogo from "@/assets/italcam-minas-gerais.png.asset.json";
import exportStrategistLogo from "@/assets/exportstrategist.png.asset.json";

const EMAIL = "info@businessmatching.global";

const BEEHIIV_FORM_ID = "4459c616-037a-4d0f-9216-fcaf9671ea08";

export function HomeNewsletter() {
  const { lang } = useT();
  const c = {
    it: {
      title: "Iscriviti alla newsletter #CustoBrasil",
      sub: "Aggiornamenti, analisi e approfondimenti sul Brasile e oltre. Niente spam. Puoi annullare l'iscrizione in qualsiasi momento con un solo clic.",
    },
    en: {
      title: "Subscribe to the #CustoBrasil newsletter",
      sub: "Updates and insights on Brazil and beyond. No spam, unsubscribe anytime with one click.",
    },
    pt: {
      title: "Inscreva-se na newsletter #CustoBrasil",
      sub: "Atualizações e insights sobre o Brasil e outros mercados. Sem spam e com cancelamento da inscrição em apenas um clique.",
    },
  }[lang];

  const embedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = embedRef.current;
    if (!el) return;
    const script = document.createElement("script");
    script.src = "https://subscribe-forms.beehiiv.com/v3/loader.js";
    script.async = true;
    script.setAttribute("data-beehiiv-form", BEEHIIV_FORM_ID);
    el.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <section id="home-newsletter" className="py-12 md:py-16 bg-white text-foreground border-t border-border/60">
      <div className="container max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-xl md:text-2xl text-foreground">{c.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{c.sub}</p>
          </div>
        </div>
        {/* beehiiv subscribe form, centered, max 560px */}
        <div ref={embedRef} className="mx-auto w-full max-w-[560px]" />
      </div>
    </section>
  );
}

export function FooterInner({ tagline }: { tagline?: string } = {}) {
  const { t, lang, siteLang } = useT();
  const faqHref = FAQ_PATHS[siteLang];
  // One FAQ link per footer, in the language actually shown (DE/ES/FR on IT or /br layouts included).
  const navigation = getFooterNavigation(lang, siteLang).map(group => group.href === "__resources__"
    ? { ...group, children: [...(group.children ?? []), { href: faqHref, label: FAQ_LABELS[siteLang] }] }
    : group);
  return (
    <footer className="py-12 border-t border-border/60">
      <div className="container flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div>
          <div className="font-display text-base font-medium">
            Business Matching <span className="text-primary">Global</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">{tagline ?? t.footer.tag}</p>
        </div>
      </div>
      <div className="container mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-sm">
        {navigation.map(group => (
          <div key={group.href}>
            <h3 className="font-medium text-foreground mb-3">{group.label}</h3>
            <div className="flex flex-col items-start gap-2">
              {group.children?.map(link => link.internal ? (
                <Link key={link.href} to={link.href} className="text-muted-foreground hover:text-foreground transition-colors">{link.label}</Link>
              ) : (
                <a key={link.href} href={link.href} data-no-translate={link.href === faqHref ? "" : undefined} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined} className="text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}{link.languageNote && <>{" "}<span data-no-translate="" lang={siteLang} className="text-xs">{link.languageNote}</span></>}{link.externalIcon && <ExternalLink className="inline-block ml-1 h-3.5 w-3.5" aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="container mt-6">
        <div className="flex flex-wrap items-center gap-5 text-sm">
          <button
            type="button"
            onClick={() => openConsentBanner()}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {t.footer.cookies}
          </button>
          <a href={`mailto:${EMAIL}`} className="text-muted-foreground hover:text-foreground transition-colors">
            {EMAIL}
          </a>
          <a
            href="https://www.linkedin.com/company/businessmatchingglobal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://www.instagram.com/business_matching_global/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="https://www.facebook.com/businessmatchingglobal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href="https://www.youtube.com/@Business_Matching_Global"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Youtube className="h-4 w-4" />
          </a>
          <a
            href="https://x.com/B_M_Global"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (@B_M_Global)"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="https://www.threads.com/@business_matching_global"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Threads (@business_matching_global)"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
            </svg>
          </a>
        </div>
      </div>
        <div className="container mt-8 pt-6 border-t border-border/40 text-xs text-muted-foreground">
          <p className="text-center text-sm font-medium text-foreground mb-4">{t.footer.memberOf}</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mb-6">
            <a href="https://italcam.com.br" target="_blank" rel="noopener noreferrer">
              <img loading="lazy" decoding="async" src={italcamLogo.url} alt="Câmara de Comércio Italiana - Italcam Associado 2026" className="h-12 md:h-14 w-auto max-w-[260px] md:max-w-[320px] object-contain" />
            </a>
            <a href="https://www.italiabrasil.com.br" target="_blank" rel="noopener noreferrer">
              <img loading="lazy" decoding="async" src={italiabrasilLogo.url} alt="Câmara de Comércio Italiana de Minas Gerais" className="h-12 md:h-14 w-auto max-w-[260px] md:max-w-[320px] object-contain" />
            </a>
            <a href="https://www.exportstrategist.it" target="_blank" rel="noopener noreferrer">
              <img loading="lazy" decoding="async" src={exportStrategistLogo.url} alt="Associazione Export Strategist" className="h-10 md:h-12 w-auto object-contain" />
            </a>
          </div>
        <p>{t.footer.rights}</p>
        <p className="mt-2 text-muted-foreground/70 leading-relaxed">
          {t.footer.legalName}: ENZO ALDO STOBBIONE LTDA · CNPJ: 67.589.228/0001-30 · {t.footer.address}: Avenida Getúlio Vargas, 671, Sala 500, CEP 30.112-021, Savassi, Belo Horizonte/MG, {lang === "it" ? "Brasile" : lang === "pt" ? "Brasil" : "Brazil"}
        </p>
        <p className="mt-4 text-xs italic text-muted-foreground/60">Verba volant, scripta manent</p>
      </div>
    </footer>
  );
}


/** Full site footer: newsletter signup + links, memberships and registered company details. */
export function SiteFooter() {
  return (
    <>
      <HomeNewsletter />
      <FooterInner />
    </>
  );
}
