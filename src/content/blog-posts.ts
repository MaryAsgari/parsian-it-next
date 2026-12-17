/**
 * Blog posts, per language. A post appears only in the languages it has copy for.
 * Body strings: "## " starts a subheading, "- " a list item, anything else is a paragraph.
 * EN and AR copy are drafts for review. No client numbers or results are claimed.
 */
import type { Locale } from '@/lib/i18n';

export interface PostCopy {
  title: string;
  /** <title> override for search results; falls back to title. */
  metaTitle?: string;
  excerpt: string;
  body: string[];
  links?: { href: string; label: string }[];
}

export interface BlogPost {
  slug: string;
  cover: string;
  /** ISO date, used for EN/AR display and structured data. */
  date: string;
  /** Persian (Jalali) date shown on /fa/. */
  faDate?: string;
  copy: Partial<Record<Locale, PostCopy>>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "website-design-cost",
    "cover": "/blog/website-design-cost.svg",
    "date": "2026-12-17",
    "faDate": "۱۴۰۵/۰۹/۲۶",
    "copy": {
      "fa": {
        "title": "هزینهٔ طراحی سایت در ۱۴۰۵ از چه چیزهایی تشکیل می‌شود؟",
        "metaTitle": "هزینه طراحی سایت ۱۴۰۵؛ چه چیزهایی قیمت را تعیین می‌کند",
        "excerpt": "هزینهٔ طراحی سایت به نوع سایت، وردپرسی یا اختصاصی بودن، قالب آماده یا طراحی اختصاصی و امکانات اضافه بستگی دارد. این راهنما با عددهای واقعی تعرفهٔ پارسیان آی‌تی توضیح می‌دهد پولتان صرف چه می‌شود.",
        "body": [
          "وقتی از چند شرکت قیمت طراحی سایت می‌گیرید، عددها گاهی چند برابر با هم فرق دارند. بیشتر این فاصله از این می‌آید که هر پیشنهاد کار متفاوتی را قیمت داده است. در این راهنما توضیح می‌دهیم هزینهٔ طراحی سایت از چه بخش‌هایی ساخته می‌شود و با عددهای تعرفهٔ آذر ۱۴۰۵ پارسیان آی‌تی نشان می‌دهیم هر انتخاب چقدر روی قیمت اثر می‌گذارد.",
          "## چهار تصمیمی که بیشترین اثر را روی قیمت دارند",
          "- نوع سایت: سایت شخصی، شرکتی، فروشگاهی یا پزشکی. فروشگاه به‌خاطر سبد خرید، درگاه پرداخت، موجودی و سفارش همیشه گران‌تر است.",
          "- فناوری: وردپرس یا سایت اختصاصی با React و Node.js. سایت اختصاصی از صفر کدنویسی می‌شود و هزینهٔ بیشتری دارد.",
          "- ظاهر: قالب آماده که برای برند شما تنظیم می‌شود، یا طراحی اختصاصی که ظاهر سایت را از ابتدا برای شما می‌سازد.",
          "- امکانات اضافه: صفحه‌های بیشتر، زبان دوم، نگارش محتوا، اتصال به CRM یا ابزارهای تعاملی.",
          "## قیمت پایه با عددهای واقعی",
          "در تعرفهٔ فعلی ما، سایت وردپرسی با قالب آماده برای سایت شخصی از ۱۵، سایت شرکتی از ۲۵، سایت پزشکی از ۳۰ و فروشگاه از ۴۰ میلیون تومان شروع می‌شود. با قالب اختصاصی همین سایت‌ها ۳۵، ۵۵، ۶۵ و ۶۵ میلیون تومان هستند.",
          "سایت اختصاصی با React و Node.js، اگر از اجزای رابط آماده استفاده شود، برای سایت شرکتی از ۵۵ و برای فروشگاه از ۱۱۰ میلیون تومان است. با طراحی کاملاً اختصاصی، سایت شرکتی ۹۰ و فروشگاه ۱۷۰ میلیون تومان می‌شود. جدول کامل و زمان اجرای هر بسته در صفحهٔ قیمت طراحی سایت آمده است.",
          "## در قیمت پایه چه چیزهایی هست؟",
          "یک قیمت فقط وقتی قابل مقایسه است که بدانید شامل چه چیزهایی است. بستهٔ پایهٔ ما نمایش درست در موبایل، تنظیمات پایهٔ امنیت و سرعت، سئوی فنی اولیه، یک جلسه آموزش پنل و ۳۰ روز پشتیبانی رفع اشکال را دارد. محدودهٔ هر نوع سایت هم مشخص است؛ مثلاً سایت شرکتی تا ۸ صفحه، فرم درخواست، بخش مقالات و ورود ۶ خدمت یا پروژه.",
          "## هزینه‌هایی که معمولاً در قیمت دیده نمی‌شوند",
          "- هاست یا سرور و دامنه، که هر سال تمدید می‌شوند.",
          "- قالب و افزونه‌های پولی و لایسنس‌ها.",
          "- پیامک، درگاه پرداخت و اشتراک سرویس‌های بیرونی.",
          "- عکاسی، تصاویر، تولید محتوا و ترجمه.",
          "- پشتیبانی و به‌روزرسانی بعد از دورهٔ رفع اشکال.",
          "وقتی دو پیشنهاد را مقایسه می‌کنید، بپرسید کدام‌یک از این‌ها داخل قیمت است. پیشنهادی که ارزان‌تر به نظر می‌رسد ممکن است بعداً با همین هزینه‌ها گران‌تر تمام شود.",
          "## امکانات اضافه چطور قیمت را بالا می‌برند",
          "امکانات اضافه به قیمت پایه اضافه می‌شوند. در سایت وردپرسی هر صفحهٔ اضافه با چیدمان موجود حدود ۱ میلیون تومان است، نگارش محتوای هر صفحه تا ۸۰۰ کلمه از ۱٫۵ میلیون تومان، و اتصال فرم‌ها به CRM از ۴ میلیون تومان. زبان دوم در وردپرس حدود ۳۰ درصد هزینهٔ طراحی و پیاده‌سازی است. برعکس، اگر امکاناتی را لازم ندارید، از قیمت کم می‌شود.",
          "## هزینهٔ بعد از تحویل",
          "سایت بعد از تحویل هم هزینه دارد: به‌روزرسانی، بکاپ و رفع مشکل. پلن پشتیبانی ماهانهٔ ما برای سایت وردپرسی از ۲ میلیون و برای سایت اختصاصی از ۴ میلیون تومان در ماه شروع می‌شود. این هزینه را از اول در بودجه بگذارید.",
          "## چطور بودجهٔ درستی ببندید",
          "اول هدف سایت را روشن کنید: معرفی و اعتبار، گرفتن درخواست مشتری یا فروش آنلاین. بعد نوع سایت و فناوری را از روی همین هدف انتخاب کنید، نه از روی مد روز. برای بیشتر شرکت‌ها و فروشگاه‌های کوچک، وردپرس با قالب آماده شروع خوبی است و بعداً می‌شود ظاهر را اختصاصی کرد. اگر سایتتان امکانات خاص یا اتصال به سیستم‌های دیگر لازم دارد، از اول سراغ سایت اختصاصی بروید تا دوبار هزینه نکنید.",
          "اگر می‌خواهید برای پروژهٔ خودتان پیش‌فاکتور دقیق بگیرید، نیازتان را برای ما بفرستید تا ترکیب مناسب را پیشنهاد بدهیم."
        ],
        "links": [
          {
            "href": "/fa/packages/",
            "label": "جدول کامل قیمت طراحی سایت"
          },
          {
            "href": "/fa/services/corporate-website-design/",
            "label": "طراحی سایت شرکتی"
          },
          {
            "href": "/fa/services/ecommerce-website-development/",
            "label": "طراحی سایت فروشگاهی"
          },
          {
            "href": "/fa/blog/wordpress-or-custom-website/",
            "label": "وردپرس یا سایت اختصاصی؟"
          }
        ]
      }
    }
  },
  {
    "slug": "wordpress-or-custom-website",
    "cover": "/blog/wordpress-or-custom-website.svg",
    "date": "2026-12-17",
    "faDate": "۱۴۰۵/۰۹/۲۶",
    "copy": {
      "fa": {
        "title": "وردپرس یا سایت اختصاصی؟ راهنمای انتخاب برای کسب‌وکارها",
        "metaTitle": "وردپرس یا سایت اختصاصی؛ کدام برای کسب‌وکار شما بهتر است",
        "excerpt": "وردپرس سریع‌تر و ارزان‌تر است و سایت اختصاصی انعطاف و سرعت بیشتری دارد. این راهنما بر اساس نوع کسب‌وکار، بودجه و نیازهای آینده کمک می‌کند انتخاب درستی کنید.",
        "body": [
          "یکی از اولین سؤال‌های هر کسی که سایت می‌خواهد این است که سایتش وردپرسی باشد یا اختصاصی. جواب درست به نوع کسب‌وکار، بودجه و برنامهٔ چند سال آینده بستگی دارد، نه به اینکه کدام فناوری جدیدتر است. در این راهنما تفاوت‌ها را ساده توضیح می‌دهیم.",
          "## وردپرس چیست و سایت اختصاصی چیست؟",
          "وردپرس یک سیستم مدیریت محتوای آماده است که با قالب و افزونه‌ها کامل می‌شود. بخش بزرگی از کار از قبل آماده است و ما آن را برای کسب‌وکار شما تنظیم و شخصی‌سازی می‌کنیم. سایت اختصاصی از صفر کدنویسی می‌شود؛ در پارسیان آی‌تی معمولاً با React و Next.js برای ظاهر سایت و Node.js برای بک‌اند و پنل مدیریت.",
          "## کِی وردپرس انتخاب بهتری است؟",
          "- سایت شرکتی، شخصی یا پزشکی که بیشتر معرفی و محتوا دارد.",
          "- فروشگاه با محصولات و مسیر خرید استاندارد.",
          "- تیم شما می‌خواهد خودش مطلب و محصول اضافه کند.",
          "- بودجه و زمان محدود است و می‌خواهید زود شروع کنید.",
          "برای مثال، در تعرفهٔ فعلی ما سایت شرکتی وردپرسی با قالب آماده از ۲۵ میلیون تومان و در ۱۰ تا ۱۵ روز کاری آماده می‌شود. همین سایت به‌صورت اختصاصی از ۵۵ میلیون تومان و ۲۰ تا ۳۰ روز کاری است.",
          "## کِی سایت اختصاصی می‌ارزد؟",
          "- سایت امکانات خاصی دارد که افزونهٔ آماده‌اش نیست، مثل پنل مشتری، محاسبهٔ قیمت پیچیده یا رزرو با قواعد خاص.",
          "- باید به سیستم‌های دیگر وصل شود: حسابداری، انبار، CRM یا نرم‌افزار داخلی شرکت.",
          "- ترافیک بالا دارید یا سرعت برایتان حیاتی است.",
          "- سایت قرار است به یک محصول نرم‌افزاری تبدیل شود و سال‌ها توسعه پیدا کند.",
          "## مقایسه در چند محور",
          "- هزینهٔ اولیه: وردپرس کمتر است، چون بخش بزرگی از کار آماده است.",
          "- زمان راه‌اندازی: وردپرس معمولاً نصف یا کمتر از نصف زمان سایت اختصاصی را می‌خواهد.",
          "- سرعت سایت: سایت اختصاصی با Next.js معمولاً سریع‌تر است؛ وردپرس هم با قالب سبک و تنظیمات درست سرعت خوبی می‌گیرد.",
          "- امنیت و نگهداری: وردپرس به به‌روزرسانی منظم قالب و افزونه‌ها نیاز دارد. سایت اختصاصی افزونهٔ شخص ثالث کمتری دارد ولی تغییراتش به برنامه‌نویس نیاز دارد.",
          "- سئو: هر دو می‌توانند در گوگل خوب دیده شوند. چیزی که رتبه را تعیین می‌کند محتوا، ساختار و سرعت است، نه نام فناوری.",
          "- ویرایش محتوا: وردپرس پنل آشنایی دارد. در سایت اختصاصی ما پنل مدیریت محتوا را جدا می‌سازیم.",
          "## اشتباه‌های رایج",
          "اشتباه اول انتخاب سایت اختصاصی برای سایتی است که فقط معرفی شرکت است؛ بودجه‌ای که می‌توانست صرف محتوا و تبلیغ شود صرف کدنویسی می‌شود. اشتباه دوم برعکس است: ساختن یک سیستم پیچیده با ده‌ها افزونهٔ وردپرس، که بعد کند و شکننده می‌شود و آخر هم باید از نو ساخته شود.",
          "## یک راه میانه",
          "اگر هنوز مطمئن نیستید، با وردپرس شروع کنید و امکانات خاص را کنارش بسازید، یا ظاهر سایت را با Next.js بسازید و محتوا را از وردپرس بخوانید. این روش دوم را در مقالهٔ «وردپرس کلاسیک یا معماری جدا» بیشتر توضیح داده‌ایم.",
          "اگر بخواهید، نیاز سایتتان را برایمان بفرستید تا بگوییم کدام مسیر برای شما منطقی‌تر است و پیش‌فاکتور هر دو را بدهیم."
        ],
        "links": [
          {
            "href": "/fa/packages/",
            "label": "قیمت طراحی سایت وردپرسی و اختصاصی"
          },
          {
            "href": "/fa/services/web-development/",
            "label": "طراحی سایت اختصاصی"
          },
          {
            "href": "/fa/services/corporate-website-design/",
            "label": "طراحی سایت شرکتی"
          },
          {
            "href": "/fa/blog/headless-cms-or-classic-wordpress/",
            "label": "وردپرس کلاسیک یا معماری جدا (Headless)؟"
          },
          {
            "href": "/fa/blog/website-design-cost/",
            "label": "هزینهٔ طراحی سایت از چه چیزهایی تشکیل می‌شود؟"
          }
        ]
      }
    }
  },
  {
    "slug": "ai-sales-agent-facebook-messenger",
    "cover": "/blog/ai-sales-agent-facebook-messenger.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۰۹/۱۶",
    "copy": {
      "fa": {
        "title": "چطور یک عامل فروش هوش مصنوعی برای فیسبوک مسنجر بسازیم",
        "metaTitle": "ساخت عامل فروش هوش مصنوعی برای فیسبوک مسنجر",
        "excerpt": "چطور یک عامل فروش هوش مصنوعی روی فیسبوک مسنجر راه بیندازید که شبانه‌روز به خریداران جواب بدهد، از داده‌های زنده قیمت بدهد و گفتگو را درست به تیم شما بسپارد.",
        "body": [
          "بسیاری از خریداران ترجیح می‌دهند پیام بفرستند تا اینکه فرم پر کنند یا منتظر تماس بمانند. یک عامل فروش هوش مصنوعی روی فیسبوک مسنجر می‌تواند در هر ساعتی به آن‌ها جواب بدهد، از قیمت‌های زندهٔ شما قیمت بدهد و خریداران جدی را به CRM بفرستد. ما چنین عاملی را برای UsedConex، بازار کانتینر حمل‌ونقل در آمریکا، ساختیم و این راهنما توضیح می‌دهد چنین عاملی برای کار در محیط واقعی به چه چیزهایی نیاز دارد.",
          "## اجزای یک عامل فروش در مسنجر",
          "- یک صفحهٔ فیسبوک متصل به Messenger Platform، با یک وب‌هوک که همهٔ پیام‌های ورودی را دریافت می‌کند.",
          "- خود سرویس عامل: یک مدل زبانی با دانش محصول، قواعد و لحن شما، روی سروری که در اختیار خودتان است (ما از Python روی Google Cloud Run استفاده کردیم).",
          "- ابزارهایی که عامل می‌تواند صدا بزند: قیمت‌های زنده، موجودی و مناطق تحویل، تا جواب‌ها از داده بیایند نه از حافظهٔ مدل.",
          "- اتصال به CRM، تا هر گفتگو و هر سرنخ فروش روی پروندهٔ یک مشتری ثبت شود.",
          "- یک کنسول اپراتور که افراد در آن گفتگوها را دنبال می‌کنند، تصمیم‌ها را بررسی می‌کنند و عامل را اصلاح می‌کنند.",
          "## طبق قواعد پیام‌رسانی Meta عمل کنید",
          "مسنجر یک پنجرهٔ پیام‌رسانی استاندارد دارد: بعد از اینکه کسی به صفحهٔ شما پیام می‌دهد، تا ۲۴ ساعت می‌توانید آزادانه جواب بدهید. بیرون از این پنجره، پیام‌ها فقط به موارد مشخص و تأییدشده محدود می‌شوند. پیگیری‌ها را از روز اول بر همین اساس طراحی کنید و پیش از راه‌اندازی، سیاست فعلی Messenger Platform را بخوانید، چون این قواعد تغییر می‌کنند.",
          "## هر جواب را به داده تکیه دهید",
          "قیمت، موجودی و تاریخ تحویل باید از سیستم‌های شما بیاید، نه از مدل. به عامل ابزارهایی بدهید که این‌ها را جست‌وجو کنند و از او بخواهید وقتی چیزی را نمی‌داند، همین را بگوید. قیمت اشتباه از جواب دیرهنگام گران‌تر تمام می‌شود.",
          "## تعیین کنید عامل چه کارهایی را خودش انجام دهد",
          "پاسخ به سؤال‌ها و ارسال قیمت می‌تواند خودکار باشد. تخفیف، بازپرداخت و تغییر سفارش معمولاً به یک انسان نیاز دارد. این فهرست را مکتوب کنید، در کد اعمالش کنید و هر اقدام را ثبت کنید تا بعداً بتوانید بازبینی‌اش کنید.",
          "## به اپراتورها کنسول بدهید",
          "عامل اشتباه خواهد کرد، به‌خصوص در ابتدا. کنسولی با نمای زندهٔ گفتگوها، ابزار بررسی تک‌تک تصمیم‌ها، قالب‌های پاسخ قابل ویرایش و دکمهٔ بازخورد، این اشتباه‌ها را در چند روز به بهبود تبدیل می‌کند، نه در چند ماه. در UsedConex همین کنسول بود که به عامل امکان داد درخواست‌های معمول را بدون سپردن به انسان رسیدگی کند.",
          "## چیزهای مهم را اندازه بگیرید",
          "زمان پاسخ، سهم گفتگوهایی که عامل خودش به سرانجام می‌رساند، سرنخ‌های ثبت‌شده در CRM و گفتگوهایی که اپراتورها مجبور به اصلاحشان شدند را دنبال کنید. این چهار عدد به شما می‌گویند کار عامل را گسترش دهید یا آنچه را الان انجام می‌دهد درست کنید.",
          "## از کجا شروع کنیم",
          "با پرتکرارترین سؤال‌های خریداران و یک نتیجهٔ روشن شروع کنید، مثل ثبت درخواست قیمت در CRM. آن را برای بخشی از ترافیک راه بیندازید، هر روز گفتگوها را مرور کنید و بعد گسترشش دهید. اگر برای تعیین دامنهٔ کار کمک می‌خواهید، خوشحال می‌شویم گفتگو کنیم."
        ],
        "links": [
          {
            "href": "/fa/services/ai-agent-development/",
            "label": "توسعهٔ عامل هوش مصنوعی"
          },
          {
            "href": "/fa/case-studies/usedconex/",
            "label": "نمونه‌کار UsedConex"
          },
          {
            "href": "/fa/case-studies/groundline/",
            "label": "Groundline: عامل فروش هوش مصنوعی ما برای واتساپ و اینستاگرام"
          },
          {
            "href": "/fa/case-studies/ai-agent-console/",
            "label": "نمونه‌کار AI Agent Console"
          },
          {
            "href": "/fa/blog/ai-agents-in-real-products/",
            "label": "عامل‌های هوش مصنوعی در محصولات واقعی"
          }
        ]
      },
      "en": {
        "title": "How to build an AI sales agent for Facebook Messenger",
        "metaTitle": "How to Build an AI Sales Agent for Facebook Messenger",
        "excerpt": "How to put an AI sales agent on Facebook Messenger that answers buyers 24/7, quotes from live data and hands off cleanly to your team.",
        "body": [
          "Many buyers would rather send a message than fill in a form or wait for a call back. An AI sales agent on Facebook Messenger can answer them at any hour, quote from your live prices and pass serious buyers to your CRM. We built one for UsedConex, a US shipping container marketplace, and this guide covers what such an agent needs to work in production.",
          "## The parts of a Messenger sales agent",
          "- A Facebook Page connected to the Messenger Platform, with a webhook that receives every incoming message.",
          "- The agent service itself: a language model with your product knowledge, rules and tone, running on a server you control (we used Python on Google Cloud Run).",
          "- Tools the agent can call: live prices, stock and delivery areas, so answers come from data instead of the model's memory.",
          "- A CRM connection, so every conversation and lead lands on a customer record.",
          "- An operator console where people watch conversations, inspect decisions and correct the agent.",
          "## Play by Meta's messaging rules",
          "Messenger has a standard messaging window: after a person messages your Page, you can reply freely for 24 hours. Outside that window, messages are limited to specific approved cases. Design follow-ups around this from day one, and read Meta's current Messenger Platform policy before launch, because the rules change.",
          "## Ground every answer in data",
          "Prices, availability and delivery dates must come from your systems, not from the model. Give the agent tools that look them up, and instruct it to say when it doesn't know. Wrong prices cost more than slow answers.",
          "## Decide what the agent may do alone",
          "Answering questions and sending quotes can be automatic. Discounts, refunds and changes to an order usually need a person. Write the list down, enforce it in code, and log every action so you can audit it later.",
          "## Give operators a console",
          "The agent will make mistakes, especially early. A console with a live view of conversations, an inspector for single decisions, editable answer templates and a feedback button turns those mistakes into improvements in days instead of months. For UsedConex this console is what let the agent handle standard inquiries without human handoff.",
          "## Measure what matters",
          "Track response time, the share of conversations the agent completes on its own, leads created in the CRM, and the conversations operators had to correct. Those four numbers tell you whether to widen the agent's job or fix what it already does.",
          "## Where to start",
          "Start with your most common buyer questions and one clear outcome, such as a quote request in the CRM. Launch it to a share of traffic, review conversations daily, then expand. If you want help scoping it, we are happy to talk."
        ],
        "links": [
          {
            "href": "/en/services/ai-agent-development/",
            "label": "AI agent development"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          },
          {
            "href": "/en/case-studies/groundline/",
            "label": "Groundline: our AI sales agent for WhatsApp and Instagram"
          },
          {
            "href": "/en/case-studies/ai-agent-console/",
            "label": "AI Agent Console case study"
          },
          {
            "href": "/en/blog/ai-agents-in-real-products/",
            "label": "AI agents in real products"
          }
        ]
      },
      "ar": {
        "title": "كيف تبني وكيل مبيعات بالذكاء الاصطناعي لفيسبوك ماسنجر",
        "metaTitle": "بناء وكيل مبيعات بالذكاء الاصطناعي لفيسبوك ماسنجر",
        "excerpt": "كيف تشغّل وكيل مبيعات بالذكاء الاصطناعي على فيسبوك ماسنجر يرد على المشترين على مدار الساعة، ويقدّم الأسعار من بيانات حية، ويحوّل المحادثة إلى فريقك بسلاسة.",
        "body": [
          "يفضّل كثير من المشترين إرسال رسالة على ملء نموذج أو انتظار اتصال. يستطيع وكيل مبيعات بالذكاء الاصطناعي على فيسبوك ماسنجر أن يرد عليهم في أي ساعة، ويقدّم الأسعار من بياناتك الحية، ويحوّل المشترين الجادين إلى نظام CRM. بنينا وكيلًا كهذا لـ UsedConex، وهي سوق أمريكية لحاويات الشحن، ويشرح هذا الدليل ما يحتاجه مثل هذا الوكيل ليعمل في بيئة الإنتاج.",
          "## مكونات وكيل المبيعات على ماسنجر",
          "- صفحة فيسبوك مرتبطة بـ Messenger Platform، مع webhook يستقبل كل رسالة واردة.",
          "- خدمة الوكيل نفسها: نموذج لغوي يعرف منتجاتك وقواعدك وأسلوبك، ويعمل على خادم تتحكم فيه (استخدمنا Python على Google Cloud Run).",
          "- أدوات يستطيع الوكيل استدعاؤها: الأسعار الحية والمخزون ومناطق التوصيل، حتى تأتي الإجابات من البيانات لا من ذاكرة النموذج.",
          "- ربط بنظام CRM، حتى تُسجَّل كل محادثة وكل عميل محتمل في سجل عميل.",
          "- لوحة تحكم للمشغّلين يتابعون فيها المحادثات ويفحصون القرارات ويصحّحون الوكيل.",
          "## التزم بقواعد المراسلة لدى Meta",
          "لدى ماسنجر نافذة مراسلة قياسية: بعد أن يراسل شخص صفحتك، يمكنك الرد بحرية لمدة 24 ساعة. خارج هذه النافذة تقتصر الرسائل على حالات محددة ومعتمدة. صمّم المتابعات على هذا الأساس من اليوم الأول، واقرأ سياسة Messenger Platform الحالية قبل الإطلاق، لأن القواعد تتغير.",
          "## اجعل كل إجابة مبنية على البيانات",
          "يجب أن تأتي الأسعار والتوفر ومواعيد التسليم من أنظمتك، لا من النموذج. امنح الوكيل أدوات تبحث عنها، واطلب منه أن يقول إنه لا يعرف عندما لا يعرف. السعر الخاطئ يكلّف أكثر من الإجابة البطيئة.",
          "## حدّد ما يستطيع الوكيل فعله وحده",
          "يمكن أن تكون الإجابة عن الأسئلة وإرسال عروض الأسعار تلقائية. أما الخصومات والمبالغ المستردة وتعديل الطلبات فتحتاج عادةً إلى شخص. اكتب هذه القائمة، وطبّقها في الكود، وسجّل كل إجراء حتى تتمكن من مراجعته لاحقًا.",
          "## امنح المشغّلين لوحة تحكم",
          "سيخطئ الوكيل، خاصة في البداية. لوحة تحكم فيها عرض مباشر للمحادثات، وأداة لفحص كل قرار على حدة، وقوالب إجابات قابلة للتعديل، وزر للملاحظات، تحوّل هذه الأخطاء إلى تحسينات خلال أيام بدل أشهر. في UsedConex كانت هذه اللوحة هي ما مكّن الوكيل من التعامل مع الاستفسارات المعتادة دون تحويلها إلى موظف.",
          "## قِس ما يهم",
          "تابع زمن الاستجابة، ونسبة المحادثات التي يكملها الوكيل وحده، والعملاء المحتملين المسجّلين في CRM، والمحادثات التي اضطر المشغّلون إلى تصحيحها. هذه الأرقام الأربعة تخبرك هل توسّع مهمة الوكيل أم تصلح ما يفعله الآن.",
          "## من أين تبدأ",
          "ابدأ بأكثر أسئلة المشترين تكرارًا وبنتيجة واحدة واضحة، مثل تسجيل طلب عرض سعر في CRM. أطلقه لجزء من الزيارات، وراجع المحادثات يوميًا، ثم توسّع. إذا أردت مساعدة في تحديد نطاق العمل، يسعدنا الحديث معك."
        ],
        "links": [
          {
            "href": "/ar/services/ai-agent-development/",
            "label": "تطوير وكلاء الذكاء الاصطناعي"
          },
          {
            "href": "/ar/case-studies/usedconex/",
            "label": "دراسة حالة UsedConex"
          },
          {
            "href": "/ar/case-studies/groundline/",
            "label": "Groundline: وكيل المبيعات بالذكاء الاصطناعي لواتساب وإنستغرام"
          },
          {
            "href": "/ar/case-studies/ai-agent-console/",
            "label": "دراسة حالة AI Agent Console"
          },
          {
            "href": "/ar/blog/ai-agents-in-real-products/",
            "label": "وكلاء الذكاء الاصطناعي في المنتجات الحقيقية"
          }
        ]
      }
    }
  },
  {
    "slug": "custom-crm-vs-salesforce-hubspot",
    "cover": "/blog/custom-crm-vs-salesforce-hubspot.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۰۹/۱۶",
    "copy": {
      "fa": {
        "title": "CRM اختصاصی یا Salesforce و HubSpot: کی سیستم خودتان را بسازید",
        "metaTitle": "CRM اختصاصی یا Salesforce و HubSpot: کی بسازیم؟",
        "excerpt": "CRMهای آماده برای مسیر فروش استاندارد بهترند. CRM اختصاصی وقتی برنده است که قیمت‌دهی، موجودی یا روال کارتان مزیت رقابتی شماست. راهی عملی برای تصمیم.",
        "body": [
          "Salesforce و HubSpot محصولات بسیار خوبی هستند و برای بسیاری از شرکت‌ها انتخاب درستی‌اند. اما مرتب با تیم‌هایی روبه‌رو می‌شویم که برای یک CRM بزرگ هزینه می‌دهند و هنوز روال واقعی کارشان را در جدول‌های اکسل پیش می‌برند. سؤال این نیست که کدام CRM بهترین است؛ سؤال این است که روال فروش شما استاندارد است یا بخشی از چیزی است که شما را رقابتی می‌کند.",
          "## کی CRM آماده انتخاب درستی است",
          "- روال شما یک مسیر فروش استاندارد است: سرنخ، واجد شرایط، پیشنهاد، برنده یا بازنده.",
          "- به ایمیل، اتوماسیون بازاریابی و گزارش بیشتر از روال‌های اختصاصی نیاز دارید.",
          "- تیمتان کوچک است و کسی نمی‌خواهد مسئولیت یک نرم‌افزار را بر عهده بگیرد.",
          "- می‌خواهید ظرف چند هفته راه بیفتد، با مجموعهٔ بزرگی از اتصال‌های آماده.",
          "## کی CRM اختصاصی هزینه‌اش را جبران می‌کند",
          "- قیمت‌ها محاسبه‌ای از داده‌های زنده‌اند: موجودی، مسافت، پیکربندی‌ها یا قواعد قیمت‌گذاری.",
          "- معامله با «برنده» تمام نمی‌شود: تحویل، نصب یا خدمات بخشی از پروندهٔ مشتری‌اند.",
          "- به نقش‌هایی نیاز دارید که CRM استاندارد نمی‌تواند تعریف کند، مثل شرکا، مسئولان اعزام یا مشتریانی با پنل اختصاصی خودشان.",
          "- به رابط فارسی یا عربی راست‌به‌چپ و تقویم‌های محلی نیاز دارید که بومی به نظر برسند، نه ترجمه‌شده.",
          "- هزینهٔ سالانهٔ لایسنس به‌ازای هر کاربر برای یک تیم بزرگ از ساخت و نگهداری سیستم خودتان بیشتر می‌شود.",
          "## راه میانه",
          "همیشه لازم نیست یکی را انتخاب کنید. یک لایهٔ اختصاصی روی یک CRM موجود، یا یک اپلیکیشن عملیاتی اختصاصی که با HubSpot یا Salesforce همگام می‌شود، اغلب همان روالی را که لازم دارید فراهم می‌کند و ابزارهایی را که تیم بازاریابی‌تان با آن‌ها کار می‌کند هم حفظ می‌کند.",
          "## هزینهٔ واقعی یک CRM اختصاصی",
          "ساختن فقط بخشی از ماجراست. برای میزبانی، به‌روزرسانی‌های امنیتی، پشتیبان‌گیری و تیمی که مدام بهترش کند بودجه در نظر بگیرید. در عوض، مالک سیستم هستید، هزینهٔ به‌ازای کاربر نمی‌پردازید و هر وقت روال کارتان عوض شد می‌توانید تغییرش دهید.",
          "## یک آزمون ساده",
          "پنج کاری را که تیم فروشتان هر روز انجام می‌دهد فهرست کنید. اگر یک CRM آماده هر پنج کار را بدون راه‌حل‌های موقت انجام می‌دهد، بخریدش. اگر دو مورد یا بیشتر در جدول‌های اکسل یا یادداشت‌های تلفنی انجام می‌شود، ارزش دارد دامنهٔ یک CRM اختصاصی، یا یک لایهٔ اختصاصی، را بررسی کنید. نمونه‌کارهای ما برای UsedConex، حرم‌نما و Mehr App نشان می‌دهند این کار در عمل چه شکلی دارد."
        ],
        "links": [
          {
            "href": "/fa/services/crm-development/",
            "label": "توسعهٔ CRM اختصاصی"
          },
          {
            "href": "/fa/case-studies/usedconex/",
            "label": "نمونه‌کار UsedConex"
          },
          {
            "href": "/fa/case-studies/haram-nama/",
            "label": "نمونه‌کار حرم‌نما"
          },
          {
            "href": "/fa/blog/crm-for-logistics-companies/",
            "label": "CRM برای شرکت‌های لجستیک"
          }
        ]
      },
      "en": {
        "title": "Custom CRM vs Salesforce or HubSpot: when to build your own",
        "metaTitle": "Custom CRM vs Salesforce or HubSpot: When to Build Your Own",
        "excerpt": "Off-the-shelf CRMs win for standard sales pipelines. A custom CRM wins when your quotes, inventory or workflows are your edge. A practical way to decide.",
        "body": [
          "Salesforce and HubSpot are excellent products, and for many companies they are the right answer. But we regularly meet teams that pay for a big CRM and still run their real process in spreadsheets. The question isn't which CRM is best. It is whether your sales process is standard or part of what makes you competitive.",
          "## When an off-the-shelf CRM is the right choice",
          "- Your process is a standard pipeline: lead, qualified, proposal, won or lost.",
          "- You need email, marketing automation and reporting more than custom workflows.",
          "- Your team is small, and nobody wants to own software.",
          "- You need it running in weeks, with a large ecosystem of integrations.",
          "## When a custom CRM pays for itself",
          "- Quotes are calculations from live data: inventory, distance, configurations or pricing rules.",
          "- The deal doesn't end at \"won\": delivery, installation or service are part of the customer record.",
          "- You need roles that a standard CRM can't express, such as partners, dispatchers or customers with their own portal.",
          "- You need Arabic or Persian right-to-left interfaces and local calendars that feel native, not translated.",
          "- Per-seat licences for a large team cost more each year than building and running your own system.",
          "## The middle path",
          "You don't always have to choose. A custom layer on top of an existing CRM, or a custom operations app that syncs with HubSpot or Salesforce, often gives you the workflow you need while keeping the tools your marketing team already uses.",
          "## What a custom CRM really costs",
          "Building is only part of it. Budget for hosting, security updates, backups and a team that keeps improving it. In return you own the system, pay no per-seat fees and can change it whenever your process changes.",
          "## A simple test",
          "List the five things your sales team does every day. If an off-the-shelf CRM handles all five without workarounds, buy it. If two or more live in spreadsheets or phone notes, a custom CRM, or a custom layer, is worth scoping. Our case studies for UsedConex, Haram-Nama and Mehr App show what that looks like in practice."
        ],
        "links": [
          {
            "href": "/en/services/crm-development/",
            "label": "Custom CRM development"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          },
          {
            "href": "/en/case-studies/haram-nama/",
            "label": "Haram-Nama case study"
          },
          {
            "href": "/en/blog/crm-for-logistics-companies/",
            "label": "CRM for logistics companies"
          }
        ]
      },
      "ar": {
        "title": "نظام CRM مخصص أم Salesforce وHubSpot: متى تبني نظامك الخاص",
        "metaTitle": "CRM مخصص أم Salesforce وHubSpot: متى تبني نظامك؟",
        "excerpt": "أنظمة CRM الجاهزة أفضل لمسارات البيع القياسية، والنظام المخصص أفضل حين تكون عروض الأسعار أو المخزون أو سير العمل ميزتك التنافسية. طريقة عملية للقرار.",
        "body": [
          "Salesforce وHubSpot منتجان ممتازان، وهما الخيار الصحيح لكثير من الشركات. لكننا نلتقي باستمرار بفرق تدفع مقابل نظام CRM كبير وما زالت تدير عملها الفعلي في جداول البيانات. السؤال ليس أي نظام CRM هو الأفضل، بل هل طريقة البيع لديك قياسية أم جزء مما يمنحك ميزتك التنافسية.",
          "## متى يكون النظام الجاهز هو الخيار الصحيح",
          "- عمليتك مسار بيع قياسي: عميل محتمل، ثم مؤهل، ثم عرض، ثم صفقة رابحة أو خاسرة.",
          "- تحتاج إلى البريد الإلكتروني وأتمتة التسويق والتقارير أكثر من سير عمل مخصص.",
          "- فريقك صغير، ولا أحد يريد تحمّل مسؤولية برنامج.",
          "- تحتاج إلى تشغيله خلال أسابيع، مع منظومة كبيرة من التكاملات الجاهزة.",
          "## متى يغطي النظام المخصص تكلفته",
          "- عروض الأسعار حسابات من بيانات حية: المخزون أو المسافة أو المواصفات أو قواعد التسعير.",
          "- الصفقة لا تنتهي عند «رابحة»: التوصيل أو التركيب أو الخدمة جزء من سجل العميل.",
          "- تحتاج إلى أدوار لا يستطيع نظام CRM القياسي التعبير عنها، مثل الشركاء أو منسّقي الإرسال أو عملاء لديهم بوابتهم الخاصة.",
          "- تحتاج إلى واجهات عربية أو فارسية من اليمين إلى اليسار وتقاويم محلية تبدو أصيلة لا مترجمة.",
          "- تكلفة التراخيص لكل مستخدم في فريق كبير تفوق سنويًا تكلفة بناء نظامك وتشغيله.",
          "## الطريق الوسط",
          "لا يلزمك دائمًا أن تختار. طبقة مخصصة فوق نظام CRM قائم، أو تطبيق تشغيل مخصص يتزامن مع HubSpot أو Salesforce، يمنحك غالبًا سير العمل الذي تحتاجه مع الإبقاء على الأدوات التي يستخدمها فريق التسويق.",
          "## التكلفة الحقيقية لنظام CRM مخصص",
          "البناء جزء فقط من التكلفة. خصّص ميزانية للاستضافة والتحديثات الأمنية والنسخ الاحتياطي وفريق يواصل تحسينه. في المقابل تملك النظام، ولا تدفع رسومًا لكل مستخدم، ويمكنك تغييره متى تغيرت طريقة عملك.",
          "## اختبار بسيط",
          "اكتب الأعمال الخمسة التي يقوم بها فريق المبيعات كل يوم. إذا كان نظام CRM جاهز يتعامل مع الخمسة كلها دون حلول التفافية، فاشترِه. وإذا كان اثنان منها أو أكثر يعيشان في جداول البيانات أو ملاحظات الهاتف، فيستحق نظام CRM مخصص، أو طبقة مخصصة، أن تدرس نطاقه. تُظهر دراسات الحالة لدينا عن UsedConex وحرم‌نما وMehr App كيف يبدو ذلك عمليًا."
        ],
        "links": [
          {
            "href": "/ar/services/crm-development/",
            "label": "تطوير أنظمة CRM مخصصة"
          },
          {
            "href": "/ar/case-studies/usedconex/",
            "label": "دراسة حالة UsedConex"
          },
          {
            "href": "/ar/case-studies/haram-nama/",
            "label": "دراسة حالة حرم‌نما"
          },
          {
            "href": "/ar/blog/crm-for-logistics-companies/",
            "label": "نظام CRM لشركات الخدمات اللوجستية"
          }
        ]
      }
    }
  },
  {
    "slug": "custom-crm-arabic-gulf-companies",
    "cover": "/blog/custom-crm-arabic-gulf-companies.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۰۹/۱۶",
    "copy": {
      "fa": {
        "title": "CRM اختصاصی برای شرکت‌های حاشیهٔ خلیج فارس: پیش از شروع به چه نیاز دارید؟",
        "metaTitle": "CRM اختصاصی برای شرکت‌های امارات و خلیج فارس: راهنمای عملی",
        "excerpt": "شرکت شما در امارات، عمان یا قطر کی به یک CRM اختصاصی با پشتیبانی واقعی از عربی راست‌به‌چپ نیاز دارد و چه چیزی را باید اول ساخت؟ راهنمایی عملی.",
        "body": [
          "بسیاری از شرکت‌های حاشیهٔ خلیج فارس به سیستم‌های CRM جهانی تکیه می‌کنند و بعد می‌بینند تیم فروششان هنوز با جدول‌های اکسل و گروه‌های واتساپ کار می‌کند. دلیلش معمولاً خود سیستم نیست، بلکه این است که روش فروش شرکت شبیه مسیر استانداردی نیست که سیستم برایش طراحی شده است.",
          "## کی سیستم آماده کافی است؟",
          "- مسیر فروش ساده است: سرنخ، بعد پیش‌فاکتور، بعد معاملهٔ برنده یا بازنده.",
          "- تیم کوچک است و بیشتر به انگلیسی کار می‌کند.",
          "- می‌خواهید ظرف چند هفته راه بیفتد.",
          "## کی CRM اختصاصی ارزشش را دارد؟",
          "- پیش‌فاکتور از داده‌های زنده محاسبه می‌شود: موجودی، مسافت و مشخصات.",
          "- معامله با فروش تمام نمی‌شود: تحویل، نصب و خدمات بخشی از پروندهٔ مشتری‌اند.",
          "- به نقش‌های ویژه‌ای مثل شرکا، نمایندگان فروش یا پنل مشتری نیاز دارید.",
          "- رابط عربی واقعی راست‌به‌چپ می‌خواهید، نه ترجمهٔ ناقص یک رابط انگلیسی.",
          "## اول چه چیزی می‌سازیم؟",
          "- یک پروندهٔ مشتری واحد که همهٔ کانال‌ها به آن می‌رسند: تلفن، سایت، واتساپ و مسنجر.",
          "- پیش‌فاکتورهایی که بر پایهٔ داده‌های زنده ساخته می‌شوند، نه جست‌وجوی دستی.",
          "- دسترسی بر اساس نقش برای هر کارمند.",
          "- گزارش‌های ساده برای مدیریت: مشتریان جدید، معامله‌های باز و معامله‌های عقب‌افتاده.",
          "## عربی از روز اول",
          "پشتیبانی از عربی فقط به معنای ترجمهٔ متن‌ها نیست. یعنی جهت راست‌به‌چپ در همهٔ صفحه‌ها، نمایش درست اعداد و تاریخ‌ها و جست‌وجویی که نام‌های عربی را با شکل‌های مختلف نوشتنشان بفهمد. این‌ها باید از ابتدا طراحی شوند، چون افزودنشان در ادامه پرهزینه است.",
          "## چطور با شما کار می‌کنیم",
          "با یک جلسهٔ کوتاه شناخت شروع می‌کنیم تا روش فعلی فروش شما را بفهمیم، بعد یک مسیر کامل می‌سازیم که تیمتان ظرف چند هفته امتحانش می‌کند و آن را بر اساس بازخوردشان توسعه می‌دهیم. ما برای شرکت‌هایی در آمریکا و ایران سیستم CRM ساخته‌ایم و به عربی و انگلیسی کار می‌کنیم. مشاورهٔ اول رایگان است."
        ],
        "links": [
          {
            "href": "/fa/services/crm-development/",
            "label": "توسعهٔ CRM اختصاصی"
          },
          {
            "href": "/fa/case-studies/usedconex/",
            "label": "نمونه‌کار UsedConex"
          },
          {
            "href": "/fa/case-studies/haram-nama/",
            "label": "نمونه‌کار حرم‌نما"
          },
          {
            "href": "/fa/contact/",
            "label": "تماس با ما"
          }
        ]
      },
      "en": {
        "title": "A custom CRM for Gulf companies: what you need before you start",
        "metaTitle": "Custom CRM for UAE and Gulf Companies: A Practical Guide",
        "excerpt": "When does a company in the UAE, Oman or Qatar need a custom CRM with real right-to-left Arabic support, and what should be built first? A practical guide.",
        "body": [
          "Many companies in the Gulf rely on global CRM systems, then find that their sales team still works in Excel sheets and WhatsApp groups. The reason is usually not the system itself, but that the company's way of selling doesn't look like the standard pipeline the system was designed for.",
          "## When is an off-the-shelf system enough?",
          "- The sales pipeline is simple: a lead, then a quote, then a deal won or lost.",
          "- The team is small and works mostly in English.",
          "- You need to be up and running within weeks.",
          "## When is a custom CRM worth it?",
          "- The quote is calculated from live data: inventory, distance and specifications.",
          "- The deal doesn't end at the sale: delivery, installation and service are part of the customer record.",
          "- You need special roles such as partners, sales representatives or a customer portal.",
          "- You want a real right-to-left Arabic interface, not an incomplete translation of an English one.",
          "## What do we build first?",
          "- One customer record that every channel reaches: phone, website, WhatsApp and Messenger.",
          "- Quotes built on live data instead of manual lookups.",
          "- Role-based permissions for each employee.",
          "- Simple reports for management: new customers, open deals and overdue deals.",
          "## Arabic from day one",
          "Supporting Arabic doesn't mean translating the text only. It means right-to-left direction on every screen, numbers and dates displayed correctly, and search that understands Arabic names in their different spellings. These must be designed from the start, because adding them later is costly.",
          "## How we work with you",
          "We start with a short discovery session to understand how you sell today, then build one complete flow that your team tries within weeks, and develop it from their feedback. We have built CRM systems for companies in the United States and Iran, and we work in Arabic and English. The first consultation is free."
        ],
        "links": [
          {
            "href": "/en/services/crm-development/",
            "label": "Custom CRM development"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          },
          {
            "href": "/en/case-studies/haram-nama/",
            "label": "Haram-Nama case study"
          },
          {
            "href": "/en/contact/",
            "label": "Contact us"
          }
        ]
      },
      "ar": {
        "title": "نظام CRM مخصص للشركات في الخليج: ماذا تحتاج قبل أن تبدأ؟",
        "metaTitle": "نظام CRM مخصص للشركات في الإمارات والخليج: دليل عملي",
        "excerpt": "متى تحتاج شركتك في الإمارات أو عُمان أو قطر إلى نظام CRM مخصص يدعم العربية من اليمين إلى اليسار، وما الذي يجب بناؤه أولًا.",
        "body": [
          "تعتمد شركات كثيرة في الخليج على أنظمة CRM عالمية، ثم تكتشف أن فريق المبيعات ما زال يعمل على جداول Excel ومجموعات واتساب. السبب غالبًا ليس النظام نفسه، بل أن طريقة البيع في الشركة لا تشبه المسار القياسي الذي صُمم له النظام.",
          "## متى يكون النظام الجاهز كافيًا؟",
          "- مسار المبيعات بسيط: عميل محتمل، ثم عرض سعر، ثم صفقة رابحة أو خاسرة.",
          "- الفريق صغير ويتعامل بالإنجليزية في الغالب.",
          "- تحتاج إلى تشغيل سريع خلال أسابيع.",
          "## متى يستحق CRM مخصص؟",
          "- عرض السعر يُحسب من بيانات حية: المخزون والمسافة والمواصفات.",
          "- الصفقة لا تنتهي عند البيع: التوصيل والتركيب والخدمة جزء من سجل العميل.",
          "- تحتاج إلى أدوار خاصة مثل الشركاء أو المندوبين أو بوابة للعملاء.",
          "- تريد واجهة عربية حقيقية من اليمين إلى اليسار، لا ترجمة ناقصة لواجهة إنجليزية.",
          "## ما الذي نبنيه أولًا؟",
          "- سجل عميل واحد تصل إليه كل القنوات: الهاتف والموقع وواتساب وماسنجر.",
          "- عروض أسعار مبنية على البيانات الحية بدل البحث اليدوي.",
          "- صلاحيات حسب الدور لكل موظف.",
          "- تقارير بسيطة للإدارة: العملاء الجدد والصفقات المفتوحة والمتأخرة.",
          "## العربية من اليوم الأول",
          "دعم العربية لا يعني ترجمة النصوص فقط. يعني اتجاهًا من اليمين إلى اليسار في كل شاشة، وأرقامًا وتواريخ تُعرض بشكل صحيح، وبحثًا يفهم الأسماء العربية بأشكال كتابتها المختلفة. هذه أمور يجب تصميمها من البداية، فإضافتها لاحقًا مكلفة.",
          "## كيف نعمل معكم",
          "نبدأ بجلسة اكتشاف قصيرة لفهم طريقة البيع الحالية، ثم نبني مسارًا واحدًا كاملًا يجربه فريقكم خلال أسابيع، ونطوره من ملاحظاتهم. بنينا أنظمة CRM لشركات في الولايات المتحدة وإيران، ونعمل بالعربية والإنجليزية. الاستشارة الأولى مجانية."
        ],
        "links": [
          {
            "href": "/ar/services/crm-development/",
            "label": "تطوير أنظمة CRM مخصصة"
          },
          {
            "href": "/ar/case-studies/usedconex/",
            "label": "دراسة حالة UsedConex"
          },
          {
            "href": "/ar/case-studies/haram-nama/",
            "label": "دراسة حالة حرم‌نما"
          },
          {
            "href": "/ar/contact/",
            "label": "تواصل معنا"
          }
        ]
      }
    }
  },
  {
    "slug": "crm-for-logistics-companies",
    "cover": "/blog/crm-for-logistics-companies.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۰۹/۱۶",
    "copy": {
      "fa": {
        "title": "CRM برای شرکت‌های لجستیک: اول چه چیزی را بسازیم",
        "metaTitle": "CRM برای شرکت‌های لجستیک: اول چه بسازیم؟",
        "excerpt": "تیم فروش شرکت‌های لجستیک به یک CRM عمومی دیگر نیاز ندارد؛ به پیش‌فاکتور، موجودی، تحویل و تماس‌ها در یک جا نیاز دارد. این‌ها را اول بسازید.",
        "body": [
          "یک شرکت لجستیک چیزی می‌فروشد که بعد از بسته شدن معامله هم در حرکت است. قیمت به اندازه، مسافت و موجود بودن بستگی دارد و فروش تا وقتی تحویل انجام نشده تمام نیست. به همین دلیل CRMهای آماده که حول یک مسیر سادهٔ سرنخ و معامله ساخته شده‌اند، اغلب تیم‌های لجستیک را مجبور می‌کنند کار واقعی را در جدول‌های اکسل و یادداشت‌های تلفنی پیش ببرند.",
          "ما ماژول‌های CRM و لجستیک UsedConex، بازار کانتینر حمل‌ونقل در آمریکا، را ساختیم و همین درس‌ها برای شرکت‌های فورواردر، باربری‌ها و فروشندگان تجهیزات هم صدق می‌کند. این‌ها چیزهایی است که پیشنهاد می‌کنیم اول ساخته شوند.",
          "## ۱. یک پروندهٔ مشتری که همهٔ کانال‌ها به آن می‌رسند",
          "سرنخ‌ها از تلفن، فرم‌های سایت، چت و، روزبه‌روز بیشتر، عامل‌های هوش مصنوعی می‌رسند. همهٔ آن‌ها باید روی یک پروندهٔ مشتری بنشینند، همراه با تاریخچهٔ گفتگو. اگر کارشناس فروش برای جواب دادن به «به این مشتری چه قولی دادیم؟» مجبور باشد سه ابزار را بگردد، CRM از همان اول شکست خورده است.",
          "## ۲. پیش‌فاکتورهایی که از داده‌های زنده ساخته می‌شوند",
          "در لجستیک قیمت یک محاسبه است: کالا یا خدمت، مسافت، بازهٔ تحویل و موجودی. صفحهٔ پیش‌فاکتور را به این داده‌ها وصل کنید، نه اینکه از کارشناس‌ها بخواهید دستی پیدایشان کنند. پیش‌فاکتورهای سریع و یکدست معامله می‌برند و بعداً هم نشان می‌دهند کدام پیش‌فاکتورها به فروش رسیدند.",
          "## ۳. موجودی و ظرفیت کنار معامله",
          "کارشناس فروش نباید چیزی را بفروشد که موجود نیست. نمایش موجودی یا ظرفیت به تفکیک محل، درون نمای معامله، جلوی پرهزینه‌ترین نوع اشتباه را می‌گیرد: قولی که تیم عملیات نمی‌تواند به آن عمل کند.",
          "## ۴. تحویل به‌عنوان بخشی از مسیر فروش",
          "مسیر فروش را از «برنده» جلوتر ببرید. زمان‌بندی‌شده، اعزام‌شده، تحویل‌شده و فاکتورشده هم مرحله‌های فروش‌اند، چون همان‌جاست که مشتری شکایت می‌کند، لغو می‌کند یا دوباره برمی‌گردد. نمای لجستیکی که فروش و عملیات هر دو ببینند، بیشتر تماس‌های «سفارشم کجاست؟» را حذف می‌کند.",
          "## ۵. تماس و پیامک درون CRM",
          "تلفن هنوز کانال اصلی فروش در لجستیک است. تماس با یک کلیک، ثبت خودکار تماس‌ها و ارسال پیامک از پروندهٔ مشتری، وقت کارشناس‌ها را آزاد می‌کند و دادهٔ واقعی به مدیران می‌دهد. اگر از RingCentral استفاده می‌کنید، APIهای آن این اتصال را ساده می‌کنند. راهنمای اتصال RingCentral به CRM ما جزئیات را توضیح می‌دهد.",
          "## ۶. نقش‌هایی که با روش کار شرکت جور باشند",
          "کارشناسان فروش، مسئولان اعزام، مدیران و شرکا به نماها و دسترسی‌های متفاوتی نیاز دارند. نقش‌ها را زود طراحی کنید: اضافه کردنشان به یک سیستم در حال کار، کند و پرریسک است.",
          "## چه چیزهایی را برای بعد بگذاریم",
          "پیش‌بینی پیشرفته، قواعد پیچیدهٔ پورسانت و سازنده‌های گزارش سفارشی ارزشمندند، اما به دادهٔ تمیز از مرحله‌های بالا وابسته‌اند. اول جریان اصلی را تحویل دهید، آن را جلوی تیم بگذارید و بگذارید استفادهٔ واقعی تعیین کند قدم بعدی چیست.",
          "## بسازیم یا بخریم؟",
          "اگر روال شما با یک مسیر فروش استاندارد جور است، یک CRM آمادهٔ پیکربندی‌شده ارزان‌تر است. اگر پیش‌فاکتور، موجودی و تحویل مزیت رقابتی شماست، یک CRM اختصاصی، یا یک لایهٔ اختصاصی روی یک CRM موجود، معمولاً هزینه‌اش را جبران می‌کند. خوشحال می‌شویم روال کارتان را ببینیم و صادقانه بگوییم در کدام دسته‌اید."
        ],
        "links": [
          {
            "href": "/fa/services/crm-development/",
            "label": "توسعهٔ CRM اختصاصی"
          },
          {
            "href": "/fa/case-studies/usedconex/",
            "label": "نمونه‌کار UsedConex"
          },
          {
            "href": "/fa/blog/ringcentral-crm-integration/",
            "label": "راهنمای اتصال RingCentral به CRM"
          }
        ]
      },
      "en": {
        "title": "CRM for logistics companies: what to build first",
        "metaTitle": "CRM for Logistics Companies: What to Build First",
        "excerpt": "Logistics sales teams don't need another generic CRM. They need quotes, inventory, deliveries and calls in one place. Here is what to build first.",
        "body": [
          "A logistics company sells something that keeps moving after the deal closes. The quote depends on size, distance and availability, and the sale isn't finished until the delivery is. That is why off-the-shelf CRMs, built around a simple pipeline of leads and deals, often leave logistics teams running the real work in spreadsheets and phone notes.",
          "We built the CRM and logistics modules for UsedConex, a US shipping container marketplace, and the same lessons apply to freight forwarders, moving companies and equipment dealers. Here is what we recommend building first.",
          "## 1. One customer record, fed by every channel",
          "Leads arrive by phone, web forms, chat and, more and more, AI agents. Every one of them should land on the same customer record, with the conversation history attached. If a rep has to check three tools to answer \"what did we promise this customer?\", the CRM has already failed.",
          "## 2. Quotes built from live data",
          "In logistics, price is a calculation: product or service, distance, delivery window and stock. Connect the quote screen to that data instead of asking reps to look it up. Fast, consistent quotes win deals, and they let you see later which quotes converted.",
          "## 3. Inventory and availability next to the deal",
          "A rep shouldn't sell what isn't available. Showing stock or capacity by location inside the deal view prevents the most expensive kind of mistake: a promise the operations team can't keep.",
          "## 4. Delivery as part of the pipeline",
          "Extend the pipeline past \"won\". Scheduled, dispatched, delivered and invoiced are sales stages too, because that is where customers complain, cancel or come back. A logistics view that sales and operations both see removes most \"where is my order?\" calls.",
          "## 5. Calls and SMS inside the CRM",
          "Phone is still the main sales channel in logistics. Click-to-call, automatic call logging and SMS from the customer record save reps time and give managers real data. If you use RingCentral, its APIs make this integration straightforward. Our RingCentral CRM integration guide covers the details.",
          "## 6. Roles that match how the company works",
          "Sales reps, dispatchers, managers and partners need different views and permissions. Design roles early: retrofitting them into a live system is slow and risky.",
          "## What to leave for later",
          "Advanced forecasting, complex commission rules and custom report builders are valuable, but they depend on clean data from the steps above. Ship the core flow first, put it in front of the team, and let real use decide what comes next.",
          "## Build or buy?",
          "If your process fits a standard pipeline, a configured off-the-shelf CRM is cheaper. If your quotes, inventory and deliveries are your competitive edge, a custom CRM, or a custom layer on top of an existing one, usually pays for itself. We are happy to look at your process and tell you honestly which side you are on."
        ],
        "links": [
          {
            "href": "/en/services/crm-development/",
            "label": "Custom CRM development"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          },
          {
            "href": "/en/blog/ringcentral-crm-integration/",
            "label": "RingCentral CRM integration guide"
          }
        ]
      },
      "ar": {
        "title": "نظام CRM لشركات الخدمات اللوجستية: ماذا تبني أولًا",
        "metaTitle": "نظام CRM لشركات اللوجستيات: ماذا تبني أولًا؟",
        "excerpt": "لا تحتاج فرق مبيعات اللوجستيات إلى نظام CRM عام آخر، بل إلى عروض الأسعار والمخزون والتسليم والمكالمات في مكان واحد. إليك ما يجب بناؤه أولًا.",
        "body": [
          "تبيع شركة الخدمات اللوجستية شيئًا يظل في حركة بعد إغلاق الصفقة. يعتمد السعر على الحجم والمسافة والتوفر، ولا يكتمل البيع حتى يكتمل التسليم. لهذا كثيرًا ما تترك أنظمة CRM الجاهزة، المبنية حول مسار بسيط من العملاء المحتملين والصفقات، فرق اللوجستيات تدير العمل الحقيقي في جداول البيانات وملاحظات الهاتف.",
          "بنينا وحدات CRM واللوجستيات لـ UsedConex، وهي سوق أمريكية لحاويات الشحن، وتنطبق الدروس نفسها على شركات الشحن وشركات النقل وتجار المعدات. إليك ما نوصي ببنائه أولًا.",
          "## 1. سجل عميل واحد تغذيه كل القنوات",
          "يصل العملاء المحتملون عبر الهاتف ونماذج الموقع والدردشة، وبشكل متزايد عبر وكلاء الذكاء الاصطناعي. يجب أن يصل كل واحد منهم إلى سجل العميل نفسه مع سجل المحادثة. إذا اضطر مندوب المبيعات إلى فتح ثلاث أدوات ليجيب عن سؤال «بماذا وعدنا هذا العميل؟»، فقد فشل نظام CRM بالفعل.",
          "## 2. عروض أسعار مبنية على بيانات حية",
          "في اللوجستيات السعر عملية حسابية: المنتج أو الخدمة، والمسافة، ونافذة التسليم، والمخزون. اربط شاشة عرض السعر بهذه البيانات بدل أن تطلب من المندوبين البحث عنها. عروض الأسعار السريعة والمتسقة تكسب الصفقات، وتتيح لك لاحقًا معرفة العروض التي تحولت إلى مبيعات.",
          "## 3. المخزون والتوفر بجانب الصفقة",
          "لا ينبغي للمندوب أن يبيع ما ليس متاحًا. عرض المخزون أو السعة حسب الموقع داخل شاشة الصفقة يمنع أغلى أنواع الأخطاء: وعدًا لا يستطيع فريق التشغيل الوفاء به.",
          "## 4. التسليم جزء من مسار المبيعات",
          "مدّ مسار المبيعات إلى ما بعد «رابحة». المجدولة والمُرسلة والمسلّمة والمفوترة مراحل بيع أيضًا، لأنها المواضع التي يشتكي فيها العملاء أو يلغون أو يعودون. شاشة لوجستية يراها فريقا المبيعات والتشغيل معًا تزيل معظم مكالمات «أين طلبي؟».",
          "## 5. المكالمات والرسائل النصية داخل CRM",
          "ما زال الهاتف قناة البيع الرئيسية في اللوجستيات. الاتصال بنقرة، وتسجيل المكالمات تلقائيًا، وإرسال الرسائل النصية من سجل العميل توفّر وقت المندوبين وتمنح المديرين بيانات حقيقية. إذا كنت تستخدم RingCentral، فواجهاتها البرمجية تجعل هذا التكامل مباشرًا. يشرح دليلنا لتكامل RingCentral مع CRM التفاصيل.",
          "## 6. أدوار تطابق طريقة عمل الشركة",
          "يحتاج مندوبو المبيعات ومنسقو الإرسال والمديرون والشركاء إلى شاشات وصلاحيات مختلفة. صمّم الأدوار مبكرًا: إضافتها إلى نظام يعمل بالفعل بطيئة ومحفوفة بالمخاطر.",
          "## ما الذي تؤجله",
          "التنبؤ المتقدم وقواعد العمولات المعقدة وأدوات بناء التقارير المخصصة مفيدة، لكنها تعتمد على بيانات نظيفة من الخطوات السابقة. أطلق المسار الأساسي أولًا، وضعه أمام الفريق، ودع الاستخدام الحقيقي يحدد الخطوة التالية.",
          "## تبني أم تشتري؟",
          "إذا كانت عمليتك تناسب مسار بيع قياسيًا، فنظام CRM جاهز ومهيأ أرخص. وإذا كانت عروض الأسعار والمخزون والتسليم ميزتك التنافسية، فإن نظام CRM مخصصًا، أو طبقة مخصصة فوق نظام قائم، يغطي تكلفته عادةً. يسعدنا أن ننظر في طريقة عملك ونخبرك بصراحة في أي جانب أنت."
        ],
        "links": [
          {
            "href": "/ar/services/crm-development/",
            "label": "تطوير أنظمة CRM مخصصة"
          },
          {
            "href": "/ar/case-studies/usedconex/",
            "label": "دراسة حالة UsedConex"
          },
          {
            "href": "/ar/blog/ringcentral-crm-integration/",
            "label": "دليل تكامل RingCentral مع CRM"
          }
        ]
      }
    }
  },
  {
    "slug": "ringcentral-crm-integration",
    "cover": "/blog/ringcentral-crm-integration.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۰۹/۱۶",
    "copy": {
      "fa": {
        "title": "اتصال RingCentral به CRM: راهنمای عملی برای CRMهای اختصاصی",
        "metaTitle": "اتصال RingCentral به CRM اختصاصی: راهنمای عملی",
        "excerpt": "چطور RingCentral را به یک CRM اختصاصی وصل کنیم: تماس با یک کلیک، ثبت خودکار تماس‌ها، پیامک و ضبط مکالمه، و دام‌هایی که باید از قبل برایشان برنامه داشت.",
        "body": [
          "RingCentral برای CRMهای بزرگ اتصال‌های آماده دارد. اگر شرکت شما یک CRM اختصاصی یا به‌شدت سفارشی‌شده دارد، باید خودتان آن را از طریق APIهای پلتفرم RingCentral وصل کنید. ما این کار را برای یک تیم فروش در آمریکا انجام داده‌ایم و این راهنما توضیح می‌دهد چه چیزی بسازید، به چه ترتیبی و معمولاً کجا کار خراب می‌شود.",
          "## اتصال باید چه کارهایی انجام دهد",
          "- تماس با یک کلیک از هر شماره تلفنی در CRM.",
          "- نمایش پروندهٔ مشتریِ تماس‌گیرنده هنگام دریافت تماس.",
          "- ثبت خودکار هر تماس روی پروندهٔ درست: جهت، مدت، نتیجه و کارشناسی که جواب داده است.",
          "- ارسال و دریافت پیامک از پروندهٔ مشتری و نگه داشتن رشتهٔ پیام‌ها همان‌جا.",
          "- پیوند فایل‌های ضبط مکالمه به پرونده، برای کارشناسان و مدیرانی که دسترسی لازم را دارند.",
          "## دو روش ساخت",
          "سریع‌ترین راه، ویجت تلفن قابل جاسازی RingCentral درون CRM شماست. این ویجت یک شماره‌گیر آشنا در مرورگر به کارشناس‌ها می‌دهد و کد شما به رویدادهایش گوش می‌دهد تا پرونده‌ها را باز کند و گزارش تماس‌ها را ذخیره کند. راه دوم یک اتصال سمت سرور است: بک‌اند شما با REST API صحبت می‌کند، از طریق وب‌هوک‌ها رویدادهای تماس و پیام را دریافت می‌کند و آن‌ها را در پایگاه داده می‌نویسد. بیشتر تیم‌ها در نهایت از هر دو استفاده می‌کنند: ویجت برای کارشناس‌ها و سرور برای ثبت و گزارش‌گیری مطمئن.",
          "## احراز هویت",
          "اپلیکیشن‌های سمت سرور معمولاً با روش JWT احراز هویت می‌کنند که به یک سرویس بک‌اند اجازه می‌دهد بدون اینکه کاربر هر بار وارد شود، متصل شود. اطلاعات ورود را در یک مخزن اسرار نگه دارید، هرگز در فرانت‌اند، و به اپلیکیشن فقط دسترسی‌هایی را بدهید که لازم دارد.",
          "## تطبیق تماس‌ها با مشتریان",
          "شماره‌های تلفن نامرتب‌اند. آن‌ها را در یک قالب ذخیره کنید (E.164، مثل +15551234567) و هر شماره‌ای را که دریافت می‌کنید پیش از جست‌وجو به همان شکل یکدست کنید. تصمیم بگیرید وقتی یک شماره با دو پرونده تطبیق می‌کند یا با هیچ پرونده‌ای، چه اتفاقی بیفتد: ما برای شماره‌های ناشناس یک سرنخ می‌سازیم و تأیید موارد تکراری را از کارشناس می‌خواهیم.",
          "## دام‌هایی که باید برایشان برنامه داشت",
          "- اشتراک‌های وب‌هوک منقضی می‌شوند. آن‌ها را طبق برنامه تمدید کنید و اگر تمدید شکست خورد به کسی هشدار بدهید، وگرنه ثبت تماس‌ها بی‌صدا متوقف می‌شود.",
          "- رویدادها ممکن است دو بار یا خارج از ترتیب برسند. پردازشگر را idempotent بسازید، با کلید شناسهٔ تماس یا پیام.",
          "- محدودیت نرخ API اعمال می‌شود. کارهای حجیم مثل وارد کردن تاریخچهٔ تماس‌ها را در صف بگذارید، نه اینکه همه را یک‌جا بفرستید.",
          "- فایل‌های ضبط مکالمه حساس‌اند. قواعد رضایت را برای ایالت‌ها و کشورهایی که با آن‌ها تماس می‌گیرید بررسی کنید و محدود کنید چه کسانی بتوانند آن‌ها را پخش کنند.",
          "## کجا نتیجه می‌دهد",
          "وقتی تماس‌ها و پیام‌ها روی پروندهٔ مشتری باشند، مدیران به‌جای اعدادی که خود افراد گزارش می‌کنند، فعالیت واقعی را می‌بینند و کارشناس‌ها دیگر بین ابزارها جابه‌جا نمی‌شوند. این کار تاریخچه‌ای را هم که یک عامل فروش هوش مصنوعی یا یک مدل امتیازدهی لازم دارد فراهم می‌کند. در یک کسب‌وکار لجستیک یا فروش‌محور، این اتصال اغلب سریع‌ترین بازگشت سرمایه را دارد."
        ],
        "links": [
          {
            "href": "/fa/services/crm-development/",
            "label": "توسعهٔ CRM اختصاصی"
          },
          {
            "href": "/fa/blog/crm-for-logistics-companies/",
            "label": "CRM برای شرکت‌های لجستیک"
          },
          {
            "href": "/fa/case-studies/usedconex/",
            "label": "نمونه‌کار UsedConex"
          }
        ]
      },
      "en": {
        "title": "RingCentral CRM integration: a practical guide for custom CRMs",
        "metaTitle": "RingCentral CRM Integration: A Practical Guide for Custom CRMs",
        "excerpt": "How to connect RingCentral to a custom CRM: click-to-call, automatic call logs, SMS and recordings, and the pitfalls to plan for.",
        "body": [
          "RingCentral ships ready-made integrations for the big CRMs. If your company runs a custom CRM, or a heavily customized one, you connect it yourself through the RingCentral platform APIs. We have done this for a US sales team, and this guide covers what to build, in what order, and what tends to go wrong.",
          "## What the integration should do",
          "- Click-to-call from any phone number in the CRM.",
          "- Show the caller's customer record when a call comes in.",
          "- Log every call automatically on the right record: direction, duration, result and the rep who took it.",
          "- Send and receive SMS from the customer record, and keep the thread there.",
          "- Link call recordings to the record, for reps and managers with the right permission.",
          "## Two ways to build it",
          "The quickest route is RingCentral's embeddable phone widget inside your CRM. It gives reps a familiar dialer in the browser, and your code listens to its events to open records and save call logs. The second route is a server-side integration: your backend talks to the REST API, subscribes to call and message events through webhooks, and writes them to the database. Most teams end up with both, the widget for reps and the server for reliable logging and reporting.",
          "## Authentication",
          "Server-side apps usually authenticate with the JWT flow, which lets a backend service connect without a user signing in each time. Keep the credentials in a secret store, never in the front end, and give the app only the permissions it needs.",
          "## Matching calls to customers",
          "Phone numbers are messy. Store them in one format (E.164, such as +15551234567) and normalize every number you receive the same way before you search. Decide what happens when a number matches two records, or none: we create a lead for unknown numbers and ask the rep to confirm duplicates.",
          "## Pitfalls to plan for",
          "- Webhook subscriptions expire. Renew them on a schedule and alert someone when renewal fails, or logging silently stops.",
          "- Events can arrive twice or out of order. Make the handler idempotent, keyed on the call or message id.",
          "- API rate limits apply. Queue bulk jobs such as importing call history instead of firing them all at once.",
          "- Recordings are sensitive. Check consent rules for the states and countries you call, and restrict who can play them.",
          "## Where it pays off",
          "Once calls and messages live on the customer record, managers see real activity instead of self-reported numbers, and reps stop switching between tools. It also gives an AI sales agent or a scoring model the history it needs. In a logistics or sales-heavy business, this is often the integration with the fastest payback."
        ],
        "links": [
          {
            "href": "/en/services/crm-development/",
            "label": "Custom CRM development"
          },
          {
            "href": "/en/blog/crm-for-logistics-companies/",
            "label": "CRM for logistics companies"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          }
        ]
      },
      "ar": {
        "title": "تكامل RingCentral مع CRM: دليل عملي لأنظمة CRM المخصصة",
        "metaTitle": "تكامل RingCentral مع CRM مخصص: دليل عملي",
        "excerpt": "كيف تربط RingCentral بنظام CRM مخصص: الاتصال بنقرة، وتسجيل المكالمات تلقائيًا، والرسائل النصية والتسجيلات، والمشكلات التي يجب التخطيط لها مسبقًا.",
        "body": [
          "توفر RingCentral تكاملات جاهزة لأنظمة CRM الكبيرة. أما إذا كانت شركتك تستخدم نظام CRM مخصصًا أو معدّلًا بدرجة كبيرة، فعليك ربطه بنفسك عبر واجهات RingCentral البرمجية. قمنا بذلك لفريق مبيعات في الولايات المتحدة، ويشرح هذا الدليل ما الذي تبنيه، وبأي ترتيب، وأين تحدث المشكلات عادةً.",
          "## ما الذي يجب أن يفعله التكامل",
          "- الاتصال بنقرة من أي رقم هاتف في CRM.",
          "- عرض سجل العميل المتصل عند ورود المكالمة.",
          "- تسجيل كل مكالمة تلقائيًا في السجل الصحيح: الاتجاه والمدة والنتيجة والمندوب الذي تلقاها.",
          "- إرسال الرسائل النصية واستقبالها من سجل العميل والاحتفاظ بسلسلة الرسائل هناك.",
          "- ربط تسجيلات المكالمات بالسجل، للمندوبين والمديرين الذين يملكون الصلاحية المناسبة.",
          "## طريقتان للبناء",
          "أسرع طريق هو أداة الهاتف القابلة للتضمين من RingCentral داخل نظام CRM. تمنح المندوبين لوحة اتصال مألوفة في المتصفح، ويستمع الكود لديك إلى أحداثها لفتح السجلات وحفظ سجلات المكالمات. والطريق الثاني تكامل من جهة الخادم: يتواصل الخادم لديك مع REST API، ويشترك في أحداث المكالمات والرسائل عبر webhooks، ويكتبها في قاعدة البيانات. ينتهي الأمر بمعظم الفرق إلى استخدام الاثنين: الأداة للمندوبين، والخادم للتسجيل والتقارير الموثوقة.",
          "## المصادقة",
          "تستخدم التطبيقات من جهة الخادم عادةً مسار JWT، الذي يتيح لخدمة خلفية الاتصال دون أن يسجّل المستخدم دخوله كل مرة. احفظ بيانات الاعتماد في مخزن أسرار، وليس في الواجهة الأمامية أبدًا، وامنح التطبيق الصلاحيات التي يحتاجها فقط.",
          "## مطابقة المكالمات مع العملاء",
          "أرقام الهواتف غير منتظمة. خزّنها بتنسيق واحد (E.164، مثل +15551234567) وحوّل كل رقم تستقبله إلى التنسيق نفسه قبل البحث. قرّر ما يحدث عندما يطابق الرقم سجلين أو لا يطابق أي سجل: نحن ننشئ عميلًا محتملًا للأرقام المجهولة ونطلب من المندوب تأكيد السجلات المكررة.",
          "## مشكلات يجب التخطيط لها",
          "- اشتراكات webhook تنتهي صلاحيتها. جدّدها وفق جدول زمني ونبّه شخصًا عند فشل التجديد، وإلا توقف التسجيل بصمت.",
          "- قد تصل الأحداث مرتين أو بغير ترتيب. اجعل المعالج idempotent بالاعتماد على معرّف المكالمة أو الرسالة.",
          "- تنطبق حدود معدل الطلبات على الواجهة البرمجية. ضع المهام الكبيرة مثل استيراد سجل المكالمات في طابور بدل إرسالها دفعة واحدة.",
          "- التسجيلات حساسة. راجع قواعد الموافقة في الولايات والدول التي تتصل بها، وقيّد من يستطيع تشغيلها.",
          "## أين يؤتي ثماره",
          "عندما تكون المكالمات والرسائل في سجل العميل، يرى المديرون النشاط الحقيقي بدل الأرقام التي يبلّغ عنها الموظفون بأنفسهم، ويتوقف المندوبون عن التنقل بين الأدوات. ويمنح ذلك أيضًا وكيل المبيعات بالذكاء الاصطناعي أو نموذج التقييم السجل الذي يحتاجه. في الأعمال اللوجستية أو المعتمدة على المبيعات، يكون هذا غالبًا التكامل الأسرع في استرداد تكلفته."
        ],
        "links": [
          {
            "href": "/ar/services/crm-development/",
            "label": "تطوير أنظمة CRM مخصصة"
          },
          {
            "href": "/ar/blog/crm-for-logistics-companies/",
            "label": "نظام CRM لشركات الخدمات اللوجستية"
          },
          {
            "href": "/ar/case-studies/usedconex/",
            "label": "دراسة حالة UsedConex"
          }
        ]
      }
    }
  },
  {
    "slug": "when-to-hire-a-product-management-consultant",
    "cover": "/blog/when-to-hire-a-product-management-consultant.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۰۹/۱۶",
    "copy": {
      "fa": {
        "title": "کی به مشاور مدیریت محصول نیاز دارید",
        "metaTitle": "کی مشاور مدیریت محصول بگیریم (و چه به دست می‌آوریم)",
        "excerpt": "مشاور مدیریت محصول وقتی ارزشش را دارد که تیم سرش شلوغ است اما محصول جلو نمی‌رود. پنج نشانه‌ای که باید جدی بگیرید، و آنچه یک همکاری خوب تحویل می‌دهد.",
        "body": [
          "بسیاری از شرکت‌ها برنامه‌نویسان توانا و بازار روشنی دارند، اما محصولشان مدام درجا می‌زند. انتشارها عقب می‌افتند، اولویت‌ها هر هفته عوض می‌شوند و کسی نمی‌تواند بگوید کدام قابلیت‌ها واقعاً برای مشتری مهم‌اند. اغلب حلقهٔ گمشده مهندس بیشتر نیست؛ مدیریت محصول است: کسی که هدف‌های کسب‌وکار را به تصمیم‌های روشنی تبدیل کند که تیم بتواند بسازد.",
          "## پنج نشانه که به کمک بیرونی در محصول نیاز دارید",
          "- نقشهٔ راه فهرست آرزوهاست. همه چیز مهم است، پس هیچ چیز مهم نیست.",
          "- برنامه‌نویسان منتظر جواب می‌مانند. نیازمندی‌ها دیر می‌رسند، مدام تغییر می‌کنند یا با هم تناقض دارند.",
          "- به‌جای بهبود دادن، از نو می‌سازید. بازطراحی یا بازنویسی مطرح است و کسی نمی‌تواند بگوید نسخهٔ قبلی چرا شکست خورد.",
          "- تیم فروش قابلیت‌هایی را وعده می‌دهد که تیم هرگز برنامه‌اش را نداشته است.",
          "- در آستانهٔ شروع یک پروژهٔ بزرگ هستید، مثل یک CRM جدید یا یک اپلیکیشن موبایل، و پیش از تعهد بودجه باید دامنه‌اش مشخص شود.",
          "## یک مشاور در عمل چه کار می‌کند",
          "یک مشاور خوب مدیریت محصول یک فایل اسلاید تحویلتان نمی‌دهد که بعد برود. در هفته‌های اول با کاربران و ذی‌نفعان صحبت می‌کند، نحوهٔ استفادهٔ امروز از محصول را ترسیم می‌کند و دربارهٔ مسئله‌ای که ارزش حل کردن دارد به توافق می‌رسد. بعد آن را به چیزی تبدیل می‌کند که تیم بتواند بر اساسش عمل کند: نقشهٔ راه اولویت‌بندی‌شده، مشخصات روشن با هدف‌ها، غیرهدف‌ها و معیارهای پذیرش، و برنامهٔ انتشار.",
          "## از این همکاری چه انتظاری داشته باشید",
          "- یک هدف محصول مکتوب و یک معیار موفقیت که مدیران بر سر آن توافق دارند.",
          "- نقشهٔ راهی که بر اساس ارزش و هزینه رتبه‌بندی شده، همراه با چیزهایی که آگاهانه کنار گذاشته شده‌اند.",
          "- مشخصاتی که برنامه‌نویسان بتوانند بدون توضیح روزانه از رویش بسازند.",
          "- یک ریتم کاری: برنامه‌ریزی، بازبینی و انتشار که تیم بتواند بعد از رفتن مشاور هم ادامه‌اش بدهد.",
          "## مدیر محصول موقت یا مشاور؟",
          "اگر مدیر محصول ندارید، یک مدیر موقت می‌تواند چند ماه کار را مستقیم پیش ببرد تا استخدام کنید. اگر دارید، یک مشاور می‌تواند هفته‌ای چند ساعت او را راهنمایی کند و تصمیم‌های کلیدی را بازبینی کند. هر دو باید تیم را قوی‌تر کنند، نه وابسته.",
          "## روش کار ما",
          "در پارسیان آی‌تی، مدیریت محصول کنار مهندسی قرار دارد. ما محصولاتی مثل بازطراحی CRM در UsedConex را از مرحلهٔ شناخت تا انتشار هدایت کرده‌ایم، پس توصیه‌هایمان با درکی از هزینهٔ ساختن همراه است. اگر محصولتان گیر کرده است، یک همکاری کوتاه شناخت معمولاً سریع‌ترین راه برای فهمیدن دلیلش است."
        ],
        "links": [
          {
            "href": "/fa/services/product-management-consulting/",
            "label": "مشاورهٔ مدیریت محصول"
          },
          {
            "href": "/fa/blog/writing-a-useful-product-spec/",
            "label": "یک سند مشخصات محصول مفید چه چیزهایی دارد؟"
          },
          {
            "href": "/fa/blog/why-software-projects-fail/",
            "label": "چرا پروژه‌های نرم‌افزاری شکست می‌خورند؟"
          }
        ]
      },
      "en": {
        "title": "When to hire a product management consultant",
        "metaTitle": "When to Hire a Product Management Consultant (and What You Get)",
        "excerpt": "A product management consultant is worth it when the team is busy but the product isn't moving. Five signs, and what a good engagement delivers.",
        "body": [
          "Many companies have capable developers and a clear market, yet their product keeps stalling. Releases slip, priorities change every week and nobody can say which features actually matter to customers. Often the missing piece isn't more engineers. It is product management: someone who turns business goals into clear decisions the team can build.",
          "## Five signs you need outside product help",
          "- The roadmap is a wish list. Everything is important, so nothing is.",
          "- Developers wait for answers. Requirements arrive late, change often or contradict each other.",
          "- You are rebuilding instead of improving. A redesign or a rewrite is on the table and nobody can say why the last version failed.",
          "- Sales promises features the team never planned.",
          "- You are about to start a large project, such as a new CRM or a mobile app, and need it scoped before you commit budget.",
          "## What a consultant actually does",
          "A good product management consultant doesn't hand you a slide deck and leave. In the first weeks they talk to users and stakeholders, map how the product is used today, and agree on the problem worth solving. Then they turn it into something the team can act on: a prioritized roadmap, clear specs with goals, non-goals and acceptance criteria, and a release plan.",
          "## What to expect from the engagement",
          "- A written product goal and success measure that the leadership agrees on.",
          "- A roadmap ranked by value and effort, with what is deliberately left out.",
          "- Specs the developers can build from without daily clarification.",
          "- A working rhythm: planning, review and release that the team can keep after the consultant leaves.",
          "## Interim product manager or advisor?",
          "If you have no product manager, an interim one can run the work hands-on for a few months while you hire. If you already have one, an advisor can coach them and review key decisions a few hours a week. Both should leave the team stronger, not dependent.",
          "## How we work",
          "At Parsian IT, product management sits next to engineering. We have led products such as the UsedConex CRM redesign from discovery to release, so our advice comes with an understanding of what it costs to build. If your product is stuck, a short discovery engagement is usually the fastest way to find out why."
        ],
        "links": [
          {
            "href": "/en/services/product-management-consulting/",
            "label": "Product management consulting"
          },
          {
            "href": "/en/blog/writing-a-useful-product-spec/",
            "label": "What should a useful product spec contain?"
          },
          {
            "href": "/en/blog/why-software-projects-fail/",
            "label": "Why do software projects fail?"
          }
        ]
      },
      "ar": {
        "title": "متى تحتاج إلى مستشار إدارة منتجات",
        "metaTitle": "متى تستعين بمستشار إدارة منتجات (وما الذي تحصل عليه)",
        "excerpt": "يستحق مستشار إدارة المنتجات تكلفته عندما يكون الفريق مشغولًا لكن المنتج لا يتقدم. خمس علامات تستحق الانتباه، وما الذي يقدمه التعاون الجيد فعلًا.",
        "body": [
          "لدى شركات كثيرة مطورون أكفاء وسوق واضحة، ومع ذلك يتعثر منتجها باستمرار. تتأخر الإصدارات، وتتغير الأولويات كل أسبوع، ولا يستطيع أحد أن يقول أي الميزات تهم العملاء فعلًا. غالبًا ليست القطعة الناقصة مزيدًا من المهندسين، بل إدارة المنتج: شخص يحوّل أهداف العمل إلى قرارات واضحة يستطيع الفريق بناءها.",
          "## خمس علامات على أنك تحتاج إلى مساعدة خارجية في المنتج",
          "- خارطة الطريق قائمة أمنيات. كل شيء مهم، لذلك لا شيء مهم.",
          "- المطورون ينتظرون الإجابات. تصل المتطلبات متأخرة، أو تتغير كثيرًا، أو يناقض بعضها بعضًا.",
          "- تعيد البناء بدل التحسين. إعادة التصميم أو إعادة الكتابة مطروحة، ولا أحد يستطيع أن يقول لماذا فشلت النسخة السابقة.",
          "- يعد فريق المبيعات بميزات لم يخطط لها الفريق قط.",
          "- أنت على وشك بدء مشروع كبير، مثل نظام CRM جديد أو تطبيق جوال، وتحتاج إلى تحديد نطاقه قبل الالتزام بالميزانية.",
          "## ما الذي يفعله المستشار فعلًا",
          "المستشار الجيد في إدارة المنتجات لا يسلّمك عرضًا تقديميًا ثم يغادر. في الأسابيع الأولى يتحدث مع المستخدمين وأصحاب المصلحة، ويرسم طريقة استخدام المنتج اليوم، ويتفق على المشكلة التي تستحق الحل. ثم يحوّلها إلى ما يستطيع الفريق العمل عليه: خارطة طريق مرتبة حسب الأولوية، ومواصفات واضحة بالأهداف وما ليس من الأهداف ومعايير القبول، وخطة إصدار.",
          "## ما الذي تتوقعه من التعاون",
          "- هدف مكتوب للمنتج ومقياس نجاح تتفق عليه الإدارة.",
          "- خارطة طريق مرتبة حسب القيمة والجهد، مع ما تُرك جانبًا عن قصد.",
          "- مواصفات يستطيع المطورون البناء عليها دون توضيح يومي.",
          "- إيقاع عمل: تخطيط ومراجعة وإصدار يستطيع الفريق الحفاظ عليه بعد مغادرة المستشار.",
          "## مدير منتج مؤقت أم مستشار؟",
          "إذا لم يكن لديك مدير منتج، يستطيع مدير مؤقت أن يدير العمل بنفسه لبضعة أشهر ريثما توظّف. وإذا كان لديك واحد، يستطيع مستشار أن يوجهه ويراجع القرارات الرئيسية بضع ساعات أسبوعيًا. وفي الحالتين يجب أن يصبح الفريق أقوى، لا أكثر اعتمادًا.",
          "## كيف نعمل",
          "في بارسيان آي تي تقف إدارة المنتجات بجانب الهندسة. قدنا منتجات مثل إعادة تصميم نظام CRM لدى UsedConex من مرحلة الاستكشاف حتى الإصدار، لذا تأتي نصيحتنا مع فهم لتكلفة البناء. إذا كان منتجك متعثرًا، فإن تعاونًا استكشافيًا قصيرًا هو عادةً أسرع طريقة لمعرفة السبب."
        ],
        "links": [
          {
            "href": "/ar/services/product-management-consulting/",
            "label": "استشارات إدارة المنتجات"
          },
          {
            "href": "/ar/blog/writing-a-useful-product-spec/",
            "label": "ماذا يجب أن تتضمن مواصفات المنتج المفيدة؟"
          },
          {
            "href": "/ar/blog/why-software-projects-fail/",
            "label": "لماذا تفشل المشاريع البرمجية؟"
          }
        ]
      }
    }
  },
  {
    "slug": "why-software-projects-fail",
    "cover": "/blog/why-software-projects-fail.svg",
    "date": "2026-12-01",
    "faDate": "۱۴۰۵/۰۹/۱۰",
    "copy": {
      "fa": {
        "title": "چرا پروژه‌های نرم‌افزاری شکست می‌خورند؟",
        "excerpt": "بیشتر شکست‌ها از کد نیستند؛ از تعریف نشدن مسئله، تغییر مداوم هدف و نبود یک تصمیم‌گیرند.",
        "body": [
          "وقتی پروژه‌ای شکست می‌خورد، معمولاً اولین توضیح این است که تیم فنی ضعیف بوده است. در تجربه‌ی ما، ریشه‌ی بیشتر این شکست‌ها چیز دیگری است: مسئله‌ای که هیچ‌وقت به‌درستی تعریف نشده، هدفی که هر چند هفته عوض می‌شود و نبود فردی که بتواند درباره‌ی اولویت‌ها تصمیم بگیرد.",
          "## سه علت واقعی",
          "- مسئله تعریف نشده است. تیم امکانات می‌سازد، اما کسی نمی‌تواند در یک جمله بگوید کاربر می‌خواهد چه کاری انجام دهد.",
          "- هدف مدام جابه‌جا می‌شود. هر ایده‌ی تازه به نسخه‌ی فعلی اضافه می‌شود و هیچ چیز کامل منتشر نمی‌شود.",
          "- کسی صاحب تصمیم نیست. وقتی دو نفر از ذی‌نفعان اختلاف دارند، تیم منتظر می‌ماند یا بی‌سروصدا هر دو را می‌سازد.",
          "## سه پرسش پیش از نوشتن کد",
          "قبل از اولین خط کد، برای این سه پرسش جواب مکتوب بگیرید:",
          "- کاربر دقیقاً چه مشکلی را با این محصول حل می‌کند؟",
          "- از کجا می‌فهمیم موفق شده‌ایم؟ یک معیار موفقیت انتخاب کنید.",
          "- چه چیزی عمداً در این نسخه نیست؟",
          "این سه جواب ساده جلوی بیشتر بازنویسی‌ها و کارهای نیمه‌تمام را می‌گیرد. به تیم هم راهی می‌دهد که بدون بحث طولانی به درخواست تازه «نه» بگوید: اگر به مسئله یا معیار موفقیت کمکی نمی‌کند، منتظر می‌ماند.",
          "## صاحب این جواب‌ها کیست؟",
          "یک نفر، معمولاً مدیر محصول یا بنیان‌گذار، باید صاحب این جواب‌ها باشد و وقتی زیر سؤال می‌روند تصمیم بگیرد. مهارت فنی مهم است، اما تیم قوی با هدف متحرک هم شکست می‌خورد؛ در عوض هدف روشن، یک تیم معمولی را اثربخش می‌کند."
        ],
        "links": [
          {
            "href": "/fa/services/product-management-consulting/",
            "label": "مشاوره مدیریت محصول"
          },
          {
            "href": "/fa/blog/writing-a-useful-product-spec/",
            "label": "یک سند محصول مفید چه باید داشته باشد؟"
          }
        ]
      },
      "en": {
        "title": "Why do software projects fail?",
        "metaTitle": "Why Software Projects Fail (and 3 Questions That Prevent It)",
        "excerpt": "Most failures don't start in the code. They start with a problem nobody defined, a goal that keeps moving, and no one who can make the call.",
        "body": [
          "When a software project fails, the first explanation is usually that the technical team was weak. In our experience the root cause is something else: a problem that was never clearly defined, a goal that changes every few weeks, and no single person who can decide on priorities.",
          "## The three real causes",
          "- The problem was never defined. The team builds features, but nobody can say in one sentence what the user is trying to get done.",
          "- The goal keeps moving. Every new idea joins the current release, so nothing ever ships finished.",
          "- Nobody owns the decision. When two stakeholders disagree, the team waits, or quietly builds both.",
          "## Three questions to answer before writing code",
          "Before the first line of code, get written answers to three questions:",
          "- What exact problem does this solve for the user?",
          "- How will we know it worked? Pick one measure of success.",
          "- What is deliberately not in this version?",
          "These three simple answers prevent most rewrites and half-finished work. They also give the team a way to say no to a new request without a long argument: if it doesn't serve the problem or the success measure, it waits.",
          "## Who should own the answers",
          "One person, usually the product manager or the founder, should own these answers and be available to make the call when they are challenged. Technical skill matters, but a strong team with a moving target will still fail. A clear target makes an average team effective."
        ],
        "links": [
          {
            "href": "/en/services/product-management-consulting/",
            "label": "Product management consulting"
          },
          {
            "href": "/en/blog/writing-a-useful-product-spec/",
            "label": "What should a useful product spec contain?"
          }
        ]
      },
      "ar": {
        "title": "لماذا تفشل مشاريع البرمجيات؟",
        "metaTitle": "لماذا تفشل مشاريع البرمجيات؟ وثلاثة أسئلة تمنع ذلك",
        "excerpt": "معظم حالات الفشل لا تبدأ في الكود، بل في مشكلة لم تُعرَّف، وهدف يتغير باستمرار، وغياب من يملك القرار.",
        "body": [
          "عندما يفشل مشروع برمجي، يكون التفسير الأول عادةً أن الفريق التقني كان ضعيفًا. لكن السبب الحقيقي في تجربتنا شيء آخر: مشكلة لم تُعرَّف بوضوح، وهدف يتغير كل بضعة أسابيع، وغياب شخص واحد يستطيع أن يقرر الأولويات.",
          "## الأسباب الثلاثة الحقيقية",
          "- المشكلة لم تُعرَّف: الفريق يبني ميزات، لكن لا أحد يستطيع أن يقول في جملة واحدة ما الذي يحاول المستخدم إنجازه.",
          "- الهدف يتحرك: كل فكرة جديدة تنضم إلى الإصدار الحالي، فلا يكتمل شيء.",
          "- لا أحد يملك القرار: عندما يختلف طرفان، ينتظر الفريق أو يبني الخيارين معًا.",
          "## ثلاثة أسئلة قبل كتابة الكود",
          "قبل السطر الأول من الكود، احصلوا على إجابات مكتوبة لثلاثة أسئلة:",
          "- ما المشكلة المحددة التي يحلها هذا المنتج للمستخدم؟",
          "- كيف سنعرف أنه نجح؟ اختاروا مقياسًا واحدًا للنجاح.",
          "- ما الذي لن يكون في هذا الإصدار عن قصد؟",
          "هذه الإجابات البسيطة تمنع معظم إعادة الكتابة والعمل غير المكتمل، وتمنح الفريق طريقة لرفض الطلبات الجديدة دون جدال طويل: ما لا يخدم المشكلة أو مقياس النجاح ينتظر.",
          "## من يملك هذه الإجابات؟",
          "يجب أن يملكها شخص واحد، غالبًا مدير المنتج أو المؤسس، وأن يكون متاحًا لاتخاذ القرار عند الاعتراض عليها. المهارة التقنية مهمة، لكن الفريق القوي مع هدف متحرك سيفشل أيضًا، بينما الهدف الواضح يجعل الفريق العادي فعّالًا."
        ],
        "links": [
          {
            "href": "/ar/services/product-management-consulting/",
            "label": "استشارات إدارة المنتجات"
          },
          {
            "href": "/ar/blog/writing-a-useful-product-spec/",
            "label": "ماذا يجب أن تتضمن وثيقة المنتج؟"
          }
        ]
      }
    }
  },
  {
    "slug": "ai-agents-in-real-products",
    "cover": "/blog/ai-agents-in-real-products.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۰۹/۲۴",
    "copy": {
      "fa": {
        "title": "عامل‌های هوش مصنوعی در محصولات واقعی",
        "excerpt": "وقتی یک عامل هوشمند را وارد محصول می‌کنید، باید مرز اختیارش، ثبت عملیات و راه بازگشت را از اول طراحی کنید.",
        "body": [
          "عامل هوش مصنوعی فقط یک مدل زبانی نیست که پاسخ می‌دهد؛ گاهی داده‌ها را تغییر می‌دهد، پیام می‌فرستد یا سفارش ثبت می‌کند. به همین دلیل، پیش از افزودن هر قابلیت باید مشخص شود که عامل چه کارهایی را بدون تأیید انسان انجام می‌دهد.",
          "## سه چیزی که از اول باید طراحی شود",
          "- فهرست روشن اقدام‌های مجاز. هر چیزی خارج از این فهرست، دست‌کم در ابتدا، به تأیید انسان نیاز دارد.",
          "- ثبت کامل هر تصمیم: عامل چه دید، چه تصمیمی گرفت و چه کرد.",
          "- راهی ساده برای برگرداندن تغییر. اقدامی که برگشت‌پذیر نیست، نباید خودکار باشد.",
          "## از کار کوچک شروع کنید",
          "به عامل یک کار کوچک بدهید که خوب انجامش دهد، مثل پاسخ به پرسش‌های رایج فروش، و بگذارید تیم گفتگوهایش را مرور کند. بازخورد اپراتورها نشان می‌دهد کجا اشتباه می‌کند و همین بازخورد، مواد نسخه‌ی بعدی است. فقط وقتی گزارش‌ها نشان دادند آماده است، اختیارش را بیشتر کنید.",
          "## عامل خوب، عامل محدود است",
          "مفیدترین عامل‌ها آن‌هایی نیستند که هر کاری می‌کنند؛ آن‌هایی هستند که اشتباهشان راحت دیده می‌شود و ارزان جبران می‌شود. اپراتورها به کنسولی نیاز دارند که گفتگوها را زنده ببینند، هر تصمیم را بررسی کنند و قالب‌های عامل را بدون انتظار برای برنامه‌نویس اصلاح کنند. عامل فروش و کنسول مدیریت UsedConex را همین‌طور ساختیم."
        ],
        "links": [
          {
            "href": "/fa/services/ai-agent-development/",
            "label": "ساخت عامل هوش مصنوعی"
          },
          {
            "href": "/fa/case-studies/usedconex/",
            "label": "نمونه‌کار UsedConex"
          }
        ]
      },
      "en": {
        "title": "AI agents in real products: limits, logs and a way back",
        "metaTitle": "AI Agents in Real Products: Limits, Logs and Undo",
        "excerpt": "When you put an AI agent inside a product, design its authority, its audit trail and its undo path from day one.",
        "body": [
          "An AI agent is not just a language model that answers questions. Sometimes it changes data, sends messages or places orders. That is why, before adding any capability, you need to decide which actions the agent may take without a human's approval.",
          "## Three things to design from the start",
          "- A clear list of allowed actions. Everything not on the list needs a human, at least at first.",
          "- A full log of every decision: what the agent saw, what it decided and what it did.",
          "- A simple way to undo a change. If an action can't be reversed, it shouldn't be automatic.",
          "## Start narrow, then widen",
          "Give the agent a small job it can do well, such as answering standard sales questions, and let people review its conversations. Operator feedback shows where it goes wrong, and that feedback is the material for the next version. Widen its authority only when the logs show it is ready.",
          "## A good agent is a limited agent",
          "The most useful agents are not the ones that can do everything. They are the ones whose mistakes are easy to see and cheap to fix. Operators need a console where they can watch conversations live, inspect a single decision and correct the agent's templates without waiting for a developer. That is how we built the sales agent and admin console for UsedConex."
        ],
        "links": [
          {
            "href": "/en/services/ai-agent-development/",
            "label": "AI agent development"
          },
          {
            "href": "/en/case-studies/usedconex/",
            "label": "UsedConex case study"
          },
          {
            "href": "/en/case-studies/ai-agent-console/",
            "label": "AI Agent Console case study"
          }
        ]
      },
      "ar": {
        "title": "وكلاء الذكاء الاصطناعي في المنتجات الحقيقية",
        "metaTitle": "وكلاء الذكاء الاصطناعي في المنتجات: الحدود والسجل والتراجع",
        "excerpt": "عند إدخال وكيل ذكي إلى منتجك، صمّم حدود صلاحياته وسجل عملياته وطريقة التراجع عنها من اليوم الأول.",
        "body": [
          "وكيل الذكاء الاصطناعي ليس مجرد نموذج لغوي يجيب عن الأسئلة؛ فهو أحيانًا يغيّر البيانات أو يرسل الرسائل أو يسجل الطلبات. لذلك يجب أن تحدد قبل إضافة أي قدرة ما الأفعال التي يُسمح للوكيل بتنفيذها دون موافقة إنسان.",
          "## ثلاثة أمور تُصمَّم من البداية",
          "- قائمة واضحة بالأفعال المسموح بها، وكل ما عداها يحتاج إلى إنسان، على الأقل في البداية.",
          "- سجل كامل لكل قرار: ماذا رأى الوكيل، وماذا قرر، وماذا فعل.",
          "- طريقة بسيطة للتراجع عن أي تغيير. ما لا يمكن التراجع عنه لا ينبغي أن يكون تلقائيًا.",
          "## ابدأ بنطاق ضيق ثم وسّعه",
          "امنح الوكيل مهمة صغيرة يتقنها، مثل الإجابة عن أسئلة المبيعات المعتادة، ودع الفريق يراجع محادثاته. ملاحظات المشغلين تكشف أين يخطئ، وهي مادة الإصدار التالي. لا توسّع صلاحياته إلا عندما تُظهر السجلات أنه جاهز.",
          "## الوكيل الجيد وكيل محدود",
          "أنفع الوكلاء ليسوا من يستطيعون فعل كل شيء، بل من تكون أخطاؤهم سهلة الاكتشاف ورخيصة الإصلاح. يحتاج المشغلون إلى لوحة يراقبون فيها المحادثات مباشرة ويفحصون كل قرار ويعدّلون قوالب الوكيل دون انتظار مطوّر. هكذا بنينا وكيل المبيعات ولوحة الإدارة لمنصة UsedConex."
        ],
        "links": [
          {
            "href": "/ar/services/ai-agent-development/",
            "label": "تطوير وكلاء الذكاء الاصطناعي"
          },
          {
            "href": "/ar/case-studies/usedconex/",
            "label": "دراسة حالة UsedConex"
          }
        ]
      }
    }
  },
  {
    "slug": "mvp-before-the-full-system",
    "cover": "/blog/mvp-before-the-full-system.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۱۰/۰۲",
    "copy": {
      "fa": {
        "title": "نسخه‌ی اولیه‌ی محصول، قبل از سیستم کامل",
        "excerpt": "برای آزمودن یک ایده لازم نیست همه‌چیز ساخته شود؛ یک مسیر کامل و واقعی کافی است.",
        "body": [
          "بسیاری از تیم‌ها سال‌ها روی سیستمی بزرگ کار می‌کنند و هنوز نمی‌دانند کاربر آن را می‌خواهد یا نه. نسخه‌ی اولیه‌ی محصول یعنی ساخت کوچک‌ترین مسیری که یک کار واقعی را از ابتدا تا انتها انجام می‌دهد.",
          "## یک مسیر کامل انتخاب کنید",
          "انتخاب این مسیر مهم است. یک جریان کامل مثل ثبت سفارش یا ارسال درخواست، بهتر از ده صفحه‌ی ناقص است. کاربر نمی‌تواند از روی صفحه‌هایی که به هم وصل نیستند درباره‌ی محصول قضاوت کند، اما می‌تواند بگوید یک مسیر کارا مشکلش را حل می‌کند یا نه.",
          "## «کامل» یعنی چه؟",
          "- یک کاربر واقعی بتواند کار را بدون کمک شروع کند و تمام کند.",
          "- داده ذخیره شود و به دست کسی برسد که باید رویش اقدام کند.",
          "- بتوانید بسنجید مردم واقعاً از آن استفاده می‌کنند یا نه.",
          "## با استفاده‌ی واقعی رشدش دهید",
          "بعد از استفاده‌ی واقعی، همان مسیر را گسترش دهید: قدم بعدی را که مردم می‌خواهند اضافه کنید، جایی را که رها می‌کنند درست کنید و فقط بعد از آن سراغ مسیر دوم بروید. هر افزوده به جای حدس، پشتوانه‌ی شواهد دارد و سیستم کامل را آدم‌هایی شکل می‌دهند که از آن استفاده می‌کنند."
        ],
        "links": [
          {
            "href": "/fa/services/product-management-consulting/",
            "label": "مشاوره مدیریت محصول"
          },
          {
            "href": "/fa/services/web-development/",
            "label": "طراحی سایت و وب‌اپ"
          }
        ]
      },
      "en": {
        "title": "Build the first version before the full system",
        "metaTitle": "MVP First: Build One Complete Flow Before the Full System",
        "excerpt": "You don't need to build everything to test an idea. One complete, real path is enough.",
        "body": [
          "Many teams spend years building a large system and still don't know whether users want it. A minimum viable product means building the smallest path that does one real job from start to finish.",
          "## Pick one complete flow",
          "Choosing that path matters. One complete flow, such as placing an order or submitting a request, beats ten half-built screens. A user can't judge a product from screens that don't connect, but they can tell you whether a working flow solves their problem.",
          "## What complete means",
          "- A real user can start and finish the task without help.",
          "- The data is stored and reaches the person who acts on it.",
          "- You can measure whether people use it.",
          "## Grow from real use",
          "After real use, extend that same path: add the next step people ask for, fix the place where they drop off, and only then add a second flow. Each addition is backed by evidence instead of a guess, and the full system ends up shaped by the people who use it."
        ],
        "links": [
          {
            "href": "/en/services/product-management-consulting/",
            "label": "Product management consulting"
          },
          {
            "href": "/en/services/web-development/",
            "label": "Web development"
          }
        ]
      },
      "ar": {
        "title": "النسخة الأولى من المنتج قبل النظام الكامل",
        "metaTitle": "النسخة الأولى من المنتج (MVP) قبل النظام الكامل",
        "excerpt": "لاختبار فكرة لا تحتاج إلى بناء كل شيء؛ يكفي مسار واحد كامل وحقيقي يستخدمه الناس فعلًا، ثم توسّع المنتج بناءً على الاستخدام الحقيقي لا على التخمين.",
        "body": [
          "تقضي فرق كثيرة سنوات في بناء نظام كبير ثم لا تعرف بعد هل يريده المستخدمون أم لا. النسخة الأولى من المنتج تعني بناء أصغر مسار ينجز مهمة حقيقية واحدة من البداية إلى النهاية.",
          "## اختر مسارًا واحدًا كاملًا",
          "اختيار هذا المسار مهم. مسار كامل واحد، مثل تسجيل طلب أو إرسال استفسار، أفضل من عشر شاشات ناقصة. لا يستطيع المستخدم الحكم على منتج من شاشات غير مترابطة، لكنه يستطيع أن يخبرك هل يحل المسار العامل مشكلته.",
          "## ما معنى كامل؟",
          "- يستطيع مستخدم حقيقي أن يبدأ المهمة وينهيها دون مساعدة.",
          "- تُحفظ البيانات وتصل إلى الشخص المسؤول عن التنفيذ.",
          "- يمكنك قياس هل يستخدمه الناس فعلًا.",
          "## نمِّه من الاستخدام الحقيقي",
          "بعد الاستخدام الحقيقي، وسّع المسار نفسه: أضف الخطوة التالية التي يطلبها الناس، وأصلح الموضع الذي يتوقفون عنده، ثم أضف مسارًا ثانيًا. هكذا تستند كل إضافة إلى دليل لا إلى تخمين."
        ],
        "links": [
          {
            "href": "/ar/services/product-management-consulting/",
            "label": "استشارات إدارة المنتجات"
          },
          {
            "href": "/ar/services/web-development/",
            "label": "تطوير المواقع"
          }
        ]
      }
    }
  },
  {
    "slug": "headless-cms-or-classic-wordpress",
    "cover": "/blog/headless-cms-or-classic-wordpress.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۱۰/۱۲",
    "copy": {
      "fa": {
        "title": "وردپرس کلاسیک یا معماری جدا (Headless)؟",
        "excerpt": "انتخاب بین وردپرس و فرانت‌اند جدا به نیاز محتوا، سرعت و تیم بستگی دارد، نه به مد روز بودن.",
        "body": [
          "وردپرس برای سایت‌های محتوایی و فروشگاهی با افزونه‌های آماده گزینه‌ی سریعی است و بیشتر تیم‌ها آن را می‌شناسند. اگر سایت باید تجربه‌ی تعاملی سنگین و عملکرد بالا داشته باشد، معماری جدا (Headless) با فرانت‌اند مستقل، مثلاً Next.js که محتوا را از یک CMS می‌خواند، می‌تواند مناسب‌تر باشد.",
          "## کِی وردپرس کلاسیک انتخاب درستی است؟",
          "- تیم بازاریابی یا تحریریه زیاد منتشر می‌کند و ویرایشگر آشنا می‌خواهد.",
          "- بیشتر امکانات به شکل افزونه‌های معتبر وجود دارند: فرم، سئو، ووکامرس.",
          "- بودجه و زمان محدود است.",
          "## کِی معماری جدا می‌ارزد؟",
          "- سایت مثل یک اپلیکیشن رفتار می‌کند، با داشبورد، پیکربند محصول یا داده‌ی لحظه‌ای.",
          "- سرعت و شاخص‌های Core Web Vitals یک نیاز کسب‌وکاری است.",
          "- همان محتوا باید به وب‌سایت، اپ موبایل و کانال‌های دیگر برسد.",
          "## پرسش‌هایی پیش از تصمیم",
          "چه کسی محتوا را منتشر می‌کند؟ کدام افزونه‌ها واقعاً لازم است؟ تیم توسعه با چه ابزارهایی مسلط است؟ پاسخ این‌ها بیشتر از هر ترند فنی به شما می‌گوید کدام مسیر درست است. سایت Headless که تیم نتواند نگهداری‌اش کند، از یک سایت وردپرسی خوش‌ساخت بدتر است."
        ],
        "links": [
          {
            "href": "/fa/services/web-development/",
            "label": "طراحی سایت و وب‌اپ"
          },
          {
            "href": "/fa/web-design/",
            "label": "طراحی وب‌سایت"
          }
        ]
      },
      "en": {
        "title": "Classic WordPress or headless architecture?",
        "metaTitle": "Classic WordPress or Headless CMS? How to Choose",
        "excerpt": "The choice between WordPress and a separate front end depends on your content, speed needs and team, not on what's in fashion.",
        "body": [
          "WordPress is a fast option for content sites and online stores that can rely on ready-made plugins, and most teams know it. If the site needs a heavy interactive experience and high performance, a headless architecture with an independent front end, such as Next.js reading content from a CMS, may be a better fit.",
          "## When classic WordPress is the right call",
          "- Marketing or editorial staff publish often and want a familiar editor.",
          "- Most features exist as well-maintained plugins: forms, SEO, WooCommerce.",
          "- Budget and timeline are tight.",
          "## When headless pays off",
          "- The site behaves like an application, with dashboards, configurators or real-time data.",
          "- Speed and Core Web Vitals are a business requirement.",
          "- The same content feeds a website, a mobile app and other channels.",
          "## Questions to ask before you decide",
          "Who publishes the content? Which plugins are truly needed? Which tools does the development team know well? The answers tell you more than any technical trend about which path is right. A headless site the team can't maintain is worse than a well-built WordPress site."
        ],
        "links": [
          {
            "href": "/en/services/web-development/",
            "label": "Web development"
          },
          {
            "href": "/en/web-design/",
            "label": "Website design"
          }
        ]
      },
      "ar": {
        "title": "ووردبريس التقليدي أم البنية المنفصلة (Headless)؟",
        "metaTitle": "ووردبريس التقليدي أم Headless CMS؟ كيف تختار",
        "excerpt": "الاختيار بين ووردبريس وواجهة أمامية منفصلة يعتمد على المحتوى والسرعة والفريق، لا على الموضة.",
        "body": [
          "ووردبريس خيار سريع لمواقع المحتوى والمتاجر التي تعتمد على إضافات جاهزة، ومعظم الفرق تعرفه. أما إذا احتاج الموقع إلى تجربة تفاعلية ثقيلة وأداء عالٍ، فقد تكون البنية المنفصلة بواجهة مستقلة، مثل Next.js التي تقرأ المحتوى من نظام إدارة محتوى، أنسب.",
          "## متى يكون ووردبريس التقليدي الخيار الصحيح؟",
          "- فريق التسويق أو التحرير ينشر كثيرًا ويريد محررًا مألوفًا.",
          "- معظم الميزات متوفرة كإضافات موثوقة: النماذج وتحسين محركات البحث وWooCommerce.",
          "- الميزانية والجدول الزمني محدودان.",
          "## متى تستحق البنية المنفصلة؟",
          "- الموقع يعمل كتطبيق، بلوحات تحكم أو أدوات تهيئة أو بيانات لحظية.",
          "- السرعة ومؤشرات Core Web Vitals متطلب تجاري.",
          "- المحتوى نفسه يغذي موقعًا وتطبيق جوال وقنوات أخرى.",
          "## أسئلة قبل القرار",
          "من ينشر المحتوى؟ ما الإضافات الضرورية فعلًا؟ ما الأدوات التي يتقنها فريق التطوير؟ هذه الإجابات تخبرك أكثر من أي توجه تقني. موقع منفصل لا يستطيع الفريق صيانته أسوأ من موقع ووردبريس مبني جيدًا."
        ],
        "links": [
          {
            "href": "/ar/services/web-development/",
            "label": "تطوير المواقع"
          },
          {
            "href": "/ar/web-design/",
            "label": "تصميم المواقع"
          }
        ]
      }
    }
  },
  {
    "slug": "writing-a-useful-product-spec",
    "cover": "/blog/writing-a-useful-product-spec.svg",
    "date": "2026-12-07",
    "faDate": "۱۴۰۵/۱۰/۲۰",
    "copy": {
      "fa": {
        "title": "یک سند محصول مفید چه باید داشته باشد؟",
        "excerpt": "سند محصول باید تصمیم‌ها را ثبت کند، نه فقط فهرست خواسته‌ها را؛ هدف، غیرهدف‌ها و معیار پذیرش کافی است.",
        "body": [
          "سندی که فقط فهرستی طولانی از امکانات است، به تیم کمک نمی‌کند تصمیم بگیرد. یک سند خوب سه بخش دارد: هدفی که قرار است به آن برسیم، آنچه عمداً انجام نمی‌دهیم و معیاری که با آن می‌فهمیم کار تمام شده است.",
          "## ۱. هدف",
          "یک یا دو جمله درباره‌ی مشکل کاربر و نتیجه‌ای که انتظار داریم. اگر تیم نتواند هدف را از حفظ تکرار کند، هدف زیادی طولانی است.",
          "## ۲. غیرهدف‌ها",
          "این بخش را جدی بگیرید. وقتی بنویسید چه چیزی در این نسخه نیست، جلوی درخواست‌های ناگهانی را می‌گیرید و تیم را در مسیر نگه می‌دارید. غیرهدف‌ها جای ثبت مصالحه‌های سخت هم هستند، تا کسی سه ماه بعد دوباره کشفشان نکند.",
          "## ۳. معیار پذیرش",
          "جمله‌های مشخص و قابل آزمون: کاربر می‌تواند فلان کار را انجام دهد، صفحه در کمتر از چند ثانیه باز می‌شود، گزارش فلان داده را نشان می‌دهد. برنامه‌نویس بر اساس آن می‌سازد، تست بر اساس آن انجام می‌شود و کسب‌وکار بر اساس آن تأیید می‌کند.",
          "## سند را زنده نگه دارید",
          "سند محصول، دفتر تصمیم‌هاست. وقتی تصمیمی عوض می‌شود، سند را به‌روز کنید و دلیلش را بنویسید. این‌طور سند همیشه تنها جایی می‌ماند که همه می‌بینند چه می‌سازیم و چه چیزی را آگاهانه نساختیم."
        ],
        "links": [
          {
            "href": "/fa/services/product-management-consulting/",
            "label": "مشاوره مدیریت محصول"
          },
          {
            "href": "/fa/blog/why-software-projects-fail/",
            "label": "چرا پروژه‌های نرم‌افزاری شکست می‌خورند؟"
          }
        ]
      },
      "en": {
        "title": "What should a useful product spec contain?",
        "metaTitle": "Product Spec Guide: Goals, Non-Goals and Acceptance Criteria",
        "excerpt": "A product spec should record decisions, not just a list of wishes. A goal, non-goals and acceptance criteria are enough.",
        "body": [
          "A document that is just a long list of features doesn't help the team decide anything. A good spec has three parts: the goal we are trying to reach, what we are deliberately not doing, and the criteria that tell us the work is done.",
          "## 1. The goal",
          "One or two sentences about the user's problem and the outcome we expect. If the team can't repeat the goal from memory, it is too long.",
          "## 2. Non-goals",
          "Take this section seriously. When you write down what is not in this version, you block sudden requests and keep the team on track. Non-goals are also where you record the hard trade-offs, so nobody has to rediscover them three months later.",
          "## 3. Acceptance criteria",
          "Concrete, testable statements: a user can do X, the page loads in under Y seconds, the report shows Z. Developers build to them, QA tests against them, and the business signs off on them.",
          "## Keep it alive",
          "A spec is a record of decisions. When a decision changes, update the document and note why. Then the spec stays the one place where anyone can see what we are building and what we chose not to build."
        ],
        "links": [
          {
            "href": "/en/services/product-management-consulting/",
            "label": "Product management consulting"
          },
          {
            "href": "/en/blog/why-software-projects-fail/",
            "label": "Why do software projects fail?"
          }
        ]
      },
      "ar": {
        "title": "ماذا يجب أن تتضمن وثيقة المنتج المفيدة؟",
        "metaTitle": "كيف تكتب وثيقة منتج مفيدة: الأهداف وغير الأهداف ومعايير القبول",
        "excerpt": "وثيقة المنتج يجب أن تسجل القرارات لا قائمة الأمنيات فقط؛ يكفي الهدف وغير الأهداف ومعايير القبول.",
        "body": [
          "الوثيقة التي ليست سوى قائمة طويلة من الميزات لا تساعد الفريق على اتخاذ أي قرار. الوثيقة الجيدة لها ثلاثة أجزاء: الهدف الذي نريد الوصول إليه، وما لن نفعله عن قصد، والمعايير التي نعرف بها أن العمل انتهى.",
          "## ١. الهدف",
          "جملة أو جملتان عن مشكلة المستخدم والنتيجة المتوقعة. إذا لم يستطع الفريق تكرار الهدف من الذاكرة فهو طويل جدًا.",
          "## ٢. غير الأهداف",
          "خذ هذا القسم بجدية. عندما تكتب ما ليس في هذا الإصدار، تمنع الطلبات المفاجئة وتبقي الفريق على المسار، وتسجل المفاضلات الصعبة حتى لا يعيد أحد اكتشافها بعد ثلاثة أشهر.",
          "## ٣. معايير القبول",
          "عبارات ملموسة قابلة للاختبار: يستطيع المستخدم أن يفعل كذا، وتُحمَّل الصفحة في أقل من كذا ثانية، ويعرض التقرير كذا. يبني المطورون وفقها، ويختبر فريق الجودة عليها، ويعتمدها أصحاب العمل.",
          "## أبقها حيّة",
          "الوثيقة سجل للقرارات. عندما يتغير قرار، حدّث الوثيقة واكتب السبب، فتبقى المكان الوحيد الذي يرى فيه الجميع ما نبنيه وما اخترنا ألا نبنيه."
        ],
        "links": [
          {
            "href": "/ar/services/product-management-consulting/",
            "label": "استشارات إدارة المنتجات"
          },
          {
            "href": "/ar/blog/why-software-projects-fail/",
            "label": "لماذا تفشل مشاريع البرمجيات؟"
          }
        ]
      }
    }
  }
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Posts that have copy in this language, newest first. */
export function postsFor(locale: Locale): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.copy[locale]);
}

/** Languages a post is written in. */
export function postLocales(post: BlogPost): Locale[] {
  return (Object.keys(post.copy) as Locale[]).filter((l) => post.copy[l]);
}
