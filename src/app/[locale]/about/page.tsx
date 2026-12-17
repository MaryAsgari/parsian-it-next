import { defaultShareImage } from '@/lib/seo/og';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import type { Metadata } from 'next';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { getMessages } from '@/lib/messages';
import { SERVICES } from '@/content/services';
import { CASE_STUDIES } from '@/content/case-studies';
import { TEAM } from '@/config/site';
import { ORG_ID, SITE, ldJson, pageBreadcrumbLd } from '@/lib/seo-pages';

/** Long-form About copy: who we are, how we work, who leads, where we work. Drafts for review. */
const ABOUT: Record<Locale, {
  intro: string; whatTitle: string; howTitle: string; how: string[]; leadTitle: string; lead: string[];
  whereTitle: string; where: string; factsTitle: string; facts: (n: { team: number; cases: number }) => { v: string; l: string }[];
  casesLink: string; contactLine: string;
}> = {
  en: {
    intro: 'Parsian IT is a product-led software company founded in 2018. We design and build custom CRMs, AI sales agents, websites and mobile apps for companies in the United States, Europe and the Gulf. Product management and engineering sit in one team, so every build starts with a clear problem and ends with something people use.',
    whatTitle: 'What we build',
    howTitle: 'How we work',
    how: [
      'Discovery first: we agree on the problem, the users and one measure of success before any code.',
      'One complete flow early: a working version real users can try, then we grow it from their feedback.',
      'Clear specs with goals, non-goals and acceptance criteria, so the team builds without guessing.',
      'Weekly demos and a shared roadmap, so you always see what is done and what is next.',
    ],
    leadTitle: 'Who leads the work',
    lead: [
      'Parsian IT is led by its founder and CEO, Maryam Askari, a product manager and software developer. She has taught Android development, written and translated books on artificial intelligence, and is the author of the book "The Woman Manager" (Zan-e Modir).',
      'She leads product on our larger projects, including the redesign of the UsedConex CRM, and her focus is simple: find the real problem, then find the way to build the product.',
    ],
    whereTitle: 'Where we work',
    where: 'We work remotely with clients in the United States, Europe and the Gulf (UAE, Oman and Qatar), in English, Arabic and Persian. Arabic and Persian interfaces are built right-to-left from the start, not translated at the end.',
    factsTitle: 'At a glance',
    facts: ({ team, cases }) => [
      { v: '2018', l: 'founded' }, { v: String(team), l: 'people on the team' }, { v: '3', l: 'languages: English, Arabic, Persian' }, { v: String(cases), l: 'published case studies' },
    ],
    casesLink: 'See our case studies',
    contactLine: 'Have a product to build or fix? The first consultation is free.',
  },
  ar: {
    intro: 'بارسيان آي تي شركة برمجيات تقودها إدارة المنتجات، تأسست عام 2018. نصمم ونبني أنظمة CRM مخصصة ووكلاء مبيعات بالذكاء الاصطناعي ومواقع وتطبيقات جوال لشركات في الخليج وأوروبا والولايات المتحدة. إدارة المنتج والهندسة في فريق واحد، فيبدأ كل مشروع بمشكلة واضحة وينتهي بمنتج يستخدمه الناس.',
    whatTitle: 'ماذا نبني',
    howTitle: 'كيف نعمل',
    how: [
      'الاكتشاف أولًا: نتفق على المشكلة والمستخدمين ومقياس واحد للنجاح قبل أي كود.',
      'مسار كامل واحد مبكرًا: نسخة عاملة يجربها مستخدمون حقيقيون، ثم نطورها من ملاحظاتهم.',
      'وثائق واضحة بالأهداف وغير الأهداف ومعايير القبول، فيبني الفريق دون تخمين.',
      'عروض أسبوعية وخارطة طريق مشتركة، فترى دائمًا ما أُنجز وما التالي.',
    ],
    leadTitle: 'من يقود العمل',
    lead: [
      'تقود بارسيان آي تي مؤسستها ورئيستها التنفيذية مريم عسكري، مديرة منتجات ومطورة برمجيات. درّست تطوير تطبيقات أندرويد، وألّفت وترجمت كتبًا في الذكاء الاصطناعي، وهي مؤلفة كتاب «المرأة المديرة» (زن مدیر).',
      'تقود إدارة المنتج في مشاريعنا الكبرى، ومنها إعادة تصميم نظام CRM لمنصة UsedConex، وتركيزها بسيط: إيجاد المشكلة الحقيقية ثم إيجاد طريقة بناء المنتج.',
    ],
    whereTitle: 'أين نعمل',
    where: 'نعمل عن بُعد مع عملاء في الإمارات وعُمان وقطر وأوروبا والولايات المتحدة، بالعربية والإنجليزية والفارسية. نبني الواجهات العربية والفارسية من اليمين إلى اليسار منذ البداية، لا بترجمة في النهاية.',
    factsTitle: 'لمحة سريعة',
    facts: ({ team, cases }) => [
      { v: '2018', l: 'سنة التأسيس' }, { v: String(team), l: 'عضوًا في الفريق' }, { v: '3', l: 'لغات: العربية والإنجليزية والفارسية' }, { v: String(cases), l: 'دراسات حالة منشورة' },
    ],
    casesLink: 'شاهد دراسات الحالة',
    contactLine: 'لديك منتج تريد بناءه أو إصلاحه؟ الاستشارة الأولى مجانية.',
  },
  fa: {
    intro: 'پارسیان آی‌تی یک شرکت نرم‌افزاری محصول‌محور است که از سال ۱۳۹۷ (۲۰۱۹) فعالیت می‌کند. CRM اختصاصی، عامل فروش هوش مصنوعی، وب‌سایت و اپلیکیشن موبایل طراحی و پیاده‌سازی می‌کنیم، برای شرکت‌هایی در ایران، آمریکا، اروپا و حوزه خلیج فارس. مدیریت محصول و مهندسی در یک تیم هستند؛ پس هر پروژه با یک مسئله روشن شروع می‌شود و با محصولی که واقعاً استفاده می‌شود تمام می‌شود.',
    whatTitle: 'چه می‌سازیم',
    howTitle: 'چطور کار می‌کنیم',
    how: [
      'اول شناخت: پیش از هر خط کد، روی مسئله، کاربران و یک معیار موفقیت توافق می‌کنیم.',
      'یک مسیر کامل از همان اول: نسخه‌ای کارا که کاربر واقعی امتحانش کند و بعد با بازخوردش رشد کند.',
      'سند محصول روشن با هدف، غیرهدف و معیار پذیرش، تا تیم بدون حدس زدن بسازد.',
      'دموی هفتگی و نقشه راه مشترک، تا همیشه ببینید چه تمام شده و قدم بعدی چیست.',
    ],
    leadTitle: 'چه کسی کار را هدایت می‌کند',
    lead: [
      'پارسیان آی‌تی را بنیان‌گذار و مدیرعاملش، مریم عسکری، هدایت می‌کند؛ مدیر محصول و توسعه‌دهنده نرم‌افزار. او توسعه اندروید تدریس کرده، کتاب‌هایی در حوزه هوش مصنوعی تألیف و ترجمه کرده و نویسنده کتاب «زن مدیر» است.',
      'او مدیریت محصول پروژه‌های بزرگ ما را بر عهده دارد، از جمله بازطراحی CRM شرکت UsedConex، و تمرکزش ساده است: پیدا کردن مسئله واقعی و بعد پیدا کردن راه ساخت محصول.',
    ],
    whereTitle: 'کجا کار می‌کنیم',
    where: 'با مشتریانی در ایران، آمریکا، اروپا و کشورهای خلیج فارس (امارات، عمان و قطر) به فارسی، انگلیسی و عربی کار می‌کنیم. رابط‌های فارسی و عربی را از اول راست‌به‌چپ می‌سازیم، نه با ترجمه در پایان کار.',
    factsTitle: 'در یک نگاه',
    facts: ({ team, cases }) => [
      { v: '۱۳۹۷', l: 'سال شروع' }, { v: String(team).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]), l: 'نفر در تیم' }, { v: '۳', l: 'زبان: فارسی، انگلیسی، عربی' }, { v: String(cases).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]), l: 'نمونه‌کار منتشرشده' },
    ],
    casesLink: 'نمونه‌کارها را ببینید',
    contactLine: 'محصولی برای ساختن یا درست کردن دارید؟ مشاوره اول رایگان است.',
  },
};

