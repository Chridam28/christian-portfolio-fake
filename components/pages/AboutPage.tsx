import { ContactBand } from '@/components/ContactBand';
import { PageHero } from '@/components/PageHero';
import { Portrait } from '@/components/Portrait';
import type { Lang } from '@/lib/i18n';

const copy = {
  it: {
    hero: { eyebrow: 'Chi sono / Christian', title: 'Ciao, sono Christian.', intro: 'Sono web designer e sviluppatore freelance a Trieste. Creo siti per professionisti e piccole attività in tutta Italia.', meta: 'Trieste · Clienti in tutta Italia' },
    index: 'Come lavoro',
    lead: 'Parli con me, dal primo messaggio agli aggiornamenti.',
    paragraphs: [
      'Seguo il tuo sito dall’inizio alla fine: organizzo i contenuti, disegno le pagine, lo sviluppo, lo metto online e lo aggiorno.',
      'Così hai risposte veloci e sai sempre a chi scrivere quando qualcosa va cambiato. Con la gestione annuale le modifiche ai contenuti sono già incluse.',
      'Lavoro con psicologi, studi professionali, strutture ricettive e piccole attività. Posso farti un sito semplice e veloce oppure aggiungere prenotazioni online, aree riservate e strumenti su misura.',
      'Sono anche traduttore professionista: se hai clienti stranieri, traduco e localizzo io il sito in inglese.',
    ],
    values: ['Ti ascolto prima di proporti qualcosa', 'Progetto prima per lo smartphone', 'Ti spiego ogni scelta in parole semplici', 'Dopo il lancio resto a disposizione'],
    areasTitle: 'Con chi lavoro',
    areas: ['Professionisti sanitari', 'Consulenti e studi', 'Attività locali', 'Hospitality', 'Mondo animale', 'Sport e organizzazioni', 'Piccole imprese', 'Strumenti interni'],
  },
  en: {
    hero: { eyebrow: 'About / Christian', title: 'Hi, I’m Christian.', intro: 'I’m a freelance web designer and developer based in Trieste, Italy. I build websites for professionals and small businesses.', meta: 'Trieste, Italy · Working remotely' },
    index: 'How I work',
    lead: 'You talk to me, from the first message to every update.',
    paragraphs: [
      'I look after your website from start to finish: I organise the content, design the pages, build the site, take it live and keep it up to date.',
      'You get quick answers and always know who to message when something needs changing. With the annual care plan, content edits are already included.',
      'I work with psychologists, professional practices, guest houses and small businesses. I can build you a simple, fast website or add online booking, members’ areas and custom tools.',
      'I’m also a professional translator: if your clients speak Italian and English, I translate and localise the website myself.',
    ],
    values: ['I listen before I propose anything', 'I design for smartphones first', 'I explain every choice in plain language', 'I’m still here after launch'],
    areasTitle: 'Who I work with',
    areas: ['Healthcare professionals', 'Consultants and practices', 'Local businesses', 'Hospitality', 'Pets and animal care', 'Sport and organisations', 'Small businesses', 'Internal tools'],
  },
};

export function AboutPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <main>
      <PageHero eyebrow={t.hero.eyebrow} title={t.hero.title} intro={t.hero.intro} meta={t.hero.meta} />
      <section className="about-page shell">
        <div className="about-lead reveal"><p className="section-index">{t.index}</p><h2>{t.lead}</h2></div>
        <div className="about-copy reveal">{t.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <div className="values-panel reveal"><Portrait sizes="(max-width: 580px) 100vw, 420px" /><ul>{t.values.map((value, index) => <li key={value}><span>{String(index + 1).padStart(2, '0')}</span>{value}</li>)}</ul></div>
      </section>
      <section className="working-area"><div className="shell"><p className="eyebrow">{t.areasTitle}</p><div className="working-grid">{t.areas.map((item, index) => <div className="reveal" key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>)}</div></div></section>
      <ContactBand lang={lang} />
    </main>
  );
}
