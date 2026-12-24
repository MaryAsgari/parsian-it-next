import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { SERVICE_ICON_BY_KEY, SERVICE_ICON_COMPONENTS } from '@/lib/it-icons';
import { SERVICES, type Service } from '@/content/services';
import { getCaseStudy } from '@/content/case-studies';
import { BLOG_POSTS } from '@/content/blog-posts';
import { SVC_PROCESS } from '@/components/services/ServicesPageView';
import { PAGE_UI } from '@/lib/seo-pages';
import DiscoveryForm from '@/components/services/DiscoveryForm';
import DiscoveryCtaLink from '@/components/services/DiscoveryCtaLink';

/** One service: hero, deliverables, fit, process, related case studies, FAQ, CTA. */
export default function ServiceDetailView({ service, locale }: { service: Service; locale: Locale }) {
  const c = service.copy[locale];
  const ui = PAGE_UI[locale];
  const dir = localeConfig[locale].dir;
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const Icon = SERVICE_ICON_BY_KEY[service.icon] ?? SERVICE_ICON_COMPONENTS[0];
  const cases = service.cases.map(getCaseStudy).filter((x) => x !== undefined);
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  // Internal links: articles in this language that link to this service.
  const svcHref = `/${locale}/services/${service.slug}/`;
  const articles = BLOG_POSTS.filter((p) => p.copy[locale]?.links?.some((l) => l.href === svcHref)).slice(0, 4);
  const RELATED_TITLE: Record<Locale, string> = { en: 'Related pages', ar: 'صفحات ذات صلة', fa: 'صفحه‌های مرتبط' };
  const ARTICLES_TITLE: Record<Locale, string> = { en: 'Articles on this topic', ar: 'مقالات حول هذا الموضوع', fa: 'مقاله‌های مرتبط' };

  return (
    <div className="svc-page svc-detail" dir={dir}>
      <section className="svc-hero" aria-labelledby="svc-title">
        <div className="container-proto">
          <nav className="seo-crumbs" aria-label="Breadcrumb">
            <Link href={`/${locale}/`}>{ui.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/${locale}/services/`}>{ui.services}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.name}</span>
          </nav>
          <span className="svc-chapter__icon" aria-hidden="true"><Icon size={26} strokeWidth={1.6} /></span>
          <h1 id="svc-title" className="svc-hero__title svc-detail__title">{c.h1}</h1>
          <p className="svc-hero__sub svc-detail__lede">{c.lede}</p>
          <div className="svc-cta__actions svc-detail__actions">
            {c.discovery ? (
              <DiscoveryCtaLink service={service.slug} placement="hero" className="pill-btn pill-btn--solid">
                <span className="pill-btn__icon" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
                <span>{c.discovery.cta}</span>
              </DiscoveryCtaLink>
            ) : (
              <Link href={`/${locale}/contact/`} className="pill-btn pill-btn--solid">
                <span className="pill-btn__icon" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
                <span>{ui.cta}</span>
              </Link>
            )}
            {cases[0] && (
              <Link href={`/${locale}/case-studies/${cases[0].slug}/`} className="pill-btn pill-btn--ghost">
                {ui.readCase}: {cases[0].copy[locale].name}
              </Link>
            )}
            {/* SEO: the Persian web-design service links to its price list (قیمت طراحی سایت). */}
            {locale === 'fa' && (service.slug === 'web-development' || service.slug === 'corporate-website-design' || service.slug === 'medical-website-design') && (
              <Link href="/fa/packages/" className="pill-btn pill-btn--ghost">قیمت طراحی سایت</Link>
            )}
          </div>
          {c.quick && c.quick.length > 0 && (
            <dl className="svc-quick">
              {c.quick.map((r) => (
                <div key={r.k} className="svc-quick__row">
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="svc-chapter" aria-labelledby="svc-deliver-title">
        <div className="container-proto">
          <h2 id="svc-deliver-title" className="svc-section-title">{ui.deliver}</h2>
          <ul className="seo-cards">
            {c.deliverables.map((d) => (
              <li key={d.title} className="seo-card glass">
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
              </li>
            ))}
          </ul>
          {service.related && service.related.length > 0 && (
            <nav className="svc-hero__index svc-related" aria-label={RELATED_TITLE[locale]}>
              <h2 className="svc-chapter__label">{RELATED_TITLE[locale]}</h2>
              {service.related.filter((r) => r.label[locale]).map((r) => (
                <Link key={r.href} href={r.href.replace(/^\/fa\//, `/${locale}/`)} className="svc-chip">
                  {r.label[locale]}
                </Link>
              ))}
            </nav>
          )}
          <div className="seo-split">
            <div>
              <h2 className="svc-chapter__label">{ui.fit}</h2>
              <p className="svc-chapter__desc">{c.fit}</p>
            </div>
            <div>
              <h2 className="svc-chapter__label">{ui.stack}</h2>
              <ul className="svc-chapter__stack">
                {service.stack.map((t) => (
                  <li key={t} className="font-en" dir="ltr">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {c.example && (
        <section className="svc-chapter svc-example" aria-labelledby="svc-example-title">
          <div className="container-proto">
            <h2 id="svc-example-title" className="svc-section-title">{c.example.title}</h2>
            <p className="svc-chapter__desc">{c.example.intro}</p>
            <figure className="svc-example__figure">
              <ol className="svc-timeline">
                {c.example.steps.map((st, i) => (
                  <li key={st.title} className="svc-timeline__step">
                    <span className="svc-timeline__num font-en">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{st.title}</h3>
                    <p>{st.desc}</p>
                  </li>
                ))}
              </ol>
              <figcaption className="svc-example__caption">{c.example.caption}</figcaption>
            </figure>
            <p className="svc-example__note">{c.example.note}</p>
          </div>
        </section>
      )}

      <section className="svc-process" aria-labelledby="svc-process-title">
        <div className="container-proto">
          <h2 id="svc-process-title" className="svc-section-title">{ui.process}</h2>
          <ol className="svc-timeline">
            {SVC_PROCESS[locale].map((st) => (
              <li key={st.num} className="svc-timeline__step">
                <span className="svc-timeline__num font-en">{st.num}</span>
                <h3>{st.title}</h3>
                <p>{st.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="svc-chapter" aria-labelledby="svc-cases-title">
          <div className="container-proto">
            <h2 id="svc-cases-title" className="svc-section-title">{ui.related}</h2>
            <ul className="svc-cases" data-count={cases.length}>
              {cases.map((cs) => {
                const cc = cs.copy[locale];
                // h1 reads "Name: what it is"; show the part after the colon as the subtitle.
                const colon = cc.h1.search(/[:：]/);
                const subtitle = colon > 0 ? cc.h1.slice(colon + 1).trim() : cc.summary;
                const result = cc.results[0];
                return (
                  <li key={cs.slug}>
                    <Link className="svc-case" href={`/${locale}/case-studies/${cs.slug}/`}>
                      <span className="svc-case__media">
                        <span className="svc-case__bar" aria-hidden="true"><i /><i /><i /></span>
                        <span className="svc-case__shot">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={cs.images[0]} alt={cc.name} loading="lazy" decoding="async" width={1200} height={750} />
                        </span>
                      </span>
                      <span className="svc-case__body">
                        <span className="svc-case__top">
                          <span className="svc-case__name">{cc.name}</span>
                          <span className="svc-case__year font-en">{cs.year}</span>
                        </span>
                        <span className="svc-case__sub">{subtitle}</span>
                        {result && (
                          <span className="svc-case__result">
                            <strong className="svc-case__value">{result.value}</strong>
                            <span className="svc-case__label">{result.label}</span>
                          </span>
                        )}
                        <span className="svc-case__foot">
                          <span className="svc-case__client">{cc.client}</span>
                          <span className="svc-case__go" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="svc-chapter" aria-labelledby="svc-articles-title">
          <div className="container-proto">
            <h2 id="svc-articles-title" className="svc-section-title">{ARTICLES_TITLE[locale]}</h2>
            <ul className="svc-articles">
              {articles.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${locale}/blog/${p.slug}/`} className="svc-article glass">
                    <span className="svc-article__title">{p.copy[locale]!.title}</span>
                    <span className="svc-article__desc">{p.copy[locale]!.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="svc-chapter" aria-labelledby="svc-faq-title">
        <div className="container-proto seo-faq-wrap">
          <h2 id="svc-faq-title" className="svc-section-title">{ui.faq}</h2>
          <div className="seo-faq">
            {c.faqs.map((f) => (
              <details key={f.q} className="seo-faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-chapter" aria-labelledby="svc-other-title">
        <div className="container-proto">
          <h2 id="svc-other-title" className="svc-chapter__label">{ui.otherServices}</h2>
          <nav className="svc-hero__index">
            {others.map((s) => (
              <Link key={s.slug} href={`/${locale}/services/${s.slug}/`} className="svc-chip">{s.copy[locale].name}</Link>
            ))}
          </nav>
        </div>
      </section>

      {c.discovery ? (
        <section id="discovery" className="svc-cta svc-discovery" aria-labelledby="svc-cta-title">
          <div className="container-proto">
            <div className="svc-cta__card svc-discovery__card">
              <h2 id="svc-cta-title">{c.discovery.cta}</h2>
              <p>{c.discovery.helper}</p>
              <div className="svc-discovery__form">
                <DiscoveryForm service={service.slug} cta={c.discovery.cta} />
              </div>
            </div>
          </div>
        </section>
      ) : (
      <section className="svc-cta" aria-labelledby="svc-cta-title">
        <div className="container-proto">
          <div className="svc-cta__card">
            <h2 id="svc-cta-title">{ui.ctaTitle}</h2>
            <p>{ui.ctaSub}</p>
            <div className="svc-cta__actions">
              <Link href={`/${locale}/contact/`} className="pill-btn pill-btn--solid">
                <span className="pill-btn__icon" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
                <span>{ui.cta}</span>
              </Link>
              <Link href={`/${locale}/services/`} className="pill-btn pill-btn--ghost">{ui.allServices}</Link>
            </div>
          </div>
        </div>
      </section>
      )}
    </div>
  );
}
