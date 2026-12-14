import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import { flattenMessages } from '@/lib/messages-flat';
import { setContentLocale } from '@/lib/content-i18n/server';
import { ldJson, pageBreadcrumbLd } from '@/lib/seo-pages';
import { defaultShareImage } from '@/lib/seo/og';
import { PORTFOLIO } from '@/config/site';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import '@/components/labs/labs.css';
import './packages.css';

/** This page is written in English only for now: /en/packages/ is the one URL. */
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: 'en' }];
}

const SITE_URL = 'https://parsianitco.com';
const CANONICAL = `${SITE_URL}/en/packages/`;
const TITLE = 'Fixed-Price Packages for Startups | Parsian IT';
const DESCRIPTION =
  'Launch Site, MVP Sprint, AI Add-on and monthly Care Plans: a senior web and AI team with a fixed price, a fixed timeline and milestone payments.';
const WHATSAPP = 'https://wa.me/989122518754';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en') return {};
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: CANONICAL },
    openGraph: { type: 'website', url: CANONICAL, siteName: 'Parsian IT', locale: 'en_US', title: TITLE, description: DESCRIPTION, images: [defaultShareImage(locale)] },
  };
}

type Pkg = {
  name: string;
  tagline: string;
  price: string;
  timeline: string;
  includes: string;
  payment: string;
  extra: { label: string; text: string };
  featured?: boolean;
};

const PACKAGES: Pkg[] = [
  {
    name: 'Launch Site',
    tagline: 'A fast, modern website that explains your product and turns visitors into leads.',
    price: '$2,500',
    timeline: '3 weeks',
    includes: '5 to 8 pages, UI design in Figma, Next.js or WordPress build, CMS so your team can edit content, basic SEO, analytics, lead form',
    payment: '50% to start, 50% on delivery',
    extra: { label: 'Best for', text: 'Pre-seed and seed startups preparing a launch or a raise' },
  },
  {
    name: 'MVP Sprint',
    tagline: 'The first working version of your web product, ready for real users.',
    price: '$9,500',
    timeline: '8 weeks',
    includes: 'Sign-up and login, user dashboard, 1 to 2 core features, admin panel, API, UI design, deployment to your cloud',
    payment: '30% to start, 40% at the mid-point demo, 30% on delivery',
    extra: { label: 'Best for', text: 'Founders who have validated the idea and need a product to test with users or show investors' },
    featured: true,
  },
  {
    name: 'AI Add-on',
    tagline: 'Add useful AI to the product you already have.',
    price: '$3,500',
    timeline: '3 to 4 weeks',
    includes: 'An AI chat assistant or sales agent trained on your data, connection to ChatGPT or Claude through MCP, an activity dashboard so your team can review and undo AI actions',
    payment: '50% to start, 50% on delivery',
    extra: { label: 'Proof', text: 'We built the AI sales agent, admin console and CRM for UsedConex, a US shipping container marketplace' },
  },
];

const CARE = [
  { name: 'Basic', price: '$490', desc: 'Updates, security patches, uptime monitoring, 5 hours of development' },
  { name: 'Growth', price: '$1,200', desc: 'Everything in Basic, 15 hours of development, App Store and Google Play compliance' },
  { name: 'Scale', price: '$2,400', desc: '35 hours of development and priority response' },
];

const STEPS = [
  { title: 'Free 30-minute call', text: 'We learn about your goals and tell you honestly which package fits.' },
  { title: 'Written scope', text: 'A one-page scope with features, timeline and price, signed before work starts.' },
  { title: 'Build with weekly demos', text: 'You see progress every week on a shared board.' },
  { title: 'Launch and handover', text: 'Full source code, documentation and access are yours.' },
];

const FAQ = [
  { q: 'Who owns the code?', a: 'You do. All source code and accounts are handed over on final payment.' },
  { q: 'What if I need something not in the package?', a: 'We quote it separately as a fixed-price add-on before doing it.' },
  { q: 'How do I pay?', a: 'Milestone payments by card. You pay each milestone after you have seen the work for it.' },
  { q: 'How fast do you reply?', a: 'We reply within one business day.' },
];

