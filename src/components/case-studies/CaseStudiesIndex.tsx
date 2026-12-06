import Link from 'next/link';
import { type Locale, localeConfig } from '@/lib/i18n';
import { CASE_STUDIES } from '@/content/case-studies';
import { PAGE_UI } from '@/lib/seo-pages';

export default function CaseStudiesIndex({ locale }: { locale: Locale }) {
  const ui = PAGE_UI[locale];
  return (
    <div className="svc-page svc-detail" dir={localeConfig[locale].dir}>
      <section className="svc-hero" aria-labelledby="cs-index-title">
        <div className="container-proto">
          <nav className="seo-crumbs" aria-label="Breadcrumb">
            <Link href={`/${locale}/`}>{ui.home}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{ui.caseStudies}</span>
          </nav>
          <h1 id="cs-index-title" className="svc-hero__title svc-detail__title">{ui.casesTitle}</h1>
          <p className="svc-hero__sub">{ui.casesSub}</p>
        </div>
      </section>
      <section className="svc-chapter">
        <div className="container-proto">
          <ul className="svc-projects seo-case-grid">
            {CASE_STUDIES.map((cs) => {
              const c = cs.copy[locale];
              return (
                <li key={cs.slug}>
                  <Link className="svc-project glass" href={`/${locale}/case-studies/${cs.slug}/`}>
                    <span className="svc-project__media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={cs.images[0]} alt={c.name} loading="lazy" decoding="async" width={1200} height={750} />
                    </span>
                    <span className="svc-project__meta">
                      <span className="svc-project__cat">{c.client}</span>
                      <span className="svc-project__name">{c.h1}</span>
                      <span className="svc-project__desc">{c.results[0]?.value} {c.results[0]?.label}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
