import type { Lang } from '@/lib/i18n';

export type PricingPackage = {
  id: string;
  name: string;
  /** Launch price, the one charged now. */
  price: string;
  /** Regular price from 1 April 2027, when the launch offer ends. Remove it (and `saving`) to hide the launch label. */
  priceAfter?: string;
  /** Difference between the regular and the launch price. */
  saving?: string;
  firstYear: string;
  pitch: string;
  includes: string[];
  highlight?: boolean;
  /** Pre-filled WhatsApp message for this package. */
  message: string;
};

export type Faq = { question: string; answer: string };

type PricingContent = { packages: PricingPackage[]; landing: { title: string; text: string; message: string }; payment: { title: string; text: string }; maintenanceIncludes: string[]; faqs: Faq[] };

const it: PricingContent = {
  // Cheapest to most expensive, with the recommended package in the middle.
  packages: [
    {
      id: 'essential',
      name: 'Essenziale',
      price: '400 €',
      priceAfter: '500 €',
      saving: '100 €',
      firstYear: '750 €',
      pitch: 'Per esserci online con una pagina sola, veloce e curata.',
      includes: [
        'Sito one page con design su misura',
        'Pensato prima per lo smartphone',
        'Testi forniti da te',
        'Impostazione di base per Google (SEO)',
        'Contatti diretti: WhatsApp, email, telefono',
        'Informative privacy e cookie',
      ],
      message: 'Ciao Christian, mi interessa il pacchetto Essenziale.',
    },
    {
      id: 'professional',
      name: 'Professionale',
      price: '700 €',
      priceAfter: '800 €',
      saving: '100 €',
      firstYear: '1.050 €',
      pitch: 'Per studi e professionisti che hanno più servizi da spiegare.',
      includes: [
        'Fino a 5 pagine, con design su misura',
        'I testi me li mandi tu, io li sistemo',
        'SEO curata pagina per pagina, per farti trovare su Google',
        'Ottimizzato anche per ChatGPT, Gemini e altri assistenti AI (GEO)',
        'Contatti diretti: WhatsApp, email, telefono',
        'Informative privacy e cookie',
      ],
      highlight: true,
      message: 'Ciao Christian, mi interessa il pacchetto Professionale.',
    },
    {
      id: 'complete',
      name: 'Completo',
      price: '900 €',
      priceAfter: '1.000 €',
      saving: '100 €',
      firstYear: '1.250 €',
      pitch: 'Per chi lavora anche con clienti stranieri e vuole ricevere richieste di appuntamento dal sito.',
      includes: [
        'Tutto quello del pacchetto Professionale',
        'Versione inglese tradotta e localizzata da un traduttore professionista',
        'Richiesta di appuntamento online',
        'Ottimizzato per Google e assistenti AI in entrambe le lingue',
      ],
      message: 'Ciao Christian, mi interessa il pacchetto Completo.',
    },
  ],
  landing: {
    title: 'Ti serve solo una pagina per un evento o una promozione?',
    text: 'Landing page su misura a 350 €, messa online inclusa.',
    message: 'Ciao Christian, mi interessa una landing page.',
  },
  payment: {
    title: 'Paghi solo se la demo ti convince.',
    text: 'Nessun anticipo: paghi dopo aver visto e approvato il sito funzionante, tutto insieme o in 3 rate.',
  },
  maintenanceIncludes: ['Dominio', 'Hosting', 'Backup', 'Certificato di sicurezza (HTTPS)'],
  faqs: [
    {
      question: 'Quanto costa un sito?',
      answer: 'Ci sono tre pacchetti, a prezzo di lancio fino al 31 marzo 2027: Essenziale (one page) 400 €, Professionale (fino a 5 pagine) 700 €, Completo (fino a 5 pagine in italiano e inglese, con richiesta di appuntamento online) 900 €. Dal 1° aprile 2027 costeranno 500, 800 e 1.000 €. La gestione annuale costa 350 € per tutti e tre e comprende dominio, hosting, backup, certificato di sicurezza e tutte le modifiche ai contenuti. Se ti serve solo una landing page, costa 350 €.',
    },
    {
      question: 'Quando e come si paga?',
      answer: 'Paghi la realizzazione solo dopo aver visto e approvato la demo funzionante. Non chiedo anticipi. Puoi pagare tutto insieme o in 3 rate.',
    },
    {
      question: 'In quanto tempo è pronto?',
      answer: 'La prima demo funzionante è pronta in 48 ore da quando mi mandi testi e immagini. Da lì la sistemiamo insieme fino alla pubblicazione.',
    },
    {
      question: 'Posso chiedere modifiche dopo la pubblicazione?',
      answer: 'Sì. Con la gestione annuale mi scrivi cosa cambiare e lo faccio io, senza costi extra: testi, immagini, post e pagine già presenti. Nuove funzioni e rifacimenti hanno un preventivo a parte.',
    },
    {
      question: 'Cosa comprende la gestione annuale?',
      answer: 'Dominio, hosting, backup, certificato di sicurezza e tutte le modifiche ai contenuti del sito per un anno. Alla parte tecnica penso io.',
    },
    {
      question: 'Cosa devo prepararti?',
      answer: 'Testi e immagini della tua attività. Se non sai da dove partire, ti dico io cosa serve sezione per sezione. Con i pacchetti Professionale e Completo sistemo io i testi che mi mandi; nel Completo li traduco e li localizzo anche in inglese.',
    },
    {
      question: 'Mi troveranno su Google?',
      answer: 'Il sito è ottimizzato per Google (SEO) e per le risposte degli assistenti AI come ChatGPT e Gemini (GEO). Nessuno può garantirti il primo posto, ma parti da basi tecniche solide.',
    },
    {
      question: 'Lavori solo a Trieste?',
      answer: 'No. Sono a Trieste ma lavoro con clienti in tutta Italia: ci sentiamo su WhatsApp, telefono o videochiamata.',
    },
    {
      question: 'E se mi serve qualcosa di più?',
      answer: 'Prenotazioni con calendario e disponibilità, area riservata, piccoli gestionali o un rifacimento del sito che hai già: mi racconti cosa ti serve e ti preparo un preventivo su misura.',
    },
  ],
};

