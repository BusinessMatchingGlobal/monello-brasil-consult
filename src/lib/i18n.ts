import { createContext, useContext, useState, useEffect, ReactNode, createElement } from "react";

export type { Lang } from "./lang";
import type { Lang } from "./lang";
import { detectLangFromPath, isExportServicesPath, rawPathForLang, stripLangPrefix } from "./langPath";
import { DISPLAY_HTML_LANG, currentDisplayRoute, displayPathFor, isDisplayLang, type DisplayLang, type SiteLang } from "./displayLang";
import { toItalianPath } from "./displayPaths";
import { croatianPreferredPath } from "./croatianPaths";
import { FAQ_PATHS, faqLangForPath } from "./faqPages";
import { localizeFamilyPath } from "@/data/serviceFamilyMetadata";


type Dict = typeof translations.en;

export const translations = {
  en: {
    nav: { home: "Home", servicesLink: "How can we help you?", services: "Services", howWeWork: "How we work", partnerProgram: "Partner Program", how: "How it works", method: "Our method", about: "Who we are", ethics: "Code of Ethics", travel: "Business Travel", news: "Ebook", analysis: "Analysis", transferMethod: "Transfer the method", analysisAll: "All articles →", resources: "Resources", aboutGroup: "About", contact: "Contact" },
    hero: {
      title: "Research is only the beginning.",
      tagline: "Market intelligence and business orchestration for the Europe–Brazil corridor",
      sub: "We help you understand the Brazilian market, identify the right companies and start the right business conversations.",
      areas: "Business Intelligence · Buyer & Supplier Search · Import/Export · Business Matching",
      cta1: "Request a report",
      cta2: "See services",
      ctaAsk: "Ask Brazil / Ask Europe",
      linkedin: "Follow Business Matching Global on LinkedIn for insights, reports and updates on Brazil.",
    },
    problem: {
      title: "The market is not the problem. The unchecked assumption is.",
      body: "Most mistakes in Brazil are not made at the negotiating table. They are made earlier, on an assumption nobody verified: a rule, a tax, a distributor's real position. We verify it, in writing, with the source attached.",
      items: [
        ["Unreliable Information", "Information is often fragmented, difficult to access and hard to verify, both in terms of reliability and timeliness.\n\nSources may contradict one another, making it difficult to determine which data can truly be trusted and used as a basis for informed decision-making."],
        ["Wrong Interpretations", "Reliable information is only the starting point. To make sound business decisions, companies must be able to interpret that information correctly, place it in context and understand how it is applied in practice.\n\nLanguage skills alone are not enough. What matters is understanding how local professionals, authorities and market operators read, interpret and apply that information in everyday administrative, tax and commercial contexts."],
        ["Costly Mistakes", "When decisions are based on inaccurate or misinterpreted data, businesses risk making poor strategic choices that can result in significant costs, wasted time and missed opportunities."],
      ],
    },
    services: {
      title: "How can we support you?",
      from: "from",
      request: "Request this",
      custom: "Need a tailored information service?\n\nContact us and tell us what you need. Together, we will identify the solution that best fits your requirements.\n\nDepending on the country in which you operate and on the programs available, the cost of our information services may, in some cases, be supported partially or even fully through European, national or regional funding schemes dedicated to internationalisation, innovation and business development.\n\nIf required, we will be pleased to help you identify these opportunities and assess whether our services may qualify as eligible expenses under the applicable programs.\n\nOur goal is to provide you with the greatest possible value by turning reliable and verifiable information into more informed decisions and new opportunities for growth.",
      cards: [
        {
          name: "Brazil Counterparty Check",
          promise: "Know who you are dealing with before making a commitment.",
          items: [
            "Company existence and registration status",
            "Ownership, directors and basic company information",
            "Reputation and publicly available risk indicators",
            "Checks on clients, suppliers, partners, distributors or agents",
            "Final summary with a clear indication of the risk level",
          ],
          price: "On request",
        },
        {
          name: "Brazil Market Analysis",
          promise: "Understand the market before entering it.",
          items: [
            "Market size and key characteristics for your product or sector",
            "Potential demand, sales channels and positioning",
            "Most promising geographic areas and suitable location options",
            "Analysis of competitors and main market players",
            "Relevant regulations, standards and requirements",
            "Duties, non-tariff barriers and key import issues in summary",
          ],
          price: "On request",
        },
        {
          name: "Brazil Import/Export Briefing",
          promise: "Clarify requirements, procedures and risks before starting the operation.",
          items: [
            "Required procedures and documentation",
            "Product classification and applicable rules",
            "Main customs, tax and regulatory requirements",
            "Common mistakes and critical issues to avoid",
            "Sources, references and practical guidance",
          ],
          price: "On request",
        },
      ],
    },
    homeServices: {
      title: "How can we help you?",
      subtitle: "From the first insight to the first business conversation.",
      intro: "We verify companies, analyze markets, and identify potential customers, suppliers, and partners in Brazil, Europe, and other markets.",
      items: [
        { name: "Business Intelligence", desc: "Companies, competitors, markets, risks, and opportunities." },
        { name: "Buyer & Supplier Search", desc: "Targeted search for customers, distributors, importers, and suppliers." },
        { name: "Import / Export Intelligence", desc: "Requirements, procedures, barriers, and operational insights." },
        { name: "Business Matching", desc: "Identification, contact, and introduction to potential business partners." },
      ],
      cta: "SEE HOW WE CAN HELP",
    },
    how: {
      title: "Simple, fast, clear.",
      steps: [
        ["Understand", "Get in touch with us and tell us what you need and what your goals are.\n\nWe reply in writing with the questions needed to frame the work and get straight to the point."],
        ["Investigate", "After understanding your objectives and needs, we begin the research and preparation of the dossier, selecting the information relevant to your case.\n\nEach piece of content is verified, organized and integrated with the necessary clarifications."],
        ["Verify", "You receive a clear, written and structured report, ready to use, with a written round of questions and answers.\n\nWe go through the results, clarify any questions and help you turn the information into practical insights."],
        ["Connect", "We identify and contact the selected buyers, distributors, suppliers or partners.\n\nWe handle the first approach, qualify the interest and introduce you to the counterparts that are genuinely relevant."],
        ["Develop", "We support you through market access, negotiation and the first commercial operation.\n\nFrom follow-up to practical requirements, we stay alongside you until the relationship starts producing results."],
      ],
      note: "Our work should not end with a report. When needed, we help turn the analysis into real contacts.",
    },
    about: {
      title: "A bridge between the European Union and Brazil for reliable, clear and practical information.",
      body: "We work between Europe and Brazil, and we understand both the needs of European and international companies, professionals and clients, and the complex regulatory, administrative, tax and cultural reality of the Brazilian market.\n\nOur expertise comes from an international background combining law, international trade, EU project management, entrepreneurship and practical knowledge of the European and Brazilian markets.\n\nOur goal is to help you better understand the context in which you want to operate, reducing the impact of the so-called Custo Brasil: bureaucracy, regulatory complexity, information asymmetries, interpretative difficulties and operational risks that may slow down or complicate decision-making.\n\nOur work is independent, confidential and focused on providing reliable, selected and truly useful information, so you can make informed decisions.\n\nNo noise, no fillers: only the answers you need, at the right time.",
    },
    testimonials: {
      title: "What clients say",
      placeholder: "[Client testimonial coming soon]",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        ["How long does a report take?", "Typically a few business days, depending on scope."],
        ["What languages do you work in?", "Reports are delivered in English; I also work in Italian and Portuguese."],
        ["Is my request confidential?", "Yes, always."],
        ["Can you do custom research?", "Yes — just describe what you need and I'll scope it."],
        ["How much does it cost?", "Every service is quoted on request, based on scope."],
      ],
    },
    contact: {
      title: "Tell us what you need to know.",
      sub: "Send a short description of your request; you will receive a written reply with next steps.",
      name: "Name",
      email: "Email",
      company: "Company (optional)",
      message: "What do you need?",
      send: "Send request",
      book: "Book a 15-min call",
      or: "or email",
    },
    consent: {
      label: "I have read the",
      link: "privacy notice",
      suffix: "and I consent to the processing of my personal data to receive a reply.",
      required: "You must accept the privacy notice to send your request.",
    },
    credibility: {
      line: "Based in Brazil. European roots. Local professional network.",
      badges: ["Member of ITALCAM São Paulo", "Member of Câmara de Comércio Italiana de Minas Gerais", "Member of Associazione Export Strategist"],
    },
    sampleBlock: {
      title: "See what the deliverable looks like",
      cta: "Open the sample report",
    },
    footer: {
      tag: "Market intelligence between Europe and Brazil.",
      rights: "© 2026 Business Matching Global.",
      legalName: "Registered name",
      address: "Address",
      privacy: "Privacy & Data Protection",
      memberOf: "Member of:",
      cookies: "Cookie preferences",
      newsletter: "Newsletter #CustoBrasil",
    },
    newsletter: {
      title: "Newsletter #CustoBrasil",
      body: "Subscribe for updates on Brazil, the Custo Brasil and business opportunities.",
      cta: "Subscribe",
      emailPlaceholder: "Your email address",
      consent: "I agree to receive the newsletter and accept the privacy policy.",
      success: "Almost there! Complete the security check in the Iubenda box to receive the confirmation email.",
      error: "Something went wrong. Please try again.",
      invalid: "Please enter a valid email address.",
      consentRequired: "Please accept the privacy policy to continue.",
    },
    fly: {
      back: "Back to home",
      eyebrow: "Quick contact",
      title: "Request information",
      sub: "Leave your details and we will get back to you as soon as possible.",
      organization: "Organization / Contact Person",
      email: "Email",
      phone: "Mobile phone",
      whatsapp: "WhatsApp",
      prefix: "Prefix",
      number: "Number",
      consentLabel: "I have read the ",
      consentLink: "privacy notice",
      consentSuffix: "and I consent to the processing of my data to be contacted.",
      consentRequired: "You must accept the privacy notice to send the request.",
      submit: "Send request",
      invalid: "Please check the fields: all are required and the email must be valid.",
      required: "All fields are required.",
      successTitle: "Thank you! Your request has been sent.",
      successBody: "We will get back to you soon. If you do not hear from us, please check your SPAM folder.",
      passengerTitle: "Passengers",
      passengerSub: "Enter passenger details for the flight request.",
      passengerAttention: "Please pay maximum attention when entering FIRST and LAST NAME: they must match exactly what is shown on the passport used for the trip.",
      passenger: "Passenger",
      addPassenger: "Add passenger",
      removePassenger: "Remove",
      lastName: "Last name",
      firstName: "First name",
      birthDate: "Date of birth",
      class: "Class",
      classEconomy: "Economy",
      classPremium: "Premium",
      classBusiness: "Business",
      bags: "Checked bags",
      weight: "Bag weight",
      passengerIncomplete: "Please complete all passenger details: last name, first name, date of birth and citizenship/passport are required.",
    },
  },
  it: {
    nav: { home: "Home", servicesLink: "Come possiamo aiutarti?", services: "Servizi", howWeWork: "Come lavoriamo", partnerProgram: "Partner Program", how: "Come funziona", method: "Il nostro metodo", about: "Chi siamo", ethics: "Codice Etico", travel: "Business Travel", news: "Ebook", analysis: "Analisi", transferMethod: "Trasferire il metodo", analysisAll: "Tutti gli articoli →", resources: "Risorse", aboutGroup: "Chi siamo", contact: "Contatti" },
    hero: {
      title: "La ricerca è solo l'inizio.",
      tagline: "Market intelligence e business orchestration per il corridoio Europa–Brasile",
      sub: "Ti aiutiamo a capire il mercato brasiliano, individuare le aziende giuste e avviare le conversazioni commerciali giuste.",
      areas: "Business Intelligence · Buyer & Supplier Search · Import/Export · Business Matching",
      cta1: "Richiedi un report",
      cta2: "Scopri i servizi",
      ctaAsk: "Ask Brazil / Ask Europe",
      linkedin: "Seguici su LinkedIn per approfondimenti e aggiornamenti sul Brasile →",
    },
    problem: {
      title: "Il mercato non è il problema. Lo è l'ipotesi non verificata.",
      body: "Gli errori in Brasile non si fanno al tavolo della trattativa. Si fanno prima, su un'ipotesi che nessuno ha verificato: una norma, un'imposta, la posizione reale di un distributore. Noi la verifichiamo, per iscritto, con la fonte allegata.",
      items: [
        ["Informazioni errate", "Il problema non riguarda soltanto la difficoltà di reperire informazioni, ma anche la complessità di verificarne l’attendibilità e il grado di aggiornamento.\n\nLe fonti disponibili possono essere frammentate, incomplete o persino contraddittorie, rendendo difficile stabilire quali dati siano realmente affidabili e su quali elementi sia possibile basare una decisione informata."],
        ["Interpretazioni errate", "Disporre di informazioni affidabili è solo il primo passo. Per prendere decisioni realmente consapevoli, è necessario saperle leggere, interpretare e contestualizzare correttamente.\n\nLa conoscenza della lingua, da sola, non è sufficiente. Occorre comprendere come quelle informazioni vengono interpretate dagli operatori locali e come trovano concreta applicazione nella pratica amministrativa, fiscale e commerciale."],
        ["Errori Costosi", "Quando le decisioni si basano su dati non corretti o interpretati in modo errato, il rischio è quello di compiere scelte strategiche sbagliate, con costi significativi in termini di tempo, denaro e opportunità perse."],
      ],
    },
    services: {
      title: "Come possiamo aiutarti?",
      from: "a partire da",
      request: "Richiedi",
      custom: "Hai bisogno di un servizio informativo su misura?\n\nContattaci e raccontaci di cosa hai bisogno. Studieremo insieme la soluzione più adatta alle tue esigenze.\n\nA seconda del Paese in cui operi e dei programmi disponibili, il costo dei nostri servizi informativi potrebbe, in alcuni casi, essere sostenuto in parte o anche interamente da programmi europei, nazionali o regionali dedicati all’internazionalizzazione, all’innovazione e allo sviluppo delle imprese.\n\nSe necessario, saremo lieti di aiutarti a individuare queste opportunità e a valutare se i nostri servizi possano rientrare tra le spese ammissibili previste dai programmi applicabili.\n\nIl nostro obiettivo è offrirti il massimo valore possibile, trasformando informazioni affidabili e verificabili in decisioni più consapevoli e nuove opportunità di crescita.",
      cards: [
        {
          name: "Verifica Controparte Brasile",
          promise: "Sai con chi stai trattando, prima di impegnarti.",
          items: [
            "Esistenza e stato di registrazione dell'azienda",
            "Proprietà, amministratori e informazioni di base",
            "Reputazione e segnali di rischio pubblici",
            "Verifica di clienti, fornitori, partner, distributori o agenti",
            "Sintesi finale con indicazione chiara del livello di rischio",
          ],
          price: "Su richiesta",
        },
        {
          name: "Analisi di Mercato Brasile",
          promise: "Comprendi il mercato prima di entrarci.",
          items: [
            "Dimensione e caratteristiche del mercato per il tuo prodotto o settore",
            "Domanda potenziale, canali di vendita e posizionamento",
            "Aree geografiche più promettenti e localizzazione più adatta",
            "Analisi della concorrenza e dei principali operatori",
            "Normative, standard e requisiti rilevanti",
            "Dazi, barriere non tariffarie e criticità all'importazione in sintesi",
          ],
          price: "Su richiesta",
        },
        {
          name: "Briefing Import/Export Brasile",
          promise: "Chiarisci requisiti, procedure e rischi prima di avviare l'operazione.",
          items: [
            "Procedure e documentazione necessaria",
            "Classificazione del prodotto e regole applicabili",
            "Requisiti doganali, fiscali e regolatori principali",
            "Errori tipici e criticità da evitare",
            "Fonti, riferimenti e indicazioni operative",
          ],
          price: "Su richiesta",
        },
      ],
    },
    homeServices: {
      title: "Come possiamo aiutarti?",
      subtitle: "Dal primo insight alla prima conversazione commerciale.",
      intro: "Verifichiamo aziende, analizziamo mercati e individuiamo potenziali clienti, fornitori e partner in Brasile, Europa e altri mercati.",
      items: [
        { name: "Business Intelligence", desc: "Aziende, concorrenti, mercati, rischi e opportunità." },
        { name: "Buyer & Supplier Search", desc: "Ricerca mirata di clienti, distributori, importatori e fornitori." },
        { name: "Import / Export Intelligence", desc: "Requisiti, procedure, barriere e aspetti operativi." },
        { name: "Business Matching", desc: "Ricerca, contatto e introduzione a potenziali partner commerciali." },
      ],
      cta: "SCOPRI COME POSSIAMO AIUTARTI",
    },
    how: {
      title: "Semplice, veloce, chiaro.",
      steps: [
        ["Capire", "Entra in contatto con noi e spiegaci di cosa hai bisogno e quali sono i tuoi obiettivi.\n\nTi rispondiamo per iscritto con le domande necessarie a inquadrare il lavoro e andare dritti al punto."],
        ["Indagare", "Dopo aver compreso obiettivi ed esigenze, avviamo la ricerca e la redazione del dossier, selezionando le informazioni rilevanti per il tuo caso.\n\nOgni contenuto viene verificato, organizzato e integrato con i chiarimenti necessari."],
        ["Verificare", "Ricevi un report chiaro, scritto e strutturato, pronto all'uso, con un giro di domande e risposte per iscritto.\n\nApprofondiamo i risultati, chiariamo eventuali dubbi e trasformiamo le informazioni in indicazioni pratiche."],
        ["Connettere", "Identifichiamo e contattiamo i compratori, distributori, fornitori o partner selezionati.\n\nGestiamo il primo approccio, qualifichiamo l'interesse e ti presentiamo le controparti realmente rilevanti."],
        ["Sviluppare", "Ti accompagniamo nell'accesso al mercato, nella trattativa e nella prima operazione commerciale.\n\nDal follow-up agli adempimenti pratici, restiamo al tuo fianco finché il rapporto inizia a produrre risultati."],
      ],
      note: "Il nostro lavoro non deve finire con un report. Quando serve, aiutiamo a trasformare l'analisi in contatti reali.",
    },
    about: {
      title: "Un ponte tra Unione Europea e Brasile per informazioni affidabili, chiare e operative.",
      body: "Lavoriamo tra l'Europa e il Brasile e comprendiamo sia le esigenze di imprese, professionisti e clienti europei e internazionali, sia la complessa realtà normativa, amministrativa, fiscale e culturale del mercato brasiliano.\n\nLa nostra competenza nasce da un percorso internazionale che unisce diritto, commercio internazionale, europrogettazione, attività imprenditoriale e conoscenza pratica dei mercati europei e brasiliani.\n\nIl nostro obiettivo è aiutarti a comprendere meglio il contesto in cui vuoi operare, riducendo l'impatto del cosiddetto Custo Brasil: burocrazia, complessità regolatoria, asimmetrie informative, difficoltà interpretative e rischi operativi che possono rallentare o complicare le decisioni.\n\nIl nostro lavoro è indipendente, riservato e orientato a fornirti informazioni affidabili, selezionate e realmente utili per decidere in modo informato.\n\nNiente rumore, niente riempitivi: solo le risposte che ti servono, nei tempi giusti.",
    },
    testimonials: {
      title: "Cosa dicono i clienti",
      placeholder: "[Testimonianza in arrivo]",
    },
    faq: {
      title: "Domande frequenti",
      items: [
        ["Quanto tempo richiede un report?", "Di solito pochi giorni lavorativi, a seconda della complessità."],
        ["In che lingue lavori?", "Consegno i report in inglese, italiano e portoghese."],
        ["La mia richiesta è riservata?", "Sì, sempre."],
        ["Puoi fare ricerche su misura?", "Sì — descrivimi cosa ti serve e la definiamo insieme."],
        ["Quanto costa?", "Ogni servizio viene quotato su richiesta, in base al perimetro."],
      ],
    },
    contact: {
      title: "Dicci cosa hai bisogno di sapere.",
      sub: "Invia una breve descrizione della tua richiesta; riceverai una risposta scritta con i prossimi passi.",
      name: "Nome",
      email: "Email",
      company: "Azienda (facoltativo)",
      message: "Di cosa hai bisogno?",
      send: "Invia richiesta",
      book: "Prenota una call di 15 minuti",
      or: "oppure scrivi a",
    },
    consent: {
      label: "Ho letto l'",
      link: "informativa privacy",
      suffix: "e acconsento al trattamento dei miei dati personali per ricevere una risposta.",
      required: "Devi accettare l'informativa privacy per inviare la richiesta.",
    },
    credibility: {
      line: "Con base in Brasile. Radici europee. Rete professionale locale.",
      badges: ["Member of ITALCAM São Paulo", "Member of Câmara de Comércio Italiana de Minas Gerais", "Member of Associazione Export Strategist"],
    },
    sampleBlock: {
      title: "Guarda com'è fatto il deliverable",
      cta: "Apri il report di esempio",
    },
    footer: {
      tag: "Market intelligence tra Europa e Brasile.",
      rights: "© 2026 Business Matching Global.",
      legalName: "Ragione sociale",
      address: "Sede legale",
      privacy: "Privacy e Protezione Dati",
      memberOf: "Membro di:",
      cookies: "Preferenze cookie",
      newsletter: "Newsletter #CustoBrasil",
    },
    newsletter: {
      title: "Newsletter #CustoBrasil",
      body: "Iscriviti per ricevere aggiornamenti sul Brasile, il Custo Brasil e le opportunità di business.",
      cta: "Iscriviti",
      emailPlaceholder: "La tua email",
      consent: "Accetto di ricevere la newsletter e l'informativa sulla privacy.",
      success: "Ci siamo quasi! Completa la verifica nel riquadro Iubenda per ricevere l'email di conferma.",
      error: "Qualcosa è andato storto. Riprova.",
      invalid: "Inserisci un indirizzo email valido.",
      consentRequired: "Devi accettare l'informativa sulla privacy per continuare.",
    },
    fly: {
      back: "Torna alla home",
      eyebrow: "Contatto rapido",
      title: "Richiesta informazioni",
      sub: "Lascia i tuoi recapiti e ti ricontatteremo al più presto.",
      organization: "Organizzazione/Persona di Riferimento",
      email: "Email",
      phone: "Cellulare",
      whatsapp: "WhatsApp",
      prefix: "Prefisso",
      number: "Numero",
      consentLabel: "Ho letto l'",
      consentLink: "informativa privacy",
      consentSuffix: "e acconsento al trattamento dei miei dati per essere ricontattato.",
      consentRequired: "Devi accettare l'informativa privacy per inviare la richiesta.",
      submit: "Invia richiesta",
      invalid: "Controlla i campi: tutti sono obbligatori e l'email deve essere valida.",
      required: "Tutti i campi sono obbligatori.",
      successTitle: "Grazie! La richiesta è stata inviata.",
      successBody: "Ti ricontatteremo al più presto. Se non ricevi risposta, controlla anche la cartella SPAM.",
      passengerTitle: "Passeggeri",
      passengerSub: "Inserisci i dati dei passeggeri per la richiesta di volo.",
      passengerAttention: "Prestare massima attenzione nella compilazione di NOME e COGNOME: devono corrispondere esattamente a quanto riportato sul passaporto utilizzato per il viaggio.",
      passenger: "Passeggero",
      addPassenger: "Aggiungi passeggero",
      removePassenger: "Rimuovi",
      lastName: "Cognome",
      firstName: "Nome",
      birthDate: "Data di nascita",
      class: "Classe",
      classEconomy: "Economy",
      classPremium: "Premium",
      classBusiness: "Business",
      bags: "Bagagli in stiva",
      weight: "Peso bagaglio",
      passengerIncomplete: "Completa i dati di tutti i passeggeri: cognome, nome, data di nascita e cittadinanza/passaporto sono obbligatori.",
    },
  },
  pt: {
    nav: { home: "Home", servicesLink: "Como podemos ajudar?", services: "Serviços", howWeWork: "Como trabalhamos", partnerProgram: "Partner Program", how: "Como funciona", method: "Nosso método", about: "Quem somos", ethics: "Código de Ética", travel: "Business Travel", news: "Ebook", analysis: "Análises", transferMethod: "Transferir o método", analysisAll: "Todos os artigos →", resources: "Recursos", aboutGroup: "Quem somos", contact: "Contato" },
    hero: {
      title: "A pesquisa é só o começo.",
      tagline: "Inteligência de mercado e orquestração de negócios no corredor Europa–Brasil",
      sub: "Ajudamos você a entender o mercado europeu, identificar as empresas certas e iniciar as conversas de negócios certas.",
      areas: "Business Intelligence · Busca de Compradores e Fornecedores · Import/Export · Business Matching",
      cta1: "Fale conosco",
      cta2: "Ver serviços",
      ctaAsk: "Ask Brazil / Ask Europe",
      linkedin: "Acompanhe a Business Matching Global no LinkedIn para acessar análises, relatórios e atualizações sobre o Brasil.",
    },
    problem: {
      title: "O mercado não é o problema. A suposição não verificada é.",
      body: "A maioria dos erros na Europa não acontece na mesa de negociação. Acontece antes, numa suposição que ninguém verificou: uma norma, um imposto, a posição real de um distribuidor. Nós verificamos, por escrito, com a fonte anexada.",
      items: [
        ["Informações não confiáveis", "O desafio muitas vezes está em lidar com informações fragmentadas, de difícil acesso e nem sempre fáceis de verificar, seja quanto à sua confiabilidade, seja quanto ao seu grau de atualização.\n\nAs fontes disponíveis podem ser incompletas, desatualizadas ou até contraditórias, tornando complexo entender quais dados podem de fato ser considerados confiáveis e utilizados como base para decisões bem fundamentadas."],
        ["Interpretações equivocadas", "Ter acesso a informações confiáveis é apenas o primeiro passo. Para tomar decisões verdadeiramente bem fundamentadas, é preciso saber interpretá-las, contextualizá-las e compreender como elas são aplicadas na prática.\n\nO domínio do idioma, isoladamente, não basta. É necessário entender como profissionais e operadores locais interpretam essas informações e de que forma elas se traduzem no dia a dia administrativo, tributário e comercial."],
        ["Erros custosos", "Quando as decisões são baseadas em dados imprecisos, incompletos ou mal interpretados, as empresas correm o risco de fazer escolhas estratégicas equivocadas, com custos significativos em termos de tempo, dinheiro e oportunidades perdidas."],
      ],
    },
    services: {
      title: "Como podemos te ajudar?",
      from: "a partir de",
      request: "Solicitar",
      custom: "Precisa de um serviço de informação sob medida?\n\nEntre em contato conosco e conte-nos do que você precisa. Juntos, estudaremos a solução mais adequada às suas necessidades.\n\nDependendo do país em que você atua e dos programas disponíveis, o custo dos nossos serviços de informação poderá, em alguns casos, ser financiado parcial ou até integralmente por programas europeus, nacionais ou regionais voltados para a internacionalização, a inovação e o desenvolvimento das empresas.\n\nSe necessário, teremos prazer em ajudá-lo a identificar essas oportunidades e a avaliar se os nossos serviços podem ser considerados despesas elegíveis no âmbito dos programas aplicáveis.\n\nNosso objetivo é oferecer o máximo valor possível, transformando informações confiáveis e verificáveis em decisões mais conscientes e em novas oportunidades de crescimento.",
      cards: [
        {
          name: "Verificação de Contraparte no Brasil",
          promise: "Saiba com quem você está negociando antes de assumir qualquer compromisso.",
          items: [
            "Existência e situação cadastral da empresa",
            "Quadro societário, administradores e informações básicas",
            "Reputação e sinais públicos de risco",
            "Verificação de clientes, fornecedores, parceiros, distribuidores ou agentes",
            "Síntese final com indicação clara do nível de risco",
          ],
          price: "Sob consulta",
        },
        {
          name: "Análise de Mercado Brasil",
          promise: "Compreenda o mercado antes de entrar nele.",
          items: [
            "Dimensão e principais características do mercado para seu produto ou setor",
            "Demanda potencial, canais de venda e posicionamento",
            "Áreas geográficas mais promissoras e localização mais adequada",
            "Análise da concorrência e dos principais operadores do mercado",
            "Normas, padrões e requisitos relevantes",
            "Tarifas, barreiras não tarifárias e principais questões de importação em síntese",
          ],
          price: "Sob consulta",
        },
        {
          name: "Briefing de Importação/Exportação Brasil",
          promise: "Esclareça requisitos, procedimentos e riscos antes de iniciar a operação.",
          items: [
            "Procedimentos e documentação necessários",
            "Classificação do produto e regras aplicáveis",
            "Principais requisitos aduaneiros, tributários e regulatórios",
            "Erros comuns e pontos críticos a evitar",
            "Fontes, referências e orientações práticas",
          ],
          price: "Sob consulta",
        },
      ],
    },
    homeServices: {
      title: "Como podemos ajudar?",
      subtitle: "Do primeiro insight à primeira conversa de negócios.",
      intro: "Verificamos empresas, analisamos mercados e identificamos potenciais clientes, fornecedores e parceiros no Brasil, na Europa e em outros mercados.",
      items: [
        { name: "Business Intelligence", desc: "Empresas, concorrentes, mercados, riscos e oportunidades." },
        { name: "Buyer & Supplier Search", desc: "Busca direcionada de clientes, distribuidores, importadores e fornecedores." },
        { name: "Import / Export Intelligence", desc: "Requisitos, procedimentos, barreiras e aspectos operacionais." },
        { name: "Business Matching", desc: "Identificação, contato e apresentação a potenciais parceiros comerciais." },
      ],
      cta: "VEJA COMO PODEMOS AJUDAR",
    },
    how: {
      title: "Simples, rápido, claro.",
      steps: [
        ["Entender", "Entre em contato conosco e explique o que você precisa e quais são os seus objetivos.\n\nRespondemos por escrito com as perguntas necessárias para enquadrar o trabalho e ir direto ao ponto."],
        ["Investigar", "Após compreender seus objetivos e necessidades, iniciamos a pesquisa e a elaboração do dossiê, selecionando as informações relevantes para o seu caso.\n\nCada conteúdo é verificado, organizado e integrado com os esclarecimentos necessários."],
        ["Verificar", "Você recebe um relatório claro, escrito e estruturado, pronto para uso, com uma rodada de perguntas e respostas por escrito.\n\nAprofundamos os resultados, esclarecemos dúvidas e transformamos as informações em orientações práticas."],
        ["Conectar", "Identificamos e contatamos os compradores, distribuidores, fornecedores ou parceiros europeus selecionados.\n\nCuidamos da primeira abordagem, qualificamos o interesse e apresentamos as contrapartes realmente relevantes."],
        ["Desenvolver", "Acompanhamos você no acesso ao mercado europeu, na negociação e na primeira operação comercial.\n\nDo follow-up às exigências práticas, seguimos ao seu lado até a relação começar a gerar resultados."],
      ],
      note: "Nosso trabalho não deve terminar com um relatório. Quando necessário, ajudamos a transformar a análise em contatos reais.",
    },
    about: {
      title: "Uma ponte entre a União Europeia e o Brasil para informações confiáveis, claras e operacionais.",
      body: "Atuamos entre a Europa e o Brasil e compreendemos tanto as necessidades de empresas, profissionais e clientes europeus e internacionais quanto a complexa realidade normativa, administrativa, fiscal e cultural do mercado brasileiro.\n\nNossa competência nasce de uma trajetória internacional que une direito, comércio internacional, projetos europeus, atividade empreendedora e conhecimento prático dos mercados europeu e brasileiro.\n\nNosso objetivo é ajudar você a compreender melhor o contexto em que deseja atuar, reduzindo o impacto do chamado Custo Brasil: burocracia, complexidade regulatória, assimetrias de informação, dificuldades de interpretação e riscos operacionais que podem atrasar ou complicar a tomada de decisões.\n\nNosso trabalho é independente, confidencial e orientado a fornecer informações confiáveis, selecionadas e realmente úteis para que você possa decidir de forma informada.\n\nSem ruído, sem conteúdo desnecessário: apenas as respostas de que você precisa, no momento certo.",
    },
    testimonials: {
      title: "O que dizem os clientes",
      placeholder: "[Depoimento em breve]",
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        ["Quanto tempo leva um relatório?", "Em geral, poucos dias úteis, dependendo do escopo."],
        ["Em quais idiomas você trabalha?", "Entrego relatórios em inglês, italiano e português."],
        ["Minha solicitação é sigilosa?", "Sim, sempre."],
        ["Você faz pesquisas sob medida?", "Sim — descreva o que você precisa e definimos juntos."],
        ["Quanto custa?", "Cada serviço é orçado sob consulta, conforme o escopo."],
      ],
    },
    contact: {
      title: "Diga-nos o que você precisa saber.",
      sub: "Envie uma breve descrição da sua solicitação; você receberá uma resposta por escrito com os próximos passos.",
      name: "Nome",
      email: "E-mail",
      company: "Empresa (opcional)",
      message: "Do que você precisa?",
      send: "Enviar solicitação",
      book: "Agende uma call de 15 min",
      or: "ou envie um e-mail para",
    },
    consent: {
      label: "Li o",
      link: "aviso de privacidade",
      suffix: "e concordo com o tratamento dos meus dados pessoais para receber uma resposta.",
      required: "Você precisa aceitar o aviso de privacidade para enviar a solicitação.",
    },
    credibility: {
      line: "Empresa brasileira, com sede em Belo Horizonte. Raízes europeias. Rede profissional local.",
      badges: ["Member of ITALCAM São Paulo", "Member of Câmara de Comércio Italiana de Minas Gerais", "Member of Associazione Export Strategist"],
    },
    sampleBlock: {
      title: "Veja como é a entrega",
      cta: "Abrir o relatório de exemplo",
    },
    footer: {
      tag: "Market intelligence entre a Europa e o Brasil.",
      rights: "© 2026 Business Matching Global.",
      legalName: "Razão social",
      address: "Endereço",
      privacy: "Privacidade e Proteção de Dados",
      memberOf: "Membro de:",
      cookies: "Preferências de cookies",
      newsletter: "Newsletter #CustoBrasil",
    },
    newsletter: {
      title: "Newsletter #CustoBrasil",
      body: "Inscreva-se para receber atualizações sobre o Brasil, o Custo Brasil e oportunidades de negócios.",
      cta: "Inscreva-se",
      emailPlaceholder: "Seu e-mail",
      consent: "Aceito receber a newsletter e a política de privacidade.",
      success: "Quase lá! Complete a verificação no quadro da Iubenda para receber o e-mail de confirmação.",
      error: "Algo deu errado. Tente novamente.",
      invalid: "Digite um endereço de e-mail válido.",
      consentRequired: "Você precisa aceitar a política de privacidade para continuar.",
    },
    fly: {
      back: "Voltar para a home",
      eyebrow: "Contato rápido",
      title: "Solicite informações",
      sub: "Deixe seus dados e entraremos em contato o mais breve possível.",
      organization: "Organização / Pessoa de Contato",
      email: "E-mail",
      phone: "Telemóvel",
      whatsapp: "WhatsApp",
      prefix: "Prefixo",
      number: "Número",
      consentLabel: "Li o ",
      consentLink: "aviso de privacidade",
      consentSuffix: "e concordo com o tratamento dos meus dados para ser contatado.",
      consentRequired: "Você precisa aceitar o aviso de privacidade para enviar a solicitação.",
      submit: "Enviar solicitação",
      invalid: "Verifique os campos: todos são obrigatórios e o e-mail deve ser válido.",
      required: "Todos os campos são obrigatórios.",
      successTitle: "Obrigado! Sua solicitação foi enviada.",
      successBody: "Entraremos em contato em breve. Se não receber resposta, verifique a pasta de SPAM.",
      passengerTitle: "Passageiros",
      passengerSub: "Insira os dados dos passageiros para a solicitação de voo.",
      passengerAttention: "Prestar máxima atenção ao preencher NOME e SOBRENOME: devem corresponder exatamente ao que consta no passaporte utilizado para a viagem.",
      passenger: "Passageiro",
      addPassenger: "Adicionar passageiro",
      removePassenger: "Remover",
      lastName: "Sobrenome",
      firstName: "Nome",
      birthDate: "Data de nascimento",
      class: "Classe",
      classEconomy: "Econômica",
      classPremium: "Premium",
      classBusiness: "Executiva",
      bags: "Bagagem despachada",
      weight: "Peso da bagagem",
      passengerIncomplete: "Complete os dados de todos os passageiros: sobrenome, nome, data de nascimento e cidadania/passaporte são obrigatórios.",
    },
  },
} as const;

