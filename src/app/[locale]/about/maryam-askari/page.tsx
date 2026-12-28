import type { Metadata } from 'next';
import Image from 'next/image';
import { defaultShareImage } from '@/lib/seo/og';
import { pageAlternates, setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getMessages } from '@/lib/messages';
import { BOOKS } from '@/config/books';
import { SITE as SITE_CONFIG } from '@/config/site';
import { ORG_ID, PAGE_UI, SITE, breadcrumbLd, ldJson } from '@/lib/seo-pages';

/**
 * CEO profile (Maryam Askari): entity page for the founder, with ProfilePage + Person schema.
 * Only facts already published on the site are used (About page, books, YouTube channel). Drafts for review.
 */
const PATH = 'about/maryam-askari/';

const COPY: Record<Locale, {
  title: string; desc: string; crumb: string; name: string; role: string; intro: string[];
  workTitle: string; work: string[]; booksTitle: string; channelTitle: string; channel: string; channelCta: string;
  videosLink: string; aboutLink: string; contactLine: string; contactCta: string;
}> = {
  fa: {
    title: 'مریم عسکری؛ بنیان‌گذار و مدیرعامل پارسیان آی‌تی',
    desc: 'مریم عسکری، بنیان‌گذار و مدیرعامل پارسیان آی‌تی از ۱۳۹۷؛ مدیر محصول و توسعه‌دهندهٔ نرم‌افزار، مدرس توسعهٔ اندروید و نویسندهٔ کتاب «زن مدیر».',
    crumb: 'مریم عسکری',
    name: 'مریم عسکری',
    role: 'بنیان‌گذار و مدیرعامل پارسیان آی‌تی',
    intro: [
      'مریم عسکری بنیان‌گذار و مدیرعامل پارسیان آی‌تی است، شرکت نرم‌افزاری محصول‌محوری که از سال ۱۳۹۷ فعالیت می‌کند. او مدیر محصول و توسعه‌دهندهٔ نرم‌افزار است و تیم ۲۱ نفرهٔ پارسیان را در طراحی سایت، اپلیکیشن موبایل، CRM اختصاصی و راهکارهای هوش مصنوعی هدایت می‌کند.',
      'تمرکز او ساده است: اول مسئلهٔ واقعی کسب‌وکار را پیدا کند، بعد راه درست ساخت محصول را.',
    ],
    workTitle: 'کار و تجربه',
    work: [
      'مدیریت محصول پروژه‌های بزرگ پارسیان آی‌تی، از جمله بازطراحی CRM شرکت UsedConex در آمریکا.',
      'تدریس توسعهٔ اپلیکیشن اندروید.',
      'تألیف و ترجمهٔ کتاب در حوزهٔ هوش مصنوعی و مدیریت پروژه.',
      'نویسندهٔ کتاب «زن مدیر» دربارهٔ مدیریت، تصمیم‌گیری و رشد حرفه‌ای زنان.',
    ],
    booksTitle: 'کتاب‌ها',
    channelTitle: 'کانال یوتیوب',
    channel: 'مریم عسکری در کانال یوتیوب خود دربارهٔ ساخت محصول، مدیریت پروژه و فناوری صحبت می‌کند.',
    channelCta: 'دیدن کانال یوتیوب',
    videosLink: 'تماشای ویدیوهای کوتاه در همین سایت',
    aboutLink: 'دربارهٔ پارسیان آی‌تی',
    contactLine: 'برای مشاوره دربارهٔ پروژهٔ نرم‌افزاری یا سایت، با تیم پارسیان در تماس باشید.',
    contactCta: 'تماس با ما',
  },
  en: {
    title: 'Maryam Askari, Founder and CEO of Parsian IT',
    desc: 'Maryam Askari is the founder and CEO of Parsian IT (since 2018): product manager and software developer, Android development teacher and author of "The Woman Manager".',
    crumb: 'Maryam Askari',
    name: 'Maryam Askari',
    role: 'Founder and CEO, Parsian IT',
    intro: [
      'Maryam Askari is the founder and CEO of Parsian IT, a product-led software company founded in 2018. She is a product manager and software developer, and leads the 21-person team that builds websites, mobile apps, custom CRMs and AI solutions.',
      'Her focus is simple: find the real business problem first, then find the right way to build the product.',
    ],
    workTitle: 'Work and experience',
    work: [
      'Leads product on Parsian IT\'s larger projects, including the redesign of the UsedConex CRM in the United States.',
      'Has taught Android app development.',
      'Has written and translated books on artificial intelligence and project management.',
      'Author of the book "The Woman Manager" (Zan-e Modir), on management, decision-making and professional growth.',
    ],
    booksTitle: 'Books',
    channelTitle: 'YouTube channel',
    channel: 'On her YouTube channel, Maryam Askari talks about building products, project management and technology.',
    channelCta: 'Visit the YouTube channel',
    videosLink: 'Watch the short videos on this site',
    aboutLink: 'About Parsian IT',
    contactLine: 'Have a product or website to build? The first consultation is free.',
    contactCta: 'Contact us',
  },
  ar: {
    title: 'مريم عسكري، مؤسسة بارسيان آي تي ورئيستها التنفيذية',
    desc: 'مريم عسكري مؤسسة بارسيان آي تي ورئيستها التنفيذية منذ 2018: مديرة منتجات ومطورة برمجيات، درّست تطوير أندرويد، ومؤلفة كتاب «المرأة المديرة».',
    crumb: 'مريم عسكري',
    name: 'مريم عسكري',
    role: 'المؤسسة والرئيسة التنفيذية، بارسيان آي تي',
    intro: [
      'مريم عسكري هي مؤسسة بارسيان آي تي ورئيستها التنفيذية، وهي شركة برمجيات تقودها إدارة المنتجات تأسست عام 2018. هي مديرة منتجات ومطورة برمجيات، وتقود فريقاً من 21 شخصاً يبني المواقع وتطبيقات الجوال وأنظمة CRM المخصصة وحلول الذكاء الاصطناعي.',
      'تركيزها بسيط: إيجاد المشكلة الحقيقية أولاً، ثم إيجاد الطريقة الصحيحة لبناء المنتج.',
    ],
    workTitle: 'العمل والخبرة',
    work: [
      'تقود إدارة المنتج في المشاريع الكبرى لبارسيان آي تي، ومنها إعادة تصميم نظام CRM لمنصة UsedConex في الولايات المتحدة.',
      'درّست تطوير تطبيقات أندرويد.',
      'ألّفت وترجمت كتباً في الذكاء الاصطناعي وإدارة المشاريع.',
      'مؤلفة كتاب «المرأة المديرة» (زن مدیر) عن الإدارة واتخاذ القرار والنمو المهني.',
    ],
    booksTitle: 'الكتب',
    channelTitle: 'قناة يوتيوب',
    channel: 'تتحدث مريم عسكري في قناتها على يوتيوب عن بناء المنتجات وإدارة المشاريع والتقنية.',
    channelCta: 'زيارة قناة يوتيوب',
    videosLink: 'شاهد الفيديوهات القصيرة على هذا الموقع',
    aboutLink: 'عن بارسيان آي تي',
    contactLine: 'لديك منتج أو موقع تريد بناءه؟ الاستشارة الأولى مجانية.',
    contactCta: 'تواصل معنا',
  },
};

