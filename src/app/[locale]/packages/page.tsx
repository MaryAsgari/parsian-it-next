import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react';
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
import FaPricing from './FaPricing';

/**
 * /en/ and /ar/packages/: fixed-price startup packages (USD), hreflang pair.
 * /fa/packages/: a different page, the Persian website-design price list (FaPricing), with no hreflang pair.
 */
const PAGE_LOCALES = ['en', 'ar'] as const;
type PageLocale = (typeof PAGE_LOCALES)[number];
const isPageLocale = (l: string): l is PageLocale => (PAGE_LOCALES as readonly string[]).includes(l);

export const dynamicParams = false;
export function generateStaticParams() {
  return [...PAGE_LOCALES, 'fa'].map((locale) => ({ locale }));
}

const FA_TITLE = 'قیمت طراحی سایت ۱۴۰۵؛ تعرفهٔ وردپرسی و اختصاصی | پارسیان آی‌تی';
const FA_DESCRIPTION =
  'قیمت پایهٔ طراحی سایت شخصی، شرکتی، فروشگاهی و پزشکی؛ وردپرسی از ۱۵ و وب‌سایت شرکتی اختصاصی با React و Node.js از ۵۵ میلیون تومان، با زمان اجرا، امکانات اضافه و پشتیبانی.';

const SITE_URL = 'https://parsianitco.com';
/** Prices, timelines' numbers, payment splits and this link are the same in every language. */
const WHATSAPP = 'https://wa.me/989122518754';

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