export default async function PackagesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  if (loc !== 'en') notFound();
  setContentLocale(loc);
  const locale = loc as Locale;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb pk" dir="ltr" lang="en">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageBreadcrumbLd(locale, 'packages')) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLd) }} />

        <section className="lb-hero" aria-labelledby="pk-title">
          <div className="lb-wrap">
            <span className="lb-pill">
              <span className="lb-dot" aria-hidden />
              Packages
            </span>
            <h1 className="lb-hero__title" id="pk-title">Fixed-price packages for startups</h1>
            <p className="lb-hero__sub">
              A senior web and AI team for your product, with a fixed price, a fixed timeline and milestone payments. You see working software before each payment.
            </p>
            <ul className="lb-hero__facts">
              <li><Check size={16} aria-hidden />{PORTFOLIO.length} projects delivered across web, mobile and AI</li>
              <li><Check size={16} aria-hidden />Fixed scope and price agreed before we start</li>
              <li><Check size={16} aria-hidden />Weekly demo and a shared task board, so you always know where things stand</li>
            </ul>
            <div className="lb-hero__actions">
              <a className="lb-btn lb-btn--primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                Book a call on WhatsApp <ArrowRight size={16} aria-hidden />
              </a>
              <a className="lb-btn lb-btn--ghost" href="#packages">See the packages</a>
            </div>
          </div>
        </section>

        <section className="lb-sec" id="packages" aria-labelledby="pk-packages">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="pk-packages">Choose your package</h2>
              <p className="lb-lead">Each package has a fixed price and timeline. You pay by milestone, after you have seen the work.</p>
            </div>
            <div className="pk-grid">
              {PACKAGES.map((p) => (
                <article key={p.name} className={p.featured ? 'pk-card pk-card--featured' : 'pk-card'}>
                  <h3 className="pk-card__name">{p.name}</h3>
                  <p className="pk-card__tag">{p.tagline}</p>
                  <div className="pk-card__price">
                    <span className="pk-card__amount">{p.price}</span>
                    <span className="pk-card__time">{p.timeline}</span>
                  </div>
                  <dl>
                    <div><dt>Includes</dt><dd>{p.includes}</dd></div>
                    <div><dt>Payment</dt><dd>{p.payment}</dd></div>
                    <div><dt>{p.extra.label}</dt><dd>{p.extra.text}</dd></div>
                  </dl>
                  <a
                    className={p.featured ? 'lb-btn lb-btn--primary lb-btn--block' : 'lb-btn lb-btn--ghost lb-btn--block'}
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask about {p.name}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lb-sec lb-sec--tight" aria-labelledby="pk-care">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="pk-care">Care Plans (monthly)</h2>
              <p className="lb-lead">Keep your product secure, up to date and moving forward after launch.</p>
            </div>
            <div className="pk-care">
              {CARE.map((c) => (
                <div key={c.name} className="pk-care__item">
                  <h3 className="pk-care__name">{c.name}</h3>
                  <p className="pk-care__price">{c.price}<small>/month</small></p>
                  <p className="pk-care__desc">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lb-sec lb-sec--tight" aria-labelledby="pk-how">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="pk-how">How we work</h2>
            </div>
            <ol className="lb-steps lb-steps--with">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <span><strong>{s.title}:</strong> {s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lb-sec lb-sec--tight" aria-labelledby="pk-faq">
          <div className="lb-wrap lb-faq">
            <h2 className="lb-h2" id="pk-faq">FAQ</h2>
            <div className="lb-faq__list">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <ChevronDown size={18} aria-hidden />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="lb-sec" aria-labelledby="pk-cta">
          <div className="lb-wrap">
            <div className="pk-cta">
              <h2 className="lb-h2" id="pk-cta">Ready to start?</h2>
              <p>Book a free 30-minute call and get a fixed quote within 48 hours.</p>
              <div className="pk-cta__actions">
                <a className="lb-btn lb-btn--primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  Book a call on WhatsApp <ArrowRight size={16} aria-hidden />
                </a>
                <Link className="lb-btn lb-btn--ghost" href="/en/contact/">Other ways to reach us</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
