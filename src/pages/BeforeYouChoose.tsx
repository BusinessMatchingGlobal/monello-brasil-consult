import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Nav, ContactForm } from "@/pages/AboutUs";
import { SiteFooter } from "@/components/SiteFooter";
import { useCanonical, SITE } from "@/lib/useCanonical";
import { BEFORE_YOU_CHOOSE_PT as copy, EXPORTPLANNING_URL } from "@/data/beforeYouChoose.pt";

function Paragraph({ text }: { text: string }) {
  const label = "uma análise publicada com a ExportPlanning";
  const index = text.indexOf(label);
  return (
    <p className="text-base md:text-lg leading-relaxed text-muted-foreground text-justify">
      {index < 0 ? text : <>{text.slice(0, index)}<a href={EXPORTPLANNING_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{label}</a>{text.slice(index + label.length)}</>}
    </p>
  );
}

export default function BeforeYouChoose() {
  useCanonical("/before-you-choose", {
    title: copy.title,
    description: copy.description,
    exactAlternates: [{ hreflang: "pt-BR", href: `${SITE}/pt/before-you-choose` }, { hreflang: "hr-HR", href: `${SITE}/hr/br/before-you-choose` }, { hreflang: "pl-PL", href: `${SITE}/pl/br/before-you-choose` }],
  });
  useEffect(() => {
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !robots;
    if (!robots) { robots = document.createElement("meta"); robots.setAttribute("name", "robots"); document.head.appendChild(robots); }
    const previous = robots.getAttribute("content");
    robots.setAttribute("content", "noindex, follow");
    return () => { if (created) robots?.remove(); else if (previous !== null) robots?.setAttribute("content", previous); };
  }, []);
  const { hash } = useLocation();
  useEffect(() => {
    const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="container max-w-3xl pt-32 md:pt-40 pb-16 md:pb-24">
        <h1 className="font-display text-4xl md:text-5xl leading-tight mb-8">{copy.title}</h1>
        <Paragraph text={copy.intro} />
        {copy.sections.map((section) => (
          <section key={section.anchor} id={section.anchor} className="mt-14 md:mt-16 scroll-mt-28">
            <h2 className="font-display text-2xl md:text-3xl mb-6">{section.title}</h2>
            <div className="space-y-6">
              {section.blocks.map((block, i) => "paragraph" in block
                ? <Paragraph key={i} text={block.paragraph} />
                : <ul key={i} className="list-disc pl-6 space-y-3 text-base md:text-lg leading-relaxed text-muted-foreground">{block.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>)}
            </div>
          </section>
        ))}
      </main>
      <ContactForm />
      <SiteFooter />
    </div>
  );
}