type Ctx = {
  /** Content language the page renders (DE/ES/FR pages render IT or PT content, then get translated). */
  lang: Lang;
  /** Language the visitor sees, including DE/ES/FR. */
  siteLang: SiteLang;
  display: DisplayLang | null;
  setLang: (l: SiteLang) => void;
  t: Dict;
};
const LanguageContext = createContext<Ctx | null>(null);

/**
 * The active language comes from the URL: English at the root, Italian under
 * /it and Portuguese under /pt. Switching language navigates to the twin URL,
 * so every language version is a real, indexable address.
 */
export function LanguageProvider({ children, lang: langProp }: { children: ReactNode; lang?: Lang }) {
  const [detected, setDetected] = useState<Lang>(() => {
    if (langProp) return langProp;
    if (typeof window === "undefined") return "en";
    return detectLangFromPath(window.location.pathname);
  });
  const lang = langProp ?? detected;
  const display = typeof window === "undefined" ? null : currentDisplayRoute()?.display ?? null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    setDetected(detectLangFromPath(window.location.pathname));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("bmg-lang", lang);
    } catch {
      /* storage may be unavailable */
    }
    const pathname = window.location.pathname;
    const display = currentDisplayRoute();
    if (display) {
      document.documentElement.lang = DISPLAY_HTML_LANG[display.display];
      return;
    }
    const brazilianPortuguese = lang === "pt" && (/^\/pt\/?$/.test(pathname) || isExportServicesPath(pathname) || faqLangForPath(pathname) === "pt");
    document.documentElement.lang = brazilianPortuguese ? "pt-BR" : lang;
  }, [lang]);

  const setLang = (next: SiteLang) => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem("bmg-lang", next);
    } catch {
      /* ignore */
    }
    const pathname = window.location.pathname;
    const rest = stripLangPrefix(pathname);
    const exportPage = isExportServicesPath(pathname);
    // Content language of the current page decides which offer (EU → BR or BR → EU) the visitor keeps.
    const current = detectLangFromPath(pathname);
    let targetPath: string;
    if (faqLangForPath(pathname)) {
      targetPath = FAQ_PATHS[next];
    } else if (isDisplayLang(next)) {
      const content: Lang = exportPage || current === "pt" ? "pt" : "it";
      const from = exportPage ? "/brasilexportacao" : current === "pt" ? rest : toItalianPath(rest);
      targetPath = displayPathFor(next, content, from);
      // Shared pages and articles have one Croatian edition: never land on the /hr/br alias.
      targetPath = croatianPreferredPath(targetPath) ?? targetPath;
    } else if (exportPage && next === "pt") {
      targetPath = "/brasilexportacao";
    } else {
      targetPath = rawPathForLang(next, localizeFamilyPath(rest, next));
    }
    const target = targetPath + window.location.search + window.location.hash;
    if (target !== window.location.pathname + window.location.search + window.location.hash) {
      window.location.assign(target);
    } else if (!isDisplayLang(next)) {
      setDetected(next);
    }
  };

  return createElement(
    LanguageContext.Provider,
    { value: { lang, siteLang: display ?? lang, display, setLang, t: translations[lang] as Dict } },
    children
  );
}


export function useT() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useT must be used within LanguageProvider");
  return ctx;
}