/** From the CV the owner shared on 2026-12-17 (professional items only; personal contacts, grades and sports certificates left out). */
const CV: Record<Locale, {
  rolesTitle: string; roles: string[]; eduTitle: string; edu: string[];
  researchTitle: string; research: string[]; projectsTitle: string; projects: string[];
}> = {
  fa: {
    rolesTitle: 'سوابق شغلی',
    roles: [
      'مدیرعامل و مدیر پروژهٔ پارسیان آی‌تی، قم، از ۱۳۹۷',
      'مدیر فنی شرکت بشارت مهر (تاکسی‌بورد)، تهران، از ۱۳۹۷',
      'مدیر بخش فنی استارتاپ جیب‌جیب، از ۱۳۹۹',
      'رئیس هیئت‌مدیرهٔ شرکت مشاوران شبکه‌های کامپیوتری مشک، تهران، از ۱۳۹۳',
      'مدرس دوره در مجتمع فنی تهران (شعبهٔ قم)، ۱۳۹۰ تا ۱۳۹۷',
    ],
    eduTitle: 'تحصیلات',
    edu: [
      'کارشناسی ارشد مهندسی فناوری اطلاعات، گرایش تجارت الکترونیک، دانشگاه قم (۱۳۹۱ تا ۱۳۹۳)',
      'کارشناسی مهندسی کامپیوتر، گرایش نرم‌افزار، مؤسسهٔ آموزش عالی شهاب دانش قم (۱۳۸۵ تا ۱۳۸۹)',
    ],
    researchTitle: 'پژوهش',
    research: [
      'تاکسی‌نت: رزرو تاکسی بی‌سیم تحت وب با استفاده از سیستم موقعیت‌یاب جهانی (با فاطمه بورونی و دکتر فرانک فتوحی، ۱۳۹۳)',
      'Mining Spatial Data for Extracting Positive and Negative Association Rules: A Case Study on Spatial Data of Qom Municipal (۱۳۹۳)',
      'A Tree-Network Model for Finding Seed Users of Short Message Service and Its Empirical Analysis',
      'مقالهٔ برتر کنفرانس پژوهش‌های IT دانشگاه شهید بهشتی',
    ],
    projectsTitle: 'چند پروژه',
    projects: [
      'تاکسی‌بورد برای شرکت بشارت مهر گستر: اپلیکیشن اندروید، دیجیتال ساینیج و Next.js',
      'وب‌سایت کاریابی مای‌جاب (myjob.ir) برای شرکت مهر سما، با Next.js',
      'وب‌سایت فلورا برای شرکت تولید پوشاک سانی، با Next.js',
      'اپلیکیشن فروش لوازم یدکی خودرو برای اسپی یدک',
      'اپلیکیشن رأی ملت و وب‌سایت معرفی آن',
    ],
  },
  en: {
    rolesTitle: 'Roles',
    roles: [
      'CEO and project manager, Parsian IT (Qom), since 2018',
      'Technical director, Besharat Mehr (TaxiBoard), Tehran, since 2018',
      'Head of engineering, JibJib startup, since 2020',
      'Chair of the board, Moshk Computer Network Consultants, Tehran, since 2014',
      'Course instructor, Tehran Technical Complex (Qom branch), 2011 to 2018',
    ],
    eduTitle: 'Education',
    edu: [
      'MSc in Information Technology Engineering (e-commerce), University of Qom, 2012 to 2014',
      'BSc in Computer Engineering (software), Shahab Danesh Institute of Higher Education, Qom, 2006 to 2010',
    ],
    researchTitle: 'Research',
    research: [
      'TaxiNet: web-based wireless taxi booking using GPS (with Fatemeh Borouni and Dr. Faranak Fotouhi, 2014, in Persian)',
      'Mining Spatial Data for Extracting Positive and Negative Association Rules: A Case Study on Spatial Data of Qom Municipal (2014)',
      'A Tree-Network Model for Finding Seed Users of Short Message Service and Its Empirical Analysis',
      'Best paper, IT research conference at Shahid Beheshti University',
    ],
    projectsTitle: 'Selected projects',
    projects: [
      'TaxiBoard for Besharat Mehr Gostar: Android app, digital signage and Next.js',
      'MyJob (myjob.ir) job-search website for Mehr Sama, built with Next.js',
      'Flora website for Sani clothing manufacturer, built with Next.js',
      'Car spare-parts shopping app for SPYadak',
      'Ray Mellat Android app and its website',
    ],
  },
  ar: {
    rolesTitle: 'المناصب',
    roles: [
      'الرئيسة التنفيذية ومديرة المشاريع، بارسيان آي تي (قم)، منذ 2018',
      'المديرة التقنية، شركة بشارت مهر (تاكسي بورد)، طهران، منذ 2018',
      'رئيسة القسم التقني، شركة جيب جيب الناشئة، منذ 2020',
      'رئيسة مجلس إدارة شركة مشك لاستشارات شبكات الحاسوب، طهران، منذ 2014',
      'مدرّسة دورات، مجمع طهران التقني (فرع قم)، من 2011 إلى 2018',
    ],
    eduTitle: 'التعليم',
    edu: [
      'ماجستير هندسة تقنية المعلومات (التجارة الإلكترونية)، جامعة قم، 2012 إلى 2014',
      'بكالوريوس هندسة الحاسوب (البرمجيات)، معهد شهاب دانش للتعليم العالي، قم، 2006 إلى 2010',
    ],
    researchTitle: 'الأبحاث',
    research: [
      'تاكسي نت: حجز سيارات الأجرة لاسلكياً عبر الويب باستخدام GPS (مع فاطمة بوروني والدكتورة فرانك فتوحي، 2014، بالفارسية)',
      'Mining Spatial Data for Extracting Positive and Negative Association Rules: A Case Study on Spatial Data of Qom Municipal (2014)',
      'A Tree-Network Model for Finding Seed Users of Short Message Service and Its Empirical Analysis',
      'أفضل ورقة بحثية في مؤتمر أبحاث تقنية المعلومات بجامعة الشهيد بهشتي',
    ],
    projectsTitle: 'مشاريع مختارة',
    projects: [
      'تاكسي بورد لشركة بشارت مهر گستر: تطبيق أندرويد ولافتات رقمية وNext.js',
      'موقع التوظيف MyJob (myjob.ir) لشركة مهر سما، بـ Next.js',
      'موقع فلورا لشركة ساني لصناعة الملابس، بـ Next.js',
      'تطبيق لبيع قطع غيار السيارات لـ SPYadak',
      'تطبيق راي ملت للأندرويد وموقعه التعريفي',
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale as Locale] ?? COPY.fa;
  const alt = pageAlternates(locale, PATH);
  return {
    title: { absolute: c.title },
    description: c.desc,
    alternates: alt,
    openGraph: { type: 'profile', url: alt.canonical, siteName: 'Parsian IT', title: c.title, description: c.desc, images: [defaultShareImage(locale)] },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const c = COPY[locale] ?? COPY.fa;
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

  const url = `${SITE}/${locale}/${PATH}`;
  const ui = PAGE_UI[locale] ?? PAGE_UI.fa;
  const crumbs = breadcrumbLd([
    { name: ui.home, url: `${SITE}/${locale}/` },
    { name: c.aboutLink, url: `${SITE}/${locale}/about/` },
    { name: c.crumb, url },
  ]);
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE}/#founder`,
      name: 'Maryam Askari',
      alternateName: 'مریم عسکری',
      jobTitle: 'CEO & Founder',
      image: `${SITE}/team/maryam.webp`,
      url,
      worksFor: { '@id': ORG_ID },
      sameAs: [SITE_CONFIG.youtube],
      knowsAbout: ['Product management', 'Software development', 'Project management', 'Artificial intelligence', 'Android development'],
      knowsLanguage: ['fa', 'en'],
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'University of Qom', alternateName: 'دانشگاه قم' },
        { '@type': 'CollegeOrUniversity', name: 'Shahab Danesh Institute of Higher Education', alternateName: 'مؤسسه آموزش عالی شهاب دانش' },
      ],
      hasCredential: [
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'MSc in Information Technology Engineering (e-commerce)' },
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'BSc in Computer Engineering (software)' },
      ],
    },
  };
  const books = BOOKS.map((b) => ({
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: b.title.fa,
    alternateName: b.title.en,
    inLanguage: 'fa',
    author: { '@id': `${SITE}/#founder` },
    url: `${SITE}/fa/shop/${b.id}/`,
  }));

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="about-page container-proto">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(profile) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(books) }} />
        <nav className="ceo-crumbs" aria-label="Breadcrumb">
          <a href={`/${locale}/`}>{ui.home}</a> / <a href={`/${locale}/about/`}>{c.aboutLink}</a> / <span>{c.crumb}</span>
        </nav>
        <header className="ceo-head">
          <Image src="/team/maryam.webp" alt={c.name} width={160} height={160} className="ceo-head__img" priority />
          <div>
            <h1 className="about-page__title">{c.name}</h1>
            <p className="ceo-head__role">{c.role}</p>
          </div>
        </header>

        <div className="about-more">
          {c.intro.map((p) => <p key={p} className="about-more__intro">{p}</p>)}

          <section className="about-more__sec">
            <h2>{c.workTitle}</h2>
            <ul className="about-more__list">{c.work.map((w) => <li key={w}>{w}</li>)}</ul>
          </section>

          {(() => {
            const cv = CV[locale] ?? CV.fa;
            return (
              <>
                <section className="about-more__sec">
                  <h2>{cv.rolesTitle}</h2>
                  <ul className="about-more__list">{cv.roles.map((r) => <li key={r}>{r}</li>)}</ul>
                </section>
                <section className="about-more__sec">
                  <h2>{cv.eduTitle}</h2>
                  <ul className="about-more__list">{cv.edu.map((r) => <li key={r}>{r}</li>)}</ul>
                </section>
                <section className="about-more__sec">
                  <h2>{cv.researchTitle}</h2>
                  <ul className="about-more__list">{cv.research.map((r) => <li key={r}>{r}</li>)}</ul>
                </section>
                <section className="about-more__sec">
                  <h2>{cv.projectsTitle}</h2>
                  <ul className="about-more__list">{cv.projects.map((r) => <li key={r}>{r}</li>)}</ul>
                </section>
              </>
            );
          })()}

          <section className="about-more__sec">
            <h2>{c.booksTitle}</h2>
            <ul className="about-more__links">
              {BOOKS.map((b) => (
                <li key={b.id}><a href={`/${locale}/shop/${b.id}/`}>{b.title[locale]}: {b.subtitle[locale]}</a></li>
              ))}
            </ul>
          </section>

          <section className="about-more__sec">
            <h2>{c.channelTitle}</h2>
            <p>{c.channel}</p>
            <p><a href={`/${locale}/videos/`}>{c.videosLink}</a></p>
            <p><a href={SITE_CONFIG.youtube} target="_blank" rel="noopener noreferrer me">{c.channelCta}</a></p>
          </section>

          <section className="about-more__sec">
            <p><a href={`/${locale}/about/`}>{c.aboutLink}</a></p>
            <p>{c.contactLine}</p>
          </section>
        </div>

        <a href={`/${locale}/contact/`} className="btn-primary about-page__cta">{c.contactCta}</a>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