const en: PricingContent = {
  packages: [
    {
      id: 'essential',
      name: 'Essential',
      price: '€400',
      priceAfter: '€500',
      saving: '€100',
      firstYear: '€750',
      pitch: 'For getting online with a single page that’s fast and carefully made.',
      includes: [
        'One-page website, custom designed',
        'Built mobile-first',
        'Copy supplied by you',
        'Basic setup for Google (SEO)',
        'Direct contact: WhatsApp, email, phone',
        'Privacy and cookie notices',
      ],
      message: 'Hi Christian, I’m interested in the Essential package.',
    },
    {
      id: 'professional',
      name: 'Professional',
      price: '€700',
      priceAfter: '€800',
      saving: '€100',
      firstYear: '€1,050',
      pitch: 'For practices and professionals with several services to explain.',
      includes: [
        'Up to five pages, custom designed',
        'You send me the copy, I polish it',
        'Page-by-page SEO, so people find you on Google',
        'Also optimised for ChatGPT, Gemini and other AI assistants (GEO)',
        'Direct contact: WhatsApp, email, phone',
        'Privacy and cookie notices',
      ],
      highlight: true,
      message: 'Hi Christian, I’m interested in the Professional package.',
    },
    {
      id: 'complete',
      name: 'Complete',
      price: '€900',
      priceAfter: '€1,000',
      saving: '€100',
      firstYear: '€1,250',
      pitch: 'For businesses that also work with international clients and want to receive appointment requests online.',
      includes: [
        'Everything in the Professional package',
        'Italian and English versions, translated and localised by a professional translator',
        'Online appointment requests',
        'Optimised for Google and AI assistants in both languages',
      ],
      message: 'Hi Christian, I’m interested in the Complete package.',
    },
  ],
  landing: {
    title: 'Just need a page for an event or a promotion?',
    text: 'A custom landing page for €350, publishing included.',
    message: 'Hi Christian, I’m interested in a landing page.',
  },
  payment: {
    title: 'You only pay if you’re happy with the demo.',
    text: 'No deposit: you pay once you’ve seen and approved the working website, in full or in three instalments.',
  },
  maintenanceIncludes: ['Domain name', 'Hosting', 'Backups', 'SSL certificate (HTTPS)'],
  faqs: [
    {
      question: 'How much does a website cost?',
      answer: 'There are three packages, at launch prices until 31 March 2027: Essential (one page) €400, Professional (up to five pages) €700 and Complete (up to five pages in Italian and English, with online appointment requests) €900. From 1 April 2027 they will cost €500, €800 and €1,000. The annual care plan costs €350 for all three and covers the domain name, hosting, backups, the SSL certificate and every content edit you need. If you only need a landing page, it costs €350.',
    },
    {
      question: 'When and how do I pay?',
      answer: 'You pay the build cost only after you’ve seen and approved the working demo. There’s no deposit. You can pay in full or in three instalments.',
    },
    {
      question: 'How long does it take?',
      answer: 'The first working demo is ready within 48 hours of receiving your copy and images. From there, we refine it together until it goes live.',
    },
    {
      question: 'Can I ask for changes after launch?',
      answer: 'Yes. With the annual care plan, you tell me what to change and I do it at no extra cost: copy, images, posts and existing pages. New features and redesigns are quoted separately.',
    },
    {
      question: 'What does the annual care plan include?',
      answer: 'Domain name, hosting, backups, the SSL certificate and every content edit for a full year. I take care of the technical side.',
    },
    {
      question: 'What do I need to send you?',
      answer: 'Copy and images for your business. If you’re not sure where to start, I’ll tell you exactly what’s needed, section by section. With the Professional and Complete packages I polish the copy you send me; with Complete I also translate and localise it.',
    },
    {
      question: 'Will people find me on Google?',
      answer: 'Your website is optimised for Google (SEO) and for answers from AI assistants such as ChatGPT and Gemini (GEO). No one can guarantee you the top spot, but you start on solid technical foundations.',
    },
    {
      question: 'Do you only work in Trieste?',
      answer: 'No. I’m based in Trieste, but I work with clients remotely: we can talk on WhatsApp, by phone or on a video call.',
    },
    {
      question: 'What if I need something more?',
      answer: 'Online booking with live availability, a members’ area, a simple management tool or a redesign of your current site: tell me what you need and I’ll prepare a tailored quote.',
    },
  ],
};

export const pricing: Record<Lang, PricingContent> = { it, en };