const TITLES: Record<string, string> = {
  fa: 'درباره پارسیان آی‌تی | شرکت توسعه نرم‌افزار و محصول',
  en: 'About Parsian IT | Software & Product Development Company',
  ar: 'عن بارسيان آي تي | شركة تطوير برمجيات ومنتجات رقمية',
};
const DESCRIPTIONS: Record<string, string> = {
  fa: 'پارسیان آی‌تی از سال ۱۳۹۷ ایده‌های محصول را به وب‌سایت، اپلیکیشن موبایل، راهکار هوش مصنوعی و CRM مقیاس‌پذیر تبدیل می‌کند.',
  en: 'Parsian IT is a software and product development company, founded in 2018. We turn product ideas into scalable websites, mobile apps, AI solutions and CRMs.',
  ar: 'بارسيان آي تي شركة لتطوير البرمجيات والمنتجات الرقمية منذ 2018. نحوّل أفكار المنتجات إلى مواقع وتطبيقات جوال وحلول ذكاء اصطناعي وأنظمة CRM قابلة للتوسع.',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = TITLES[locale] ?? TITLES.fa;
  const description = DESCRIPTIONS[locale] ?? DESCRIPTIONS.fa;
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(locale, 'about/'),
    openGraph: { type: 'website', url: pageAlternates(locale, 'about/').canonical, siteName: 'Parsian IT', title, description, images: [defaultShareImage(locale)] },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const raw = (await getMessages(locale)) as Record<string, unknown>;
  const messages: Record<string, string> = {};
  const flatten = (o: Record<string, unknown>, p = '') => {
    for (const [k, v] of Object.entries(o)) {
      const key = p ? p + '.' + k : k;
      if (typeof v === 'string') messages[key] = v;
      else if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v as Record<string, unknown>, key);
    }
  };
  flatten(raw);
  const points = ((raw.about as { points?: string[] } | undefined)?.points ?? []) as string[];

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="about-page container-proto">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageBreadcrumbLd(locale, 'about')) }} />
        <header className="about-page__head">
          <span className="sec-eyebrow-proto">{messages['about.label']}</span>
          <h1 className="about-page__title">{messages['about.title']}</h1>
        </header>

        <div className="about-grid">
          <div className="about-statement">
            <SectionTitle
              title={`${messages['about.statement'] ?? ''}|${messages['about.statementHighlight'] ?? ''}`}
              className="about-statement__title"
            />
            <p className="about-statement__desc">{messages['about.desc']}</p>
          </div>

          <ul className="about-points">
            {points.map((point, i) => (
              <li key={i} className="about-point">
                <span className="about-point__num" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p>{point}</p>
              </li>
            ))}
          </ul>
        </div>

        {(() => {
          const a = ABOUT[locale] ?? ABOUT.fa;
          const facts = a.facts({ team: TEAM.length, cases: CASE_STUDIES.length });
          const person = {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            url: `${SITE}/${locale}/about/`,
            inLanguage: locale,
            about: { '@id': ORG_ID },
            mainEntity: {
              '@type': 'Person',
              '@id': `${SITE}/#founder`,
              name: 'Maryam Askari',
              url: `${SITE}/${locale}/about/maryam-askari/`,
              jobTitle: 'CEO & Founder',
              worksFor: { '@id': ORG_ID },
              knowsAbout: ['Product management', 'Software development', 'CRM', 'AI agents', 'Android development'],
            },
          };
          return (
            <div className="about-more">
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(person) }} />
              <p className="about-more__intro">{a.intro}</p>

              <ul className="about-facts">
                {facts.map((f) => (
                  <li key={f.l}><strong>{f.v}</strong><span>{f.l}</span></li>
                ))}
              </ul>

              <section className="about-more__sec">
                <h2>{a.whatTitle}</h2>
                <ul className="about-more__links">
                  {SERVICES.map((svc) => (
                    <li key={svc.slug}><a href={`/${locale}/services/${svc.slug}/`}>{svc.copy[locale].name}</a></li>
                  ))}
                </ul>
              </section>

              <section className="about-more__sec">
                <h2>{a.howTitle}</h2>
                <ol className="about-more__list">{a.how.map((h) => <li key={h}>{h}</li>)}</ol>
              </section>

              <section className="about-more__sec">
                <h2>{a.leadTitle}</h2>
                {a.lead.map((p) => <p key={p}>{p}</p>)}
                <p><a href={`/${locale}/about/maryam-askari/`}>{locale === 'fa' ? 'دربارهٔ مریم عسکری' : locale === 'ar' ? 'عن مريم عسكري' : 'About Maryam Askari'}</a></p>
              </section>

              <section className="about-more__sec">
                <h2>{a.whereTitle}</h2>
                <p>{a.where}</p>
                <p><a href={`/${locale}/case-studies/`}>{a.casesLink}</a></p>
                <p>{a.contactLine}</p>
              </section>
            </div>
          );
        })()}

        <a href={`/${locale}/#contact`} className="btn-primary about-page__cta">
          {messages['nav.contact'] ?? 'Contact'}
        </a>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
