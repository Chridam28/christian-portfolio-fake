import Link from 'next/link';
import { ContactBand } from '@/components/ContactBand';
import { Portrait } from '@/components/Portrait';
import { Pricing } from '@/components/Pricing';
import { ProjectGallery } from '@/components/ProjectGallery';
import { getProjects } from '@/data/projects';
import { href, sectionIds, type Lang } from '@/lib/i18n';

const copy = {
  it: {
    eyebrow: 'Web designer e sviluppatore freelance',
    title: <>Siti web su misura. <em>Prima demo in 48&nbsp;ore.</em></>,
    intro: <>Creo siti chiari e veloci per professionisti e piccole attività, comodi da leggere sul telefono. Paghi solo se la demo ti convince. Dopo il lancio, alle modifiche penso io.</>,
    seeWork: 'Vedi i lavori',
    quote: 'Chiedimi un preventivo',
    canvas: { top: 'DEMO IN 48 ORE — NESSUN ANTICIPO', side: 'DESIGN / SVILUPPO / ONLINE', label: 'IL TUO SITO / 01', card: 'Su misura, non da template', small: 'Gestione annuale', big: 'Modifiche incluse' },
    meta: ['Trieste · Clienti in tutta Italia', 'Disponibile per nuovi progetti', 'Scorri per esplorare'],
    introLabel: 'Approccio',
    introIndex: '00 / In breve',
    introLead: 'Parli sempre con me.',
    introText: 'Rispondo ai messaggi, costruisco il sito e lo tengo aggiornato.',
    projects: { eyebrow: '01 / Progetti', title: 'Lavori e demo.', text: 'Quattro siti online e quattro demo da aprire e provare. Scorri di lato per vederli tutti.', all: 'Tutti i progetti' },
    services: {
      eyebrow: '02 / Servizi', title: <>Cosa posso<br /><em>fare per te.</em></>, text: 'Dimmi cosa ti serve: ti propongo solo quello che ti è utile.', link: 'Servizi e prezzi',
      items: [
        ['Siti web per la tua attività', 'Chi sei, cosa offri e come contattarti, in una pagina o fino a cinque. Anche in inglese.'],
        ['Landing page', 'Una pagina sola per lanciare un servizio, un evento o una promozione e raccogliere contatti.'],
        ['Modifiche incluse tutto l’anno', 'Con la gestione annuale mi scrivi cosa cambiare e lo faccio io: testi, immagini, post e pagine. Dominio, hosting e backup sono compresi.'],
        ['Rifacimento del tuo sito', 'Il tuo sito è vecchio, lento o non ti rappresenta più? Lo rifaccio e tengo quello che funziona.'],
        ['Prenotazioni online', 'I clienti chiedono disponibilità o prenotano dal sito, senza doverti telefonare.'],
        ['Strumenti su misura', 'Piccole applicazioni web per sostituire fogli Excel, appunti e passaggi fatti a mano.'],
      ],
    },
    pricingIndex: '03 / Prezzi',
    method: {
      eyebrow: '04 / Come funziona', title: <>Dal primo messaggio<br />al sito online.</>, text: 'Quattro passaggi, con il prezzo deciso prima di iniziare.',
      steps: [
        ['Mi scrivi', 'Mi racconti la tua attività e cosa ti serve. Ti rispondo con una proposta e un prezzo chiaro.'],
        ['Mi mandi il materiale', 'Testi e immagini. Se non sai cosa preparare, ti dico io cosa serve sezione per sezione.'],
        ['Demo in 48 ore', 'Entro 48 ore dall’invio del materiale vedi la prima versione funzionante e la sistemiamo insieme.'],
        ['Online e sempre aggiornato', 'Pubblico il sito. Con la gestione annuale mi occupo anche delle modifiche ai contenuti.'],
      ],
    },
    reasons: {
      eyebrow: '05 / Perché io', title: <>Cosa cambia<br /><em>in pratica.</em></>, text: 'Lavori direttamente con chi progetta, costruisce e aggiorna il tuo sito.',
      items: [
        'Mi scrivi su WhatsApp e ti rispondo io.',
        'Sai quanto spendi prima di iniziare.',
        'Il sito è disegnato per la tua attività.',
        'Si legge bene sul telefono, da dove ti cerca la maggior parte delle persone.',
      ],
    },
    about: { index: '06 / Chi sono', title: 'Sono Christian, web designer e sviluppatore a Trieste.', text: 'Seguo il tuo sito dalla grafica alla messa online, fino agli aggiornamenti. Sono anche traduttore professionista: la versione inglese la curo io.', cta: 'Chi sono' },
  },
  en: {
    eyebrow: 'Freelance web designer & developer',
    title: <>Custom websites. <em>First demo in 48&nbsp;hours.</em></>,
    intro: <>I build clear, fast websites for professionals and small businesses, easy to read on a phone. You only pay if you’re happy with the demo. After launch, I take care of the edits.</>,
    seeWork: 'See my work',
    quote: 'Get a quote',
    canvas: { top: 'DEMO IN 48 HOURS — NO DEPOSIT', side: 'DESIGN / DEVELOPMENT / LAUNCH', label: 'YOUR WEBSITE / 01', card: 'Custom, not a template', small: 'Annual care plan', big: 'Edits included' },
    meta: ['Trieste, Italy · Working remotely', 'Available for new projects', 'Scroll to explore'],
    introLabel: 'Approach',
    introIndex: '00 / In short',
    introLead: 'You always deal with me.',
    introText: 'I answer your messages, build your website and keep it up to date.',
    projects: { eyebrow: '01 / Work', title: 'Work and demos.', text: 'Four live websites and four demos to open and try. Scroll sideways to see them all.', all: 'All projects' },
    services: {
      eyebrow: '02 / Services', title: <>What I can<br /><em>do for you.</em></>, text: 'Tell me what you need and I’ll only suggest what’s useful to you.', link: 'Services and pricing',
      items: [
        ['Websites for your business', 'Who you are, what you offer and how to reach you, on one page or up to five. In English too.'],
        ['Landing pages', 'A single page to launch a service, an event or a promotion and collect enquiries.'],
        ['Edits included all year', 'With the annual care plan, you tell me what to change and I do it: copy, images, posts and pages. Domain name, hosting and backups are included.'],
        ['Redesigning your website', 'Is your site outdated, slow or no longer a good fit? I’ll rebuild it and keep what works.'],
        ['Online booking', 'Clients check availability or book through your website, without having to call you.'],
        ['Custom tools', 'Small web apps to replace spreadsheets, scattered notes and manual steps.'],
      ],
    },
    pricingIndex: '03 / Pricing',
    method: {
      eyebrow: '04 / How it works', title: <>From first message<br />to live website.</>, text: 'Four steps, with the price agreed before we start.',
      steps: [
        ['You get in touch', 'Tell me about your business and what you need. I’ll reply with a proposal and a clear price.'],
        ['You send the material', 'Copy and images. If you’re not sure what to prepare, I’ll tell you what’s needed, section by section.'],
        ['Demo in 48 hours', 'Within 48 hours of receiving your material, you’ll see the first working version, and we refine it together.'],
        ['Live and always up to date', 'I publish your website. With the care plan, I also handle every content edit.'],
      ],
    },
    reasons: {
      eyebrow: '05 / Why me', title: <>What it means<br /><em>in practice.</em></>, text: 'You work directly with the person who designs, builds and updates your website.',
      items: [
        'Message me on WhatsApp and I’ll reply myself.',
        'You know what you’ll spend before we start.',
        'Your website is designed around your business.',
        'It’s easy to read on a phone, where most people will look you up.',
      ],
    },
    about: { index: '06 / About', title: 'I’m Christian, a web designer and developer based in Trieste.', text: 'I look after your website from design to launch, and through every update. I’m also a professional translator, so I handle both languages myself.', cta: 'About me' },
  },
};

