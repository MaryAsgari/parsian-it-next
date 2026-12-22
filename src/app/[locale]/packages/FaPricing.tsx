import Link from 'next/link';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';
import { ldJson, pageBreadcrumbLd } from '@/lib/seo-pages';

/**
 * /fa/packages/: Persian website-design price list (قیمت طراحی سایت).
 * Source: the owner's Persian pricing document (Azar 1405). All amounts are million Toman, times are working days.
 * The English and Arabic /packages/ pages sell different startup packages in USD, so this page has no hreflang pair.
 */

const WHATSAPP = 'https://wa.me/989122518754';

type Row = { type: string; ready: string; readyTime: string; custom: string; customTime: string };

export const WORDPRESS: Row[] = [
  { type: 'سایت شخصی و رزومه', ready: '۱۵', readyTime: '۷ تا ۱۰ روز', custom: '۳۵', customTime: '۲۰ تا ۳۰ روز' },
  { type: 'سایت شرکتی', ready: '۲۵', readyTime: '۱۰ تا ۱۵ روز', custom: '۵۵', customTime: '۳۰ تا ۴۰ روز' },
  { type: 'سایت فروشگاهی', ready: '۴۰', readyTime: '۱۵ تا ۲۵ روز', custom: '۶۵', customTime: '۴۰ تا ۶۰ روز' },
  { type: 'سایت پزشکی و کلینیک', ready: '۳۰', readyTime: '۱۲ تا ۲۰ روز', custom: '۶۵', customTime: '۳۰ تا ۴۵ روز' },
];

export const CUSTOM_CODE: Row[] = [
  { type: 'سایت شخصی و رزومه', ready: '۳۵', readyTime: '۱۵ تا ۲۰ روز', custom: '۶۰', customTime: '۲۵ تا ۳۵ روز' },
  { type: 'سایت شرکتی', ready: '۵۵', readyTime: '۲۰ تا ۳۰ روز', custom: '۹۰', customTime: '۳۵ تا ۵۰ روز' },
  { type: 'سایت فروشگاهی', ready: '۱۱۰', readyTime: '۴۰ تا ۶۰ روز', custom: '۱۷۰', customTime: '۶۰ تا ۸۰ روز' },
  { type: 'سایت پزشکی و کلینیک', ready: '۶۵', readyTime: '۲۵ تا ۳۵ روز', custom: '۱۰۵', customTime: '۴۰ تا ۵۵ روز' },
];

const BASE_SCOPE: { type: string; wordpress: string; custom: string }[] = [
  {
    type: 'سایت شخصی و رزومه',
    wordpress: 'حداکثر ۵ صفحه: معرفی، رزومه، نمونه‌کار و تماس، با ورود ۶ نمونه‌کار.',
    custom: 'حداکثر ۵ صفحه، پنل مدیریت محتوا و ورود ۶ نمونه‌کار.',
  },
  {
    type: 'سایت شرکتی',
    wordpress: 'حداکثر ۸ صفحه: معرفی شرکت، خدمات، تماس، فرم درخواست و مقالات، با ورود ۶ خدمت یا پروژه.',
    custom: 'حداکثر ۸ صفحه، فرم درخواست، مقالات، پنل مدیریت و ورود ۶ خدمت یا پروژه.',
  },
  {
    type: 'سایت فروشگاهی',
    wordpress: 'ووکامرس، صفحات استاندارد فروشگاه و حساب کاربری، یک درگاه پرداخت، روش‌های ارسال استاندارد و ورود ۲۰ محصول.',
    custom: 'مدیریت محصول، موجودی و سفارش، سبد خرید و خرید مهمان، یک درگاه، جست‌وجو و فیلتر، کد تخفیف و ورود ۲۰ محصول.',
  },
  {
    type: 'سایت پزشکی و کلینیک',
    wordpress: 'حداکثر ۸ صفحه، معرفی تا ۳ پزشک، مقالات و فرم درخواست نوبت.',
    custom: 'حداکثر ۸ صفحه، معرفی تا ۳ پزشک، مقالات، فرم درخواست نوبت و پنل مدیریت درخواست‌ها.',
  },
];

const ADDONS: { name: string; wordpress: string; custom: string }[] = [
  { name: 'صفحهٔ اضافه با چیدمان موجود و محتوای آماده', wordpress: 'هر صفحه ۱', custom: 'هر صفحه ۱٫۵' },
  { name: 'لندینگ مستقل تا ۷ بخش', wordpress: 'از ۵', custom: 'از ۸' },
  { name: 'لندینگ با طراحی اختصاصی تا ۷ بخش', wordpress: 'از ۱۰', custom: 'از ۱۵' },
  { name: 'زبان دوم، با ترجمهٔ آمادهٔ مشتری', wordpress: '۳۰٪ هزینهٔ طراحی و پیاده‌سازی', custom: 'از ۱۵' },
  { name: 'نگارش محتوای هر صفحه (تا ۸۰۰ کلمه)', wordpress: 'از ۱٫۵', custom: 'از ۱٫۵' },
  { name: 'اتصال فرم‌ها به CRM', wordpress: 'از ۴', custom: 'از ۸' },
];

