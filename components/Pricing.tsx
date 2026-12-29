import Link from 'next/link';
import { pricing } from '@/data/pricing';
import { whatsappMessageUrl } from '@/data/site';
import { href, sectionIds, type Lang } from '@/lib/i18n';

type PricingProps = {
  lang: Lang;
  index: string;
  showFaqLink?: boolean;
};

export function Pricing({ lang, index, showFaqLink = false }: PricingProps) {
  const { packages, landing, payment, maintenanceIncludes } = pricing[lang];
  const t = lang === 'en'
    ? {
      title: <>Clear prices,<br /><em>agreed upfront.</em></>,
      intro: 'Choose a package, send me your copy and images, and within 48 hours you’ll see the first working demo of your website.',
      planLabel: 'Annual care plan · €350/year',
      planTitle: <>Want to change something? <em>Message me and it’s done.</em></>,
      planText: 'All year round, content edits are included: copy, images, posts and existing pages. No quote every time, no dashboard to learn. Only major work, such as new features or a redesign, is quoted separately.',
      planList: 'The plan also covers',
      cta: 'Get a quote',
      recommended: 'Recommended',
      launch: 'Launch price until 31 March 2027',
      save: (amount: string) => `Save ${amount}`,
      after: (price: string) => <>from 1 April <b>{price}</b></>,
      maintenance: '+ €350/year care plan, edits included',
      firstYear: 'First-year total',
      choose: (name: string) => `Choose ${name}`,
      landingCta: 'Ask about a landing page',
      newTab: 'opens WhatsApp in a new tab',
      summary: 'Packages at a glance',
      faq: 'Read the FAQs',
    }
    : {
      title: <>Prezzi chiari,<br /><em>decisi prima.</em></>,
      intro: 'Scegli il pacchetto, mi mandi testi e immagini e in 48 ore vedi la prima demo funzionante del tuo sito.',
      planLabel: 'Gestione annuale · 350 €/anno',
      planTitle: <>Vuoi cambiare qualcosa? <em>Mi scrivi e lo faccio io.</em></>,
      planText: 'Per tutto l’anno le modifiche ai contenuti sono incluse: testi, immagini, post, pagine già presenti. Nessun preventivo ogni volta, nessun pannello da imparare. Solo i lavori grossi, come nuove funzioni o un rifacimento, li valutiamo a parte.',
      planList: 'Nella gestione è incluso anche',
      cta: 'Chiedimi un preventivo',
      recommended: 'Consigliato',
      launch: 'Prezzo di lancio fino al 31 marzo 2027',
      save: (amount: string) => `Risparmi ${amount}`,
      after: (price: string) => <>dal 1° aprile <b>{price}</b></>,
      maintenance: '+ 350 €/anno di gestione, modifiche incluse',
      firstYear: 'Totale primo anno',
      choose: (name: string) => `Scelgo ${name}`,
      landingCta: 'Chiedimi una landing',
      newTab: 'apre WhatsApp in una nuova scheda',
      summary: 'I pacchetti in breve',
      faq: 'Leggi le domande frequenti',
    };

  return (
    <section className="pricing-section" id={sectionIds.pricing[lang]} aria-labelledby="pricing-title">
      <div className="shell">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow dark">{index}</p>
            <h2 id="pricing-title">{t.title}</h2>
          </div>
          <p>{t.intro}</p>
        </div>

        <nav className="pricing-summary" aria-label={t.summary}>
          {packages.map((item) => (
            <a href={`#pack-${item.id}`} className={item.highlight ? 'is-highlight' : undefined} key={item.id}>
              <span>{item.name}{item.highlight && <small>{t.recommended}</small>}</span>
              <span className="pricing-summary-price"><strong>{item.price}</strong>{item.priceAfter && <small>{t.after(item.priceAfter)}</small>}</span>
            </a>
          ))}
        </nav>

        <div className="pricing-grid">
          {packages.map((item) => (
            <article className={`pricing-card reveal${item.highlight ? ' is-highlight' : ''}`} id={`pack-${item.id}`} key={item.id}>
              <div className="pricing-name"><h3>{item.name}</h3>{item.highlight && <span className="pricing-badge">{t.recommended}</span>}</div>
              {item.priceAfter && <p className="pricing-launch">{t.launch}</p>}
              <p className="pricing-price"><strong>{item.price}</strong></p>
              {item.priceAfter && <p className="pricing-saving">{item.saving && <strong>{t.save(item.saving)}</strong>}<span>{t.after(item.priceAfter)}</span></p>}
              <p className="pricing-maintenance">{t.maintenance}</p>
              <p className="pricing-first-year">{t.firstYear}: {item.firstYear}</p>
              <p className="pricing-pitch">{item.pitch}</p>
              <ul>{item.includes.map((line) => <li key={line}>{line}</li>)}</ul>
              <a className={`button ${item.highlight ? 'button-accent' : 'button-dark'} pricing-cta`} href={whatsappMessageUrl(item.message)} target="_blank" rel="noopener noreferrer" data-package={item.id} aria-label={`${t.choose(item.name)} (${t.newTab})`}>{t.choose(item.name)} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>

        <div className="landing-note reveal">
          <p><strong>{landing.title}</strong> {landing.text}</p>
          <a className="text-link" href={whatsappMessageUrl(landing.message)} target="_blank" rel="noopener noreferrer" data-package="landing" aria-label={`${t.landingCta} (${t.newTab})`}>{t.landingCta} <span aria-hidden="true">↗</span></a>
        </div>

        <div className="payment-note reveal">
          <span aria-hidden="true">€</span>
          <p><strong>{payment.title}</strong> {payment.text}</p>
        </div>

        <div className="maintenance-box reveal">
          <div>
            <p className="eyebrow">{t.planLabel}</p>
            <h3>{t.planTitle}</h3>
            <p>{t.planText}</p>
          </div>
          <div>
            <p className="list-title">{t.planList}</p>
            <ul>{maintenanceIncludes.map((line) => <li key={line}>{line}</li>)}</ul>
            <div className="maintenance-actions">
              <Link className="button button-accent" href={href('contact', lang)}>{t.cta} <span aria-hidden="true">↗</span></Link>
              {showFaqLink && <Link className="text-link light-link" href={href('faq', lang)}>{t.faq} <span aria-hidden="true">↗</span></Link>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
