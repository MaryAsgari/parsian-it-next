import { ct } from '@/lib/content-i18n/server';
import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { type Locale, localeConfig } from '@/lib/i18n';
import { PORTFOLIO } from '@/config/site';
import { SERVICE_ICON_BY_KEY, SERVICE_ICON_COMPONENTS } from '@/lib/it-icons';
import { localizeDigits } from '@/lib/numerals';
import WidgetsSection from '@/components/sections/home/WidgetsSection';
import { getService, serviceSlugByLegacyIndex } from '@/content/services';
import { PAGE_UI } from '@/lib/seo-pages';

export interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
  stack: string;
}
interface Step {
  num: string;
  title: string;
  desc: string;
}
type Project = (typeof PORTFOLIO)[number];

/** Services-page process: how a project is run, based on the delivery model (stage-by-stage scope, agile, approved UI as acceptance). */
export const SVC_PROCESS: Record<Locale, { num: string; title: string; desc: string }[]> = {
  fa: [
    { num: '۰۱', title: 'تعریف محدوده به تفکیک مرحله', desc: 'هدف، کاربران و خروجی هر مرحله را می‌نویسیم و چیزی که در آن مرحله نیست را هم صریح ثبت می‌کنیم.' },
    { num: '۰۲', title: 'طراحی و تأیید رابط', desc: 'قبل از کدنویسی، طرح رابط کاربری را آماده و تأیید می‌کنیم. فایل تأییدشده معیار پذیرش همان مرحله است.' },
    { num: '۰۳', title: 'ساخت در چرخه‌های کوتاه', desc: 'کار را در بازه‌های کوتاه پیش می‌بریم و در پایان هر بازه، نسخه‌ی قابل‌دیدن را برای بازبینی شما می‌فرستیم.' },
    { num: '۰۴', title: 'آزمون و تحویل', desc: 'پیش از تحویل، مسیرهای اصلی را آزمایش می‌کنیم و بدون تأیید شما چیزی را منتشر نمی‌کنیم.' },
    { num: '۰۵', title: 'راه‌اندازی و پشتیبانی', desc: 'بعد از راه‌اندازی، مستندات لازم را تحویل می‌دهیم و پشتیبانی و نگهداری را طبق توافق ادامه می‌دهیم.' },
  ],
  en: [
    { num: '01', title: 'Scope stage by stage', desc: 'We write the goal, the users and the output of each stage, and state clearly what is not part of that stage.' },
    { num: '02', title: 'Design and approve the interface', desc: 'Before coding, we prepare the interface design and get it approved. The approved file is the acceptance criterion for that stage.' },
    { num: '03', title: 'Build in short cycles', desc: 'We work in short cycles and send a reviewable version to you at the end of each one.' },
    { num: '04', title: 'Test and hand over', desc: 'Before handover we test the main flows, and nothing is published without your approval.' },
    { num: '05', title: 'Launch and support', desc: 'After launch we hand over the documentation and continue support and maintenance as agreed.' },
  ],
  ar: [
    { num: '٠١', title: 'تحديد النطاق مرحلة بمرحلة', desc: 'نكتب الهدف والمستخدمين ومخرجات كل مرحلة، ونوضح ما ليس ضمن هذه المرحلة.' },
    { num: '٠٢', title: 'تصميم الواجهة والموافقة عليها', desc: 'قبل البرمجة نجهّز تصميم الواجهة ونحصل على موافقتك. الملف المعتمد هو معيار القبول لتلك المرحلة.' },
    { num: '٠٣', title: 'التطوير في دورات قصيرة', desc: 'نعمل في دورات قصيرة ونرسل نسخة قابلة للمراجعة في نهاية كل دورة.' },
    { num: '٠٤', title: 'الاختبار والتسليم', desc: 'قبل التسليم نختبر المسارات الرئيسية، ولا ننشر شيئًا دون موافقتك.' },
    { num: '٠٥', title: 'الإطلاق والدعم', desc: 'بعد الإطلاق نسلّم الوثائق ونواصل الدعم والصيانة حسب الاتفاق.' },
  ],
};