export const SUPPORT: { name: string; wordpress: string; custom: string; desc: string }[] = [
  { name: 'پایه', wordpress: '۲', custom: '۴', desc: 'به‌روزرسانی، بررسی بکاپ و سلامت سایت؛ وردپرس تا ۲ ساعت و اختصاصی تا ۳ ساعت رسیدگی فنی در ماه.' },
  { name: 'استاندارد', wordpress: '۴', custom: '۸', desc: 'خدمات پایه به‌علاوهٔ اصلاحات جزئی و تغییر محتوا؛ وردپرس تا ۵ ساعت و اختصاصی تا ۷ ساعت در ماه.' },
  { name: 'توسعه', wordpress: '۷', custom: '۱۵', desc: 'نگهداری و توسعهٔ تغییرات توافق‌شده؛ وردپرس تا ۱۰ ساعت و اختصاصی تا ۱۵ ساعت در ماه.' },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: 'قیمت نهایی طراحی سایت چطور حساب می‌شود؟',
    a: 'قیمت نهایی برابر است با قیمت پایهٔ نوع سایت، به‌علاوهٔ امکانات اضافه، منهای امکاناتی که لازم ندارید. مثلاً سایت فروشگاهی وردپرسی با قالب آماده ۴۰ میلیون تومان است و اگر رگال مجازی لباس همراه آماده‌سازی تصاویر را اضافه کنید، ۶۰ میلیون تومان می‌شود. امکانات ضروری مثل سازگاری با موبایل، امنیت پایه و تست تحویل حذف نمی‌شوند.',
  },
  {
    q: 'چه هزینه‌هایی در این قیمت‌ها نیست؟',
    a: 'هاست یا سرور، دامنه، قالب و افزونهٔ پولی، لایسنس‌ها، پیامک، تصاویر، تولید محتوا، ترجمه و اشتراک سرویس‌های بیرونی جدا حساب می‌شوند. این تعرفه برای وب‌سایت است؛ پلتفرم، وب‌اپلیکیشن و سیستم چندپنلی جداگانه برآورد می‌شود.',
  },
  {
    q: 'فرق قالب آماده با طراحی اختصاصی چیست؟',
    a: 'در قالب آماده، یک قالب یا رابط کاربری موجود را برای برند شما تنظیم و شخصی‌سازی می‌کنیم. در طراحی اختصاصی، ظاهر سایت از ابتدا برای شما طراحی و پیاده‌سازی می‌شود. امکانات پایهٔ هر دو یکسان است و تفاوت اصلی در طراحی رابط کاربری است.',
  },
  {
    q: 'وردپرس بگیرم یا سایت اختصاصی با React و Node.js؟',
    a: 'وردپرس برای سایت‌های محتوایی و فروشگاه‌های استاندارد سریع‌تر و ارزان‌تر است. سایت اختصاصی (React و Next.js در فرانت‌اند و Node.js در بک‌اند) برای کسب‌وکاری مناسب است که سرعت بالاتر، امکانات خاص، پنل اختصاصی یا اتصال به سیستم‌های دیگر لازم دارد.',
  },
  {
    q: 'پرداخت چطور انجام می‌شود؟',
    a: 'سایت وردپرسی: ۵۰٪ شروع کار، ۳۰٪ تأیید نسخهٔ اولیه و ۲۰٪ تحویل. سایت اختصاصی: ۴۰٪ شروع، ۳۰٪ تأیید رابط کاربری، ۲۰٪ تحویل نسخهٔ آزمایشی و ۱۰٪ تحویل نهایی.',
  },
  {
    q: 'زمان تحویل از کی شروع می‌شود؟',
    a: 'زمان اجرا بعد از دریافت پیش‌پرداخت، محتوا و دسترسی‌ها شروع می‌شود. زمان‌های جدول برای بستهٔ پایه است و انتظار برای محتوا یا تأیید مشتری را شامل نمی‌شود. پیش‌فاکتور ۱۵ روز اعتبار دارد.',
  },
];

