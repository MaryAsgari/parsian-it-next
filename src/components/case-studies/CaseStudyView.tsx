import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { getService } from '@/content/services';
import { CASE_STUDIES, type CaseStudy } from '@/content/case-studies';
import { PAGE_UI } from '@/lib/seo-pages';

/** One case study: client, challenge, what we built, results, outcome, services used. */
export default function CaseStudyView({ cs, locale }: { cs: CaseStudy; locale: Locale }) {
  const c = cs.copy[locale];
  const ui = PAGE_UI[locale];
  const dir = localeConfig[locale].dir;
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const Go = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;
  const services = cs.services.map(getService).filter((x) => x !== undefined);
  const more = CASE_STUDIES.filter((x) => x.slug !== cs.slug);

  return (
    <article className="svc-page svc-detail" dir={dir}>
      <section className="svc-hero" aria-labelledby="cs-title">
        <div className="container-proto">
          <nav className="seo-crumbs" aria-label="Breadcrumb">
            <Link href={`/${locale}/`}>{ui.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/${locale}/case-studies/`}>{ui.caseStudies}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.name}</span>
          </nav>
          <p className="svc-chapter__label">{ui.client}: {c.client} · <span className="font-en">{cs.year}</span></p>
          <h1 id="cs-title" className="svc-hero__title svc-detail__title">{c.h1}</h1>
          <p className="svc-hero__sub svc-detail__lede">{c.summary}</p>
          <ul className="seo-results">
            {c.results.map((r) => (
              <li key={r.label}>
                <strong className="font-en" dir="ltr">{r.value}</strong>
                <span>{r.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="svc-chapter">
        <div className="container-proto svc-chapter__grid">
          <div className="svc-chapter__body">
            <h2 className="svc-section-title">{ui.challenge}</h2>
            <p className="svc-chapter__desc">{c.challenge}</p>
            <h2 className="svc-section-title seo-gap">{ui.approach}</h2>
            <ul className="seo-list">
              {c.approach.map((a) => <li key={a}>{a}</li>)}
            </ul>
            <h2 className="svc-section-title seo-gap">{ui.outcome}</h2>
            <p className="svc-chapter__desc">{c.outcome}</p>
            <p className="svc-chapter__label seo-gap">{ui.stack}</p>
            <ul className="svc-chapter__stack">
              {cs.tech.map((t) => <li key={t} className="font-en" dir="ltr">{t}</li>)}
            </ul>
            {cs.url && (
              <a className="pill-btn pill-btn--ghost seo-gap" href={cs.url} target="_blank" rel="noopener noreferrer">
                <span>{ui.visit}</span> <Go size={16} aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="svc-chapter__aside">
            <ul className={cs.phoneShots ? 'seo-gallery seo-gallery--phones' : 'seo-gallery'}>
              {cs.images.map((src, i) => (
                <li key={src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`${c.name} ${i + 1}`} loading={i ? 'lazy' : 'eager'} decoding="async" width={cs.phoneShots ? 554 : 1200} height={cs.phoneShots ? 1200 : 750} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="svc-chapter">
        <div className="container-proto">
          <h2 className="svc-chapter__label">{ui.relatedServices}</h2>
          <nav className="svc-hero__index">
            {services.map((s) => (
              <Link key={s.slug} href={`/${locale}/services/${s.slug}/`} className="svc-chip">{s.copy[locale].name}</Link>
            ))}
          </nav>
          <h2 className="svc-chapter__label seo-gap">{ui.caseStudies}</h2>
          <nav className="svc-hero__index">
            {more.map((m) => (
              <Link key={m.slug} href={`/${locale}/case-studies/${m.slug}/`} className="svc-chip">{m.copy[locale].name}</Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="svc-cta">
        <div className="container-proto">
          <div className="svc-cta__card">
            <h2>{ui.ctaTitle}</h2>
            <p>{ui.ctaSub}</p>
            <div className="svc-cta__actions">
              <Link href={`/${locale}/contact/`} className="pill-btn pill-btn--solid">
                <span className="pill-btn__icon" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
                <span>{ui.cta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