const n = (index: number) => String(index + 1).padStart(2, '0');

export function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-grid shell">
          <div className="hero-copy reveal is-visible">
            <p className="eyebrow"><span className="status-dot" /> {t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-accent" href={`#${sectionIds.projects[lang]}`}>{t.seeWork} <span aria-hidden="true">↓</span></a>
              <Link className="button button-ghost" href={href('contact', lang)}>{t.quote} <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="hero-canvas" aria-hidden="true">
            <div className="canvas-ruler ruler-top">{t.canvas.top}</div>
            <div className="canvas-ruler ruler-side">{t.canvas.side}</div>
            <div className="canvas-card canvas-card-primary"><span className="mini-label">{t.canvas.label}</span><strong>{t.canvas.card}</strong><div className="mini-lines"><i /><i /><i /></div></div>
            <div className="canvas-card canvas-card-secondary"><span>{t.canvas.small}</span><b>{t.canvas.big}</b></div>
            <div className="canvas-orbit"><span /></div><span className="canvas-cross cross-a">+</span><span className="canvas-cross cross-b">+</span>
          </div>
        </div>
        <div className="hero-meta shell"><span>{t.meta[0]}</span><span>{t.meta[1]}</span><span>{t.meta[2]} <b aria-hidden="true">↓</b></span></div>
      </section>

      <section className="intro-band" aria-label={t.introLabel}>
        <div className="shell intro-layout reveal"><p className="section-index">{t.introIndex}</p><p className="intro-statement">{t.introLead} <span>{t.introText}</span></p></div>
      </section>

      <section className="portfolio-section" id={sectionIds.projects[lang]}><div className="shell">
        <div className="section-heading reveal"><div><p className="eyebrow dark">{t.projects.eyebrow}</p><h2>{t.projects.title}</h2></div><p>{t.projects.text}</p></div>
        <ProjectGallery lang={lang} items={getProjects(lang)} layout="carousel" />
        <Link className="button button-dark section-cta" href={href('portfolio', lang)}>{t.projects.all} <span aria-hidden="true">↗</span></Link>
      </div></section>

      <section className="services-section" id={sectionIds.services[lang]}><div className="shell services-layout">
        <div className="services-heading reveal"><p className="eyebrow">{t.services.eyebrow}</p><h2>{t.services.title}</h2><p>{t.services.text}</p><Link className="text-link light-link" href={href('services', lang)}>{t.services.link} <span aria-hidden="true">↗</span></Link></div>
        <div className="services-list">{t.services.items.map(([title, text], index) => <article className="service-row reveal" key={title}><span>{n(index)}</span><div><h3>{title}</h3><p>{text}</p></div><b aria-hidden="true">↗</b></article>)}</div>
      </div></section>

      <Pricing lang={lang} index={t.pricingIndex} showFaqLink />

      <section className="method-section shell" id={sectionIds.process[lang]}>
        <div className="section-heading reveal"><div><p className="eyebrow dark">{t.method.eyebrow}</p><h2>{t.method.title}</h2></div><p>{t.method.text}</p></div>
        <div className="method-grid">{t.method.steps.map(([title, text], index) => <article className="method-card reveal" key={title}><div className="method-card-top"><span>{n(index)}</span><div className="method-marker" aria-hidden="true" /></div><div className="method-card-copy"><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>

      <section className="reasons-section"><div className="shell reasons-grid reveal">
        <div className="reasons-intro"><p className="eyebrow dark">{t.reasons.eyebrow}</p><h2>{t.reasons.title}</h2><p>{t.reasons.text}</p></div>
        <ol>{t.reasons.items.map((reason, index) => <li key={reason}><span>{n(index)}</span><p>{reason}</p></li>)}</ol>
      </div></section>

      <section className="about-preview shell"><div className="about-grid reveal"><p className="section-index">{t.about.index}</p><div><h2>{t.about.title}</h2><p>{t.about.text}</p><Link className="button button-dark" href={href('about', lang)}>{t.about.cta} <span aria-hidden="true">↗</span></Link></div><Portrait sizes="(max-width: 580px) 100vw, 420px" /></div></section>
      <ContactBand lang={lang} />
    </main>
  );
}