function PriceTable({ caption, rows, readyLabel, customLabel }: { caption: string; rows: Row[]; readyLabel: string; customLabel: string }) {
  return (
    <div className="lb-table-wrap">
      <table className="lb-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">نوع سایت</th>
            <th scope="col">{readyLabel}</th>
            <th scope="col">زمان اجرا</th>
            <th scope="col">{customLabel}</th>
            <th scope="col">زمان اجرا</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.type}>
              <th scope="row">{r.type}</th>
              <td><strong>{r.ready}</strong> میلیون تومان</td>
              <td>{r.readyTime}</td>
              <td><strong>{r.custom}</strong> میلیون تومان</td>
              <td>{r.customTime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FaPricing() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'fa',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <main className="lb pk" dir="rtl" lang="fa">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(pageBreadcrumbLd('fa', 'packages')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLd) }} />

      <section className="lb-hero" aria-labelledby="pk-title">
        <div className="lb-wrap">
          <span className="lb-pill">
            <span className="lb-dot" aria-hidden />
            تعرفهٔ آذر ۱۴۰۵
          </span>
          <h1 className="lb-hero__title" id="pk-title">قیمت طراحی سایت در پارسیان آی‌تی</h1>
          <p className="lb-hero__sub">
            قیمت پایهٔ هر نوع سایت را همین‌جا می‌بینید، چه وردپرسی و چه اختصاصی با React و Node.js. امکانات اضافه به قیمت پایه
            اضافه می‌شوند و امکاناتی که لازم ندارید از آن کم می‌شوند.
          </p>
          <ul className="lb-hero__facts">
            <li><Check size={16} aria-hidden />قیمت پایه و زمان اجرای مشخص</li>
            <li><Check size={16} aria-hidden />پرداخت مرحله‌ای، بعد از دیدن هر مرحله</li>
            <li><Check size={16} aria-hidden />۳۰ روز پشتیبانی رفع اشکال بعد از تحویل</li>
          </ul>
          <div className="lb-hero__actions">
            <a className="lb-btn lb-btn--primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              مشاورهٔ رایگان در واتساپ <ArrowLeft size={16} aria-hidden />
            </a>
            <a className="lb-btn lb-btn--ghost" href="#prices">دیدن جدول قیمت‌ها</a>
          </div>
        </div>
      </section>

      <section className="lb-sec" id="prices" aria-labelledby="pk-wp">
        <div className="lb-wrap">
          <div className="lb-head">
            <h2 className="lb-h2" id="pk-wp">قیمت طراحی سایت وردپرسی</h2>
            <p className="lb-lead">
              همهٔ بسته‌ها شامل نمایش مناسب در موبایل، راه‌اندازی وردپرس، تنظیمات پایهٔ امنیت و سرعت، سئوی فنی اولیه، یک جلسه
              آموزش و ۳۰ روز پشتیبانی رفع اشکال هستند. قالب آماده دو مرحله اصلاح دارد و قالب اختصاصی دو مرحله اصلاح طرح پیش از
              تأیید.
            </p>
          </div>
          <PriceTable caption="قیمت پایهٔ سایت وردپرسی (میلیون تومان)" rows={WORDPRESS} readyLabel="قالب آماده" customLabel="قالب اختصاصی" />
        </div>
      </section>

      <section className="lb-sec lb-sec--tight" aria-labelledby="pk-custom">
        <div className="lb-wrap">
          <div className="lb-head">
            <h2 className="lb-h2" id="pk-custom">قیمت طراحی سایت اختصاصی با React و Node.js</h2>
            <p className="lb-lead">
              فرانت‌اند React (برای صفحه‌های عمومی که باید در گوگل دیده شوند، با Next.js)، بک‌اند Node.js، دیتابیس و پنل مدیریت،
              اعتبارسنجی فرم‌ها، کنترل دسترسی، سئوی فنی اولیه، تست و استقرار روی یک سرور، یک جلسه آموزش و ۳۰ روز پشتیبانی رفع
              اشکال. در ستون «رابط آماده» از اجزای رابط کاربری آماده استفاده می‌شود، ولی بک‌اند و پنل مدیریت برای شما ساخته
              می‌شوند. این قیمت‌ها برای وب‌سایت است؛ پلتفرم، وب‌اپلیکیشن و سیستم چندپنلی جداگانه برآورد می‌شود.
            </p>
          </div>
          <PriceTable
            caption="قیمت پایهٔ سایت اختصاصی (میلیون تومان)"
            rows={CUSTOM_CODE}
            readyLabel="رابط آماده + بک‌اند"
            customLabel="طراحی اختصاصی + بک‌اند"
          />
        </div>
      </section>

      <section className="lb-sec lb-sec--tight" aria-labelledby="pk-scope">
        <div className="lb-wrap">
          <div className="lb-head">
            <h2 className="lb-h2" id="pk-scope">در قیمت پایهٔ هر سایت چه چیزی هست؟</h2>
          </div>
          <div className="lb-table-wrap">
            <table className="lb-table">
              <thead>
                <tr>
                  <th scope="col">نوع سایت</th>
                  <th scope="col">وردپرسی</th>
                  <th scope="col">اختصاصی</th>
                </tr>
              </thead>
              <tbody>
                {BASE_SCOPE.map((s) => (
                  <tr key={s.type}>
                    <th scope="row">{s.type}</th>
                    <td>{s.wordpress}</td>
                    <td>{s.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lb-lead">
            جزئیات هر نوع را در صفحه‌های <Link href="/fa/services/corporate-website-design/">طراحی سایت شرکتی</Link>، <Link href="/fa/services/ecommerce-website-development/">طراحی سایت فروشگاهی</Link> و <Link href="/fa/services/medical-website-design/">طراحی سایت پزشکی</Link> ببینید. برای اینکه بدانید هر بخش قیمت از کجا می‌آید، راهنمای <Link href="/fa/blog/website-design-cost/">هزینهٔ طراحی سایت</Link> را بخوانید.
            متن و تصاویر را مشتری تحویل می‌دهد. پرونده و پنل بیمار در سایت پزشکی، و اتصال حسابداری، انبار یا چندفروشندگی در
            فروشگاه، بعد از بررسی فنی جدا برآورد می‌شوند.
          </p>
        </div>
      </section>

      <section className="lb-sec lb-sec--tight" aria-labelledby="pk-addons">
        <div className="lb-wrap">
          <div className="lb-head">
            <h2 className="lb-h2" id="pk-addons">امکانات اضافهٔ پرکاربرد</h2>
            <p className="lb-lead">مبالغ به میلیون تومان است. امکانات دیگر، مثل اتصال API اختصاصی یا انتقال سایت قبلی، بعد از بررسی فنی قیمت‌گذاری می‌شوند.</p>
          </div>
          <div className="lb-table-wrap">
            <table className="lb-table">
              <thead>
                <tr>
                  <th scope="col">خدمت</th>
                  <th scope="col">وردپرسی</th>
                  <th scope="col">اختصاصی</th>
                </tr>
              </thead>
              <tbody>
                {ADDONS.map((a) => (
                  <tr key={a.name}>
                    <th scope="row">{a.name}</th>
                    <td>{a.wordpress}</td>
                    <td>{a.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lb-lead">
            برای فروشگاه‌های پوشاک، <Link href="/fa/plugins/garment-rack/">رگال مجازی لباس</Link> و بقیهٔ ویجت‌های فروشگاهی هم
            قابل اضافه شدن هستند؛ قیمت آن‌ها در <Link href="/fa/pricing/">صفحهٔ تعرفهٔ ویجت‌ها</Link> آمده است.
          </p>
        </div>
      </section>

      <section className="lb-sec lb-sec--tight" aria-labelledby="pk-care">
        <div className="lb-wrap">
          <div className="lb-head">
            <h2 className="lb-h2" id="pk-care">پشتیبانی ماهانه بعد از تحویل</h2>
            <p className="lb-lead">پشتیبانی در ساعات کاری انجام می‌شود. طراحی مجدد و قابلیت‌های بزرگ جدا برآورد می‌شوند.</p>
          </div>
          <div className="pk-care">
            {SUPPORT.map((p) => (
              <div key={p.name} className="pk-care__item">
                <h3 className="pk-care__name">{p.name}</h3>
                <p className="pk-care__price">
                  {p.wordpress} <small>میلیون تومان در ماه (وردپرسی)</small>
                </p>
                <p className="pk-care__price">
                  {p.custom} <small>میلیون تومان در ماه (اختصاصی)</small>
                </p>
                <p className="pk-care__desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lb-sec lb-sec--tight" aria-labelledby="pk-faq">
        <div className="lb-wrap lb-faq">
          <h2 className="lb-h2" id="pk-faq">سؤال‌های رایج دربارهٔ هزینهٔ طراحی سایت</h2>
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
            <h2 className="lb-h2" id="pk-cta">قیمت دقیق سایت خودتان را بپرسید</h2>
            <p>
              نیازتان را بگویید تا ترکیب مناسب را پیشنهاد بدهیم و پیش‌فاکتور بفرستیم. دربارهٔ روش کار ما در صفحهٔ{' '}
              <Link href="/fa/services/web-development/">طراحی سایت اختصاصی</Link> بیشتر بخوانید.
            </p>
            <div className="pk-cta__actions">
              <a className="lb-btn lb-btn--primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                مشاورهٔ رایگان در واتساپ <ArrowLeft size={16} aria-hidden />
              </a>
              <Link className="lb-btn lb-btn--ghost" href="/fa/contact/">راه‌های دیگر تماس</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