type Copy = {
  title: string;
  description: string;
  ogLocale: string;
  pill: string;
  h1: string;
  sub: string;
  facts: [(n: number) => string, string, string];
  ctaCall: string;
  seePackages: string;
  pkTitle: string;
  pkLead: string;
  labels: { includes: string; payment: string };
  ask: (name: string) => string;
  packages: Pkg[];
  careTitle: string;
  careLead: string;
  perMonth: string;
  care: { name: string; price: string; desc: string }[];
  howTitle: string;
  steps: { title: string; text: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  readyTitle: string;
  readyText: string;
  otherWays: string;
};

const COPY: Record<PageLocale, Copy> = {
  en: {
    title: 'Fixed-Price Packages for Startups | Parsian IT',
    description:
      'Launch Site, MVP Sprint, AI Add-on and monthly Care Plans: a senior web and AI team with a fixed price, a fixed timeline and milestone payments.',
    ogLocale: 'en_US',
    pill: 'Packages',
    h1: 'Fixed-price packages for startups',
    sub: 'A senior web and AI team for your product, with a fixed price, a fixed timeline and milestone payments. You see working software before each payment.',
    facts: [
      (n) => `${n} projects delivered across web, mobile and AI`,
      'Fixed scope and price agreed before we start',
      'Weekly demo and a shared task board, so you always know where things stand',
    ],
    ctaCall: 'Book a call on WhatsApp',
    seePackages: 'See the packages',
    pkTitle: 'Choose your package',
    pkLead: 'Each package has a fixed price and timeline. You pay by milestone, after you have seen the work.',
    labels: { includes: 'Includes', payment: 'Payment' },
    ask: (name) => `Ask about ${name}`,
    packages: [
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
    ],
    careTitle: 'Care Plans (monthly)',
    careLead: 'Keep your product secure, up to date and moving forward after launch.',
    perMonth: '/month',
    care: [
      { name: 'Basic', price: '$490', desc: 'Updates, security patches, uptime monitoring, 5 hours of development' },
      { name: 'Growth', price: '$1,200', desc: 'Everything in Basic, 15 hours of development, App Store and Google Play compliance' },
      { name: 'Scale', price: '$2,400', desc: '35 hours of development and priority response' },
    ],
    howTitle: 'How we work',
    steps: [
      { title: 'Free 30-minute call', text: 'We learn about your goals and tell you honestly which package fits.' },
      { title: 'Written scope', text: 'A one-page scope with features, timeline and price, signed before work starts.' },
      { title: 'Build with weekly demos', text: 'You see progress every week on a shared board.' },
      { title: 'Launch and handover', text: 'Full source code, documentation and access are yours.' },
    ],
    faqTitle: 'FAQ',
    faq: [
      { q: 'Who owns the code?', a: 'You do. All source code and accounts are handed over on final payment.' },
      { q: 'What if I need something not in the package?', a: 'We quote it separately as a fixed-price add-on before doing it.' },
      { q: 'How do I pay?', a: 'Milestone payments by card. You pay each milestone after you have seen the work for it.' },
      { q: 'How fast do you reply?', a: 'We reply within one business day.' },
    ],
    readyTitle: 'Ready to start?',
    readyText: 'Book a free 30-minute call and get a fixed quote within 48 hours.',
    otherWays: 'Other ways to reach us',
  },
  ar: {
    title: 'باقات بأسعار ثابتة للشركات الناشئة | بارسيان آي تي',
    description:
      'موقع الإطلاق، والنسخة الأولية MVP، وإضافة الذكاء الاصطناعي، وخطط الرعاية الشهرية: فريق متمرّس في الويب والذكاء الاصطناعي بسعر ثابت وجدول زمني محدد ودفعات على مراحل.',
    ogLocale: 'ar_AE',
    pill: 'الباقات',
    h1: 'باقات بأسعار ثابتة للشركات الناشئة',
    sub: 'فريق متمرّس في تطوير الويب والذكاء الاصطناعي يعمل على منتجك، بسعر ثابت وجدول زمني محدد ودفعات مرتبطة بمراحل التنفيذ. ترى برمجيات تعمل فعلاً قبل كل دفعة.',
    facts: [
      (n) => `${n} مشروعاً منجزاً في الويب وتطبيقات الجوال والذكاء الاصطناعي`,
      'نطاق العمل والسعر متفق عليهما قبل البدء',
      'عرض أسبوعي ولوحة مهام مشتركة، لتبقى على اطلاع دائم بسير العمل',
    ],
    ctaCall: 'احجز مكالمة عبر واتساب',
    seePackages: 'استعرض الباقات',
    pkTitle: 'اختر باقتك',
    pkLead: 'لكل باقة سعر ثابت ومدة محددة، وتدفع على مراحل بعد أن ترى العمل المنجز.',
    labels: { includes: 'تشمل', payment: 'الدفع' },
    ask: (name) => `استفسر عن ${name}`,
    packages: [
      {
        name: 'موقع الإطلاق',
        tagline: 'موقع سريع وعصري يعرّف بمنتجك ويحوّل الزوار إلى عملاء محتملين.',
        price: '$2,500',
        timeline: '3 أسابيع',
        includes:
          'من 5 إلى 8 صفحات، وتصميم الواجهات في Figma، والتطوير بـ Next.js أو WordPress، ونظام إدارة محتوى (CMS) يتيح لفريقك تعديل المحتوى، وتهيئة أساسية لمحركات البحث (SEO)، وأدوات تحليل الزيارات، ونموذج لاستقبال العملاء المحتملين',
        payment: '50% عند البدء، و50% عند التسليم',
        extra: { label: 'مناسبة لـ', text: 'الشركات الناشئة في مرحلتي Pre-seed وSeed التي تستعد للإطلاق أو لجولة تمويل' },
      },
      {
        name: 'النسخة الأولية MVP',
        tagline: 'النسخة العاملة الأولى من منتجك على الويب، جاهزة للمستخدمين الحقيقيين.',
        price: '$9,500',
        timeline: '8 أسابيع',
        includes:
          'التسجيل وتسجيل الدخول، ولوحة تحكم للمستخدم، وميزة أو ميزتان أساسيتان، ولوحة إدارة، وواجهة برمجة تطبيقات (API)، وتصميم الواجهات، والنشر على الخادم السحابي الخاص بك',
        payment: '30% عند البدء، و40% عند العرض التجريبي في منتصف المشروع، و30% عند التسليم',
        extra: { label: 'مناسبة لـ', text: 'المؤسسين الذين تحققوا من فكرتهم ويحتاجون إلى منتج يختبرونه مع المستخدمين أو يعرضونه على المستثمرين' },
        featured: true,
      },
      {
        name: 'إضافة الذكاء الاصطناعي',
        tagline: 'أضف ذكاءً اصطناعياً مفيداً إلى المنتج الذي تملكه بالفعل.',
        price: '$3,500',
        timeline: 'من 3 إلى 4 أسابيع',
        includes:
          'مساعد محادثة ذكي أو وكيل مبيعات مدرَّب على بياناتك، والربط مع ChatGPT أو Claude عبر بروتوكول MCP، ولوحة نشاط تتيح لفريقك مراجعة إجراءات الذكاء الاصطناعي والتراجع عنها',
        payment: '50% عند البدء، و50% عند التسليم',
        extra: { label: 'من أعمالنا', text: 'بنينا وكيل المبيعات الذكي ولوحة الإدارة ونظام CRM لمنصة UsedConex، وهي سوق أمريكية لحاويات الشحن' },
      },
    ],
    careTitle: 'خطط الرعاية (شهرياً)',
    careLead: 'حافظ على أمان منتجك وتحديثه واستمرار تطوّره بعد الإطلاق.',
    perMonth: ' شهرياً',
    care: [
      { name: 'الأساسية', price: '$490', desc: 'التحديثات، والتصحيحات الأمنية، ومراقبة جاهزية الخدمة، و5 ساعات من التطوير' },
      { name: 'النمو', price: '$1,200', desc: 'كل ما في الخطة الأساسية، و15 ساعة من التطوير، والتوافق مع متطلبات App Store وGoogle Play' },
      { name: 'التوسّع', price: '$2,400', desc: '35 ساعة من التطوير وأولوية في الاستجابة' },
    ],
    howTitle: 'كيف نعمل',
    steps: [
      { title: 'مكالمة مجانية لمدة 30 دقيقة', text: 'نتعرّف على أهدافك ونخبرك بصراحة أي باقة تناسبك.' },
      { title: 'نطاق عمل مكتوب', text: 'وثيقة من صفحة واحدة تحدد الميزات والجدول الزمني والسعر، تُوقَّع قبل بدء العمل.' },
      { title: 'تطوير مع عروض أسبوعية', text: 'تتابع التقدم كل أسبوع عبر لوحة مشتركة.' },
      { title: 'الإطلاق والتسليم', text: 'الشيفرة المصدرية كاملة والتوثيق وصلاحيات الوصول كلها ملكك.' },
    ],
    faqTitle: 'الأسئلة الشائعة',
    faq: [
      { q: 'من يملك الشيفرة المصدرية؟', a: 'أنت. نسلّمك الشيفرة المصدرية كاملة وجميع الحسابات عند سداد الدفعة النهائية.' },
      { q: 'ماذا لو احتجت إلى شيء غير مشمول في الباقة؟', a: 'نقدّم لك عرض سعر منفصلاً وثابتاً لهذه الإضافة قبل تنفيذها.' },
      { q: 'كيف أدفع؟', a: 'دفعات على مراحل بالبطاقة. تدفع كل مرحلة بعد أن ترى العمل المنجز فيها.' },
      { q: 'ما سرعة ردّكم؟', a: 'نرد خلال يوم عمل واحد.' },
    ],
    readyTitle: 'هل أنت مستعد للبدء؟',
    readyText: 'احجز مكالمة مجانية لمدة 30 دقيقة واحصل على عرض سعر ثابت خلال 48 ساعة.',
    otherWays: 'طرق أخرى للتواصل معنا',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (locale === 'fa') {
    const canonical = `${SITE_URL}/fa/packages/`;
    return {
      title: { absolute: FA_TITLE },
      description: FA_DESCRIPTION,
      alternates: { canonical },
      openGraph: { type: 'website', url: canonical, siteName: 'Parsian IT', locale: 'fa_IR', title: FA_TITLE, description: FA_DESCRIPTION, images: [defaultShareImage('fa')] },
    };
  }
  if (!isPageLocale(locale)) return {};
  const c = COPY[locale];
  const canonical = `${SITE_URL}/${locale}/packages/`;
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: {
      canonical,
      languages: { en: `${SITE_URL}/en/packages/`, ar: `${SITE_URL}/ar/packages/`, 'x-default': `${SITE_URL}/en/packages/` },
    },
    openGraph: { type: 'website', url: canonical, siteName: 'Parsian IT', locale: c.ogLocale, title: c.title, description: c.description, images: [defaultShareImage(locale)] },
  };
}

export default async function PackagesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  if (loc === 'fa') {
    setContentLocale('fa');
    const messages = flattenMessages((await getMessages('fa')) as Record<string, unknown>);
    return (
      <>
        <Navbar locale="fa" messages={messages} />
        <FaPricing />
        <Footer locale="fa" messages={messages} />
      </>
    );
  }
  if (!isPageLocale(loc)) notFound();
  setContentLocale(loc);
  const locale = loc as Locale;
  const c = COPY[loc];
  const rtl = loc === 'ar';
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const messages = flattenMessages((await getMessages(locale)) as Record<string, unknown>);

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: loc,
    mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="lb pk" dir={rtl ? 'rtl' : 'ltr'} lang={loc}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageBreadcrumbLd(locale, 'packages')) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLd) }} />

        <section className="lb-hero" aria-labelledby="pk-title">
          <div className="lb-wrap">
            <span className="lb-pill">
              <span className="lb-dot" aria-hidden />
              {c.pill}
            </span>
            <h1 className="lb-hero__title" id="pk-title">{c.h1}</h1>
            <p className="lb-hero__sub">{c.sub}</p>
            <ul className="lb-hero__facts">
              <li><Check size={16} aria-hidden />{c.facts[0](PORTFOLIO.length)}</li>
              <li><Check size={16} aria-hidden />{c.facts[1]}</li>
              <li><Check size={16} aria-hidden />{c.facts[2]}</li>
            </ul>
            <div className="lb-hero__actions">
              <a className="lb-btn lb-btn--primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                {c.ctaCall} <Arrow size={16} aria-hidden />
              </a>
              <a className="lb-btn lb-btn--ghost" href="#packages">{c.seePackages}</a>
            </div>
          </div>
        </section>

        <section className="lb-sec" id="packages" aria-labelledby="pk-packages">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="pk-packages">{c.pkTitle}</h2>
              <p className="lb-lead">{c.pkLead}</p>
            </div>
            <div className="pk-grid">
              {c.packages.map((p) => (
                <article key={p.name} className={p.featured ? 'pk-card pk-card--featured' : 'pk-card'}>
                  <h3 className="pk-card__name">{p.name}</h3>
                  <p className="pk-card__tag">{p.tagline}</p>
                  <div className="pk-card__price">
                    <span className="pk-card__amount" dir="ltr">{p.price}</span>
                    <span className="pk-card__time">{p.timeline}</span>
                  </div>
                  <dl>
                    <div><dt>{c.labels.includes}</dt><dd>{p.includes}</dd></div>
                    <div><dt>{c.labels.payment}</dt><dd>{p.payment}</dd></div>
                    <div><dt>{p.extra.label}</dt><dd>{p.extra.text}</dd></div>
                  </dl>
                  <a
                    className={p.featured ? 'lb-btn lb-btn--primary lb-btn--block' : 'lb-btn lb-btn--ghost lb-btn--block'}
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {c.ask(p.name)}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lb-sec lb-sec--tight" aria-labelledby="pk-care">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="pk-care">{c.careTitle}</h2>
              <p className="lb-lead">{c.careLead}</p>
            </div>
            <div className="pk-care">
              {c.care.map((p) => (
                <div key={p.name} className="pk-care__item">
                  <h3 className="pk-care__name">{p.name}</h3>
                  <p className="pk-care__price"><span dir="ltr">{p.price}</span><small>{c.perMonth}</small></p>
                  <p className="pk-care__desc">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lb-sec lb-sec--tight" aria-labelledby="pk-how">
          <div className="lb-wrap">
            <div className="lb-head">
              <h2 className="lb-h2" id="pk-how">{c.howTitle}</h2>
            </div>
            <ol className="lb-steps lb-steps--with">
              {c.steps.map((s) => (
                <li key={s.title}>
                  <span><strong>{s.title}:</strong> {s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lb-sec lb-sec--tight" aria-labelledby="pk-faq">
          <div className="lb-wrap lb-faq">
            <h2 className="lb-h2" id="pk-faq">{c.faqTitle}</h2>
            <div className="lb-faq__list">
              {c.faq.map((f) => (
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
              <h2 className="lb-h2" id="pk-cta">{c.readyTitle}</h2>
              <p>{c.readyText}</p>
              <div className="pk-cta__actions">
                <a className="lb-btn lb-btn--primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  {c.ctaCall} <Arrow size={16} aria-hidden />
                </a>
                <Link className="lb-btn lb-btn--ghost" href={`/${loc}/contact/`}>{c.otherWays}</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