const UI: Record<Locale, { eyebrow: string; related: string; stack: string; visit: string; sample: string; jump: string; ctaTitle: string; ctaSub: string; portfolio: string }> = {
  fa: {
    eyebrow: 'خدمات پارسیان آی‌تی',
    related: 'پروژه‌های مرتبط',
    stack: 'فناوری‌ها',
    visit: 'مشاهدهٔ سایت',
    sample: 'نمونهٔ داخلی',
    jump: 'رفتن به',
    ctaTitle: 'پروژه‌ات را از کجا شروع کنیم؟',
    ctaSub: 'نیازت را بگو؛ در جلسهٔ اول مسیر، زمان‌بندی و هزینهٔ تقریبی را روشن می‌کنیم.',
    portfolio: 'همهٔ نمونه‌کارها',
  },
  en: {
    eyebrow: 'Parsian IT services',
    related: 'Related projects',
    stack: 'Stack',
    visit: 'Visit site',
    sample: 'Internal sample',
    jump: 'Jump to',
    ctaTitle: 'Where should your project start?',
    ctaSub: 'Tell us what you need; in the first call we map the path, timeline and a rough budget.',
    portfolio: 'All work',
  },
  ar: {
    eyebrow: 'خدمات بارسيان IT',
    related: 'مشاريع ذات صلة',
    stack: 'التقنيات',
    visit: 'زيارة الموقع',
    sample: 'عينة داخلية',
    jump: 'انتقل إلى',
    ctaTitle: 'من أين نبدأ مشروعك؟',
    ctaSub: 'أخبرنا بما تحتاج؛ في الجلسة الأولى نحدد المسار والجدول الزمني والتكلفة التقريبية.',
    portfolio: 'كل الأعمال',
  },
};

/** Projects from the real portfolio that show each service (by index of services.items). */
const MATCH: ((p: Project) => boolean)[] = [
  (p) => p.tags.some((t) => /next\.js|react\.js|^react$|wordpress|woocommerce|web app/i.test(t)),
  (p) => p.hasApp || p.tags.some((t) => /react native|kotlin|flutter|swift/i.test(t)),
  (p) => /ai/i.test(p.cat) || p.tags.some((t) => /vertex|ai\b|llm|nlp/i.test(t)),
  (p) => p.hasCRM || p.tags.some((t) => /crm/i.test(t)),
  () => false,
  (p) => /signage/i.test(p.cat) || p.tags.some((t) => /signage|mqtt/i.test(t)),
];

/** Prefer the lighter .webp next to a .png/.jpg when it exists in public/. */
function lighter(src: string) {
  const webp = src.replace(/\.(png|jpe?g)$/i, '.webp');
  if (webp === src) return src;
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', webp)) ? webp : src;
  } catch {
    return src;
  }
}

export default function ServicesPageView({
  locale,
  messages,
  items,
  steps,
}: {
  locale: Locale;
  messages: Record<string, string>;
  items: ServiceItem[];
  steps: Step[];
}) {
  const ui = ct.l(UI)[locale];
  const dir = localeConfig[locale].dir;
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const Go = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;
  const [lead, accent] = (messages['services.title'] ?? '').split('|');
  const num = (i: number) => localizeDigits(String(i + 1).padStart(2, '0'), locale);
  const used = new Set<string>();
  const pm = getService('product-management-consulting');
  const more = PAGE_UI[locale].learnMore;

  return (
    <div className="svc-page" dir={dir}>
      {/* hero */}
      <section className="svc-hero" aria-labelledby="svc-title">
        <div className="container-proto">
          <span className="sec-eyebrow-proto">{ui.eyebrow}</span>
          <h1 id="svc-title" className="svc-hero__title">
            <span>{lead}</span> <span className="svc-hero__accent">{accent}</span>
          </h1>
          <p className="svc-hero__sub">{messages['services.sub']}</p>
          <nav className="svc-hero__index" aria-label={ui.jump}>
            {items.map((s, i) => (
              <a key={i} href={`#svc-${i + 1}`} className="svc-chip">
                {s.title}
              </a>
            ))}
            {pm && (
              <Link href={`/${locale}/services/${pm.slug}/`} className="svc-chip">
                {pm.copy[locale].name}
              </Link>
            )}
          </nav>
        </div>
      </section>

      {/* one chapter per service */}
      {items.map((s, i) => {
        const Icon = SERVICE_ICON_BY_KEY[s.icon] ?? SERVICE_ICON_COMPONENTS[i] ?? SERVICE_ICON_COMPONENTS[0];
        const slug = serviceSlugByLegacyIndex(i);
        const projects = ct.l(PORTFOLIO).filter((p) => MATCH[i]?.(p))
          .sort((a, b) => Number(used.has(a.id)) - Number(used.has(b.id)))
          .slice(0, 3);
        projects.forEach((p) => used.add(p.id));
        return (
          <section key={i} id={`svc-${i + 1}`} className="svc-chapter" data-i={i} aria-labelledby={`svc-${i + 1}-title`}>
            <div className="container-proto svc-chapter__grid">
              <div className="svc-chapter__aside">
                <div className="svc-chapter__sticky">
                  <span className="svc-chapter__num font-en" aria-hidden="true">{num(i)}</span>
                  <span className="svc-chapter__icon" aria-hidden="true"><Icon size={26} strokeWidth={1.6} /></span>
                  <h2 id={`svc-${i + 1}-title`} className="svc-chapter__title">
                    {slug ? <Link href={`/${locale}/services/${slug}/`}>{s.title}</Link> : s.title}
                  </h2>
                  <p className="svc-chapter__desc">{s.desc}</p>
                  {slug && (
                    <Link href={`/${locale}/services/${slug}/`} className="svc-home-more">
                      {more}: {s.title}
                    </Link>
                  )}
                  <p className="svc-chapter__label">{ui.stack}</p>
                  <ul className="svc-chapter__stack">
                    {s.stack.split('·').map((t) => (
                      <li key={t} className="font-en" dir="ltr">{t.trim()}</li>
                    ))}
                  </ul>
                  <Link href={`/${locale}/#contact`} className="pill-btn pill-btn--solid svc-chapter__cta">
                    <span className="pill-btn__icon" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
                    <span>{messages['hero.ctaPrimary']}</span>
                  </Link>
                </div>
              </div>

              <div className="svc-chapter__body">
                {projects.length ? (
                  <>
                    <p className="svc-chapter__label">{ui.related}</p>
                    <ul className="svc-projects">
                      {projects.map((p) => {
                        const desc = locale === 'fa' ? p.desc_fa : p.desc_en;
                        const inner = (
                          <>
                            <span className="svc-project__media">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={lighter(p.img)} alt="" loading="lazy" decoding="async" width={1200} height={750} />
                            </span>
                            <span className="svc-project__meta">
                              <span className="svc-project__cat font-en" dir="ltr">{p.cat}</span>
                              <span className="svc-project__name font-en" dir="ltr">{p.title}</span>
                              <span className="svc-project__desc">{desc}</span>
                            </span>
                            {p.url ? (
                              <span className="svc-project__go" aria-hidden="true"><Go size={16} /></span>
                            ) : (
                              <span className="svc-project__go svc-project__go--sample">{ui.sample}</span>
                            )}
                          </>
                        );
                        return (
                          <li key={p.id}>
                            {p.url ? (
                              <a className="svc-project glass" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} — ${ui.visit}`}>
                                {inner}
                              </a>
                            ) : (
                              <div className="svc-project glass">{inner}</div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : (
                  <ol className="svc-mini-steps">
                    {steps.slice(0, 4).map((st) => (
                      <li key={st.num}>
                        <span className="font-en">{st.num}</span>
                        <div>
                          <strong>{st.title}</strong>
                          <p>{st.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* process */}
      <section className="svc-process" aria-labelledby="svc-process-title">
        <div className="container-proto">
          <div className="section-head-proto">
            <div>
              <span className="sec-eyebrow-proto">{messages['process.label']}</span>
              <h2 id="svc-process-title" className="svc-section-title">{(messages['process.title'] ?? '').replace('|', ' ')}</h2>
            </div>
            <p className="section-desc-proto">{messages['process.sub']}</p>
          </div>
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

      <WidgetsSection locale={locale} limit={6} />

      {/* call to action */}
      <section className="svc-cta" aria-labelledby="svc-cta-title">
        <div className="container-proto">
          <div className="svc-cta__card">
            <h2 id="svc-cta-title">{ui.ctaTitle}</h2>
            <p>{ui.ctaSub}</p>
            <div className="svc-cta__actions">
              <Link href={`/${locale}/#contact`} className="pill-btn pill-btn--solid">
                <span className="pill-btn__icon" aria-hidden="true"><Arrow size={16} strokeWidth={2.2} /></span>
                <span>{messages['hero.ctaPrimary']}</span>
              </Link>
              <Link href={`/${locale}/portfolio/`} className="pill-btn pill-btn--ghost">{ui.portfolio}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
