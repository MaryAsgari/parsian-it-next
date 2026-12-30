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
  /** Short Q&A shown at the end of the post and emitted as FAQPage JSON-LD. Answers must match the body. */
  faqs?: { q: string; a: string }[];
}

export interface BlogPost {
  slug: string;
  cover: string;
  /** ISO date, used for EN/AR display and structured data. */
  date: string;
  /** Persian (Jalali) date shown on /fa/. */
  faDate?: string;
  /** ISO date of the last meaningful content update (dateModified); defaults to date. */
  updated?: string;
  copy: Partial<Record<Locale, PostCopy>>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "online-store-cost",
    "cover": "/blog/online-store-cost.svg",
    "date": "2026-12-30",
    "faDate": "۱۴۰۵/۱۰/۰۹",
    "copy": {
      "fa": {
        "title": "هزینهٔ طراحی سایت فروشگاهی در ۱۴۰۵: ووکامرس یا فروشگاه اختصاصی؟",
        "metaTitle": "هزینهٔ طراحی سایت فروشگاهی ۱۴۰۵؛ قیمت ووکامرس و فروشگاه اختصاصی",
        "excerpt": "قیمت طراحی سایت فروشگاهی به روش ساخت (ووکامرس یا اختصاصی)، طراحی قالب، تعداد محصول، درگاه پرداخت، روش ارسال و امکانات اضافه بستگی دارد. این راهنما هر عامل را توضیح می‌دهد و تعرفهٔ دی ۱۴۰۵ پارسیان آی‌تی را نشان می‌دهد.",
        "body": [
          "قیمت‌هایی که برای فروشگاه اینترنتی می‌گیرید، معمولاً با هم خیلی فرق دارند. بیشتر این فاصله از این می‌آید که هر پیشنهاد چه چیزهایی را شامل می‌شود: قالب آماده یا طراحی اختصاصی، ورود محصول، درگاه، ارسال و پنل مدیریت. این راهنما اجزای قیمت را توضیح می‌دهد تا پیشنهادها را درست مقایسه کنید.",
          "## ۱. ووکامرس یا فروشگاه اختصاصی",
          "ووکامرس افزونهٔ فروشگاهی وردپرس است و برای بیشتر فروشگاه‌های استاندارد کافی، سریع و ارزان‌تر است. فروشگاه اختصاصی با React، Next.js و Node.js وقتی بهتر است که منطق خاص قیمت‌گذاری و موجودی، تعداد زیاد محصول و بازدید، یا اتصال به انبار و حسابداری لازم باشد.",
          "## ۲. قالب آماده یا طراحی اختصاصی",
          "قالب آماده ارزان‌تر و سریع‌تر است. طراحی اختصاصی هویت برند را بهتر نشان می‌دهد و برای برندهایی که ظاهر محصول در فروششان مهم است، مثل پوشاک، ارزشش را دارد.",
          "## ۳. محصول‌ها و دسته‌بندی‌ها",
          "ورود هر محصول یعنی عکس، توضیح، قیمت، ویژگی‌ها مثل رنگ و سایز، و موجودی. اگر صدها محصول دارید، ورود گروهی با فایل اکسل یا اتصال به نرم‌افزار انبار را از اول در نظر بگیرید.",
          "## ۴. پرداخت و ارسال",
          "هر درگاه پرداخت و هر روش ارسال کار جداگانه دارد. فروشگاهی که فقط یک درگاه و ارسال استاندارد دارد ساده‌تر از فروشگاهی است که چند درگاه، پرداخت اقساطی یا محاسبهٔ هزینهٔ ارسال بر اساس وزن و شهر می‌خواهد.",
          "## ۵. امکانات اضافه",
          "کد تخفیف، باشگاه مشتریان، فیلتر پیشرفته، زبان دوم، اتصال به CRM، و ابزارهایی مثل پرو مجازی لباس یا نمایش سه‌بعدی محصول قیمت را بالا می‌برند، ولی بعضی‌شان مستقیم روی فروش اثر دارند.",
          "## ۶. پشتیبانی و نگهداری",
          "فروشگاه باید به‌روز، امن و همیشه در دسترس بماند. هزینهٔ ماهانهٔ پشتیبانی را از روز اول در بودجه بگذارید.",
          "## تعرفهٔ پایهٔ پارسیان آی‌تی (دی ۱۴۰۵)",
          "| روش ساخت | قیمت پایه | زمان |",
          "| ووکامرس با قالب آماده | ۴۰ میلیون تومان | ۱۵ تا ۲۵ روز |",
          "| ووکامرس با قالب اختصاصی | ۶۵ میلیون تومان | ۴۰ تا ۶۰ روز |",
          "| اختصاصی با رابط آماده و بک‌اند | ۱۱۰ میلیون تومان | ۴۰ تا ۶۰ روز |",
          "| اختصاصی با طراحی اختصاصی و بک‌اند | ۱۷۰ میلیون تومان | ۶۰ تا ۸۰ روز |",
          "قیمت پایهٔ ووکامرس صفحه‌های استاندارد فروشگاه و حساب کاربری، یک درگاه پرداخت، روش‌های ارسال استاندارد و ورود ۲۰ محصول را دارد. قیمت پایهٔ فروشگاه اختصاصی مدیریت محصول، موجودی و سفارش، سبد خرید و خرید مهمان، یک درگاه، جست‌وجو و فیلتر، کد تخفیف و ورود ۲۰ محصول را دارد. جزئیات و امکانات اضافه در صفحهٔ تعرفه‌ها آمده است.",
          "## چطور هزینه را کنترل کنیم؟",
          "- با ووکامرس و قالب آماده شروع کنید، مگر اینکه نیاز مشخصی به ساخت اختصاصی دارید.",
          "- امکانات را به «برای شروع لازم» و «بعد از اولین فروش‌ها» تقسیم کنید.",
          "- عکس و توضیح محصول‌ها را خودتان آماده کنید.",
          "- یک درگاه و ارسال استاندارد را اول راه بیندازید و بعد گسترش دهید.",
          "اگر می‌خواهید برای فروشگاه خودتان قیمت دقیق بگیرید، تعداد محصول، روش ارسال و امکانات لازم را برای ما بفرستید."
        ],
        "links": [
          {
            "href": "/fa/services/ecommerce-website-development/",
            "label": "طراحی سایت فروشگاهی"
          },
          {
            "href": "/fa/packages/",
            "label": "تعرفهٔ طراحی سایت"
          },
          {
            "href": "/fa/blog/online-store-launch-checklist/",
            "label": "چک‌لیست راه‌اندازی فروشگاه اینترنتی"
          },
          {
            "href": "/fa/case-studies/vega-wear/",
            "label": "نمونه‌کار فروشگاه VEGA Wear"
          }
        ],
        "faqs": [
          {
            "q": "هزینهٔ طراحی سایت فروشگاهی چقدر است؟",
            "a": "در تعرفهٔ دی ۱۴۰۵ پارسیان آی‌تی، فروشگاه ووکامرس با قالب آماده از ۴۰ میلیون تومان (۱۵ تا ۲۵ روز) و با قالب اختصاصی ۶۵ میلیون تومان است. فروشگاه اختصاصی از ۱۱۰ تا ۱۷۰ میلیون تومان و ۴۰ تا ۸۰ روز زمان می‌برد."
          },
          {
            "q": "ووکامرس بهتر است یا فروشگاه اختصاصی؟",
            "a": "برای بیشتر فروشگاه‌های استاندارد ووکامرس کافی و ارزان‌تر است. فروشگاه اختصاصی وقتی لازم است که منطق خاص قیمت و موجودی، محصول و بازدید زیاد یا اتصال به انبار و حسابداری داشته باشید."
          },
          {
            "q": "در قیمت پایهٔ فروشگاه چه چیزی هست؟",
            "a": "در ووکامرس: صفحه‌های استاندارد فروشگاه و حساب کاربری، یک درگاه پرداخت، ارسال استاندارد و ورود ۲۰ محصول. در اختصاصی: مدیریت محصول، موجودی و سفارش، سبد خرید، خرید مهمان، یک درگاه، جست‌وجو و فیلتر، کد تخفیف و ورود ۲۰ محصول."
          }
        ]
      },
      "en": {
        "title": "How much does an online store cost? WooCommerce vs a custom store",
        "metaTitle": "How Much Does an Online Store Cost? WooCommerce vs Custom",
        "excerpt": "An online store's price depends on the platform (WooCommerce or custom), the design, the number of products, payments and shipping, and add-ons. This guide explains each factor and typical timelines.",
        "body": [
          "Quotes for an online store often differ a lot. Most of the gap comes from what each quote includes: a ready theme or a custom design, product entry, payments, shipping and the admin panel. This guide explains the parts of the price so you can compare proposals properly.",
          "## 1. WooCommerce or a custom store",
          "WooCommerce is WordPress's store plugin. For most standard stores it is enough, faster and cheaper. A custom store built with React, Next.js and Node.js is better when you need custom pricing or stock logic, large catalogues and traffic, or integration with warehouse and accounting software.",
          "## 2. Ready theme or custom design",
          "A ready theme is cheaper and faster. A custom design shows your brand better and pays off where looks sell the product, such as fashion.",
          "## 3. Products and categories",
          "Each product needs photos, a description, a price, attributes such as colour and size, and stock. If you have hundreds of products, plan for bulk import from a spreadsheet or a link to your inventory system from the start.",
          "## 4. Payments and shipping",
          "Each payment provider and shipping method is separate work. A store with one payment gateway and standard shipping is simpler than one with several gateways, instalments or shipping rates by weight and region.",
          "## 5. Add-ons",
          "Discount codes, loyalty programmes, advanced filters, a second language, CRM integration and tools such as virtual try-on or 3D product views raise the price, but some of them have a direct effect on sales.",
          "## 6. Support and maintenance",
          "A store has to stay updated, secure and online. Budget for monthly care from day one.",
          "## Typical timelines",
          "| Build | Timeline |",
          "| WooCommerce with a ready theme | 3 to 5 weeks |",
          "| WooCommerce with a custom design | 2 to 3 months |",
          "| Custom store | 2 to 4 months |",
          "Every store includes store pages, customer accounts, one payment gateway, standard shipping and your first 20 products. We give a fixed quote after a free call.",
          "## How to keep the cost under control",
          "- Start with WooCommerce and a ready theme unless you have a specific reason to go custom.",
          "- Split features into needed for launch and after the first sales.",
          "- Prepare product photos and descriptions yourself.",
          "- Launch with one gateway and standard shipping, then expand.",
          "If you'd like a quote for your store, send us the number of products, how you ship and the features you need."
        ],
        "links": [
          {
            "href": "/en/services/ecommerce-website-development/",
            "label": "E-commerce development"
          },
          {
            "href": "/en/blog/online-store-launch-checklist/",
            "label": "Online store launch checklist"
          },
          {
            "href": "/en/case-studies/vega-wear/",
            "label": "VEGA Wear case study"
          },
          {
            "href": "/en/packages/",
            "label": "Packages and prices"
          }
        ],
        "faqs": [
          {
            "q": "How much does an online store cost?",
            "a": "It depends on the platform, design, products, payments, shipping and add-ons. WooCommerce with a ready theme takes 3 to 5 weeks, with a custom design 2 to 3 months, and a custom store 2 to 4 months. We give a fixed quote after a free call."
          },
          {
            "q": "Should I use WooCommerce or build a custom store?",
            "a": "WooCommerce is enough and cheaper for most standard stores. A custom store makes sense for custom pricing or stock logic, large catalogues and traffic, or integration with warehouse and accounting software."
          },
          {
            "q": "What does a basic store include?",
            "a": "Store pages, customer accounts, one payment gateway, standard shipping and your first 20 products."
          }
        ]
      },
      "ar": {
        "title": "كم تكلفة إنشاء متجر إلكتروني؟ WooCommerce أم متجر مخصص",
        "metaTitle": "كم تكلفة إنشاء متجر إلكتروني؟ WooCommerce أم متجر مخصص",
        "excerpt": "يعتمد سعر المتجر الإلكتروني على المنصة (WooCommerce أو مخصص)، والتصميم، وعدد المنتجات، والدفع والشحن، والإضافات. يشرح هذا الدليل كل عامل والمدد المعتادة.",
        "body": [
          "كثيراً ما تختلف عروض أسعار المتجر الإلكتروني اختلافاً كبيراً. ومعظم الفرق يأتي مما يشمله كل عرض: قالب جاهز أو تصميم مخصص، وإدخال المنتجات، والدفع، والشحن، ولوحة الإدارة. يشرح هذا الدليل مكونات السعر لتقارن العروض بشكل صحيح.",
          "## 1. WooCommerce أم متجر مخصص",
          "WooCommerce إضافة المتاجر في WordPress، وهو يكفي لمعظم المتاجر القياسية وأسرع وأقل تكلفة. أما المتجر المخصص المبني بـ React وNext.js وNode.js فأفضل عندما تحتاج إلى منطق خاص للتسعير أو المخزون، أو كتالوج كبير وزيارات كثيرة، أو ربط ببرامج المستودعات والمحاسبة.",
          "## 2. قالب جاهز أم تصميم مخصص",
          "القالب الجاهز أرخص وأسرع. والتصميم المخصص يُظهر علامتك بشكل أفضل ويستحق تكلفته حيث يبيع المظهر المنتج، كما في الملابس.",
          "## 3. المنتجات والأقسام",
          "كل منتج يحتاج إلى صور ووصف وسعر وخصائص مثل اللون والمقاس، وإلى مخزون. وإن كانت لديك مئات المنتجات فخطط من البداية للاستيراد الجماعي من جدول بيانات أو للربط بنظام المخزون.",
          "## 4. الدفع والشحن",
          "كل بوابة دفع وكل طريقة شحن عمل مستقل. والمتجر الذي فيه بوابة واحدة وشحن قياسي أبسط من متجر فيه عدة بوابات أو تقسيط أو أسعار شحن حسب الوزن والمنطقة.",
          "## 5. الإضافات",
          "أكواد الخصم، وبرامج الولاء، والفلاتر المتقدمة، واللغة الثانية، والربط بـ CRM، وأدوات مثل القياس الافتراضي أو العرض ثلاثي الأبعاد ترفع السعر، لكن بعضها يؤثر مباشرة في المبيعات.",
          "## 6. الدعم والصيانة",
          "يجب أن يبقى المتجر محدّثاً وآمناً ومتاحاً دائماً، فخصّص ميزانية للدعم الشهري من اليوم الأول.",
          "## المدد المعتادة",
          "| طريقة البناء | المدة |",
          "| WooCommerce بقالب جاهز | من 3 إلى 5 أسابيع |",
          "| WooCommerce بتصميم مخصص | من شهرين إلى ثلاثة |",
          "| متجر مخصص | من شهرين إلى أربعة |",
          "يشمل كل متجر صفحات المتجر وحسابات العملاء وبوابة دفع واحدة وشحناً قياسياً وأول 20 منتجاً. ونقدم عرض سعر ثابتاً بعد مكالمة مجانية.",
          "## كيف تتحكم في التكلفة",
          "- ابدأ بـ WooCommerce وقالب جاهز ما لم يكن لديك سبب واضح للبناء المخصص.",
          "- قسّم المزايا إلى ضروري للإطلاق وما بعد أولى المبيعات.",
          "- جهّز صور المنتجات وأوصافها بنفسك.",
          "- أطلق ببوابة واحدة وشحن قياسي ثم توسّع.",
          "إذا أردت عرض سعر لمتجرك، أرسل لنا عدد المنتجات وطريقة الشحن والمزايا التي تحتاجها."
        ],
        "links": [
          {
            "href": "/ar/services/ecommerce-website-development/",
            "label": "تطوير المتاجر الإلكترونية"
          },
          {
            "href": "/ar/blog/online-store-launch-checklist/",
            "label": "قائمة إطلاق المتجر الإلكتروني"
          },
          {
            "href": "/ar/case-studies/vega-wear/",
            "label": "دراسة حالة VEGA Wear"
          },
          {
            "href": "/ar/packages/",
            "label": "الباقات والأسعار"
          }
        ],
        "faqs": [
          {
            "q": "كم تكلفة إنشاء متجر إلكتروني؟",
            "a": "يعتمد ذلك على المنصة والتصميم والمنتجات والدفع والشحن والإضافات. يستغرق WooCommerce بقالب جاهز من 3 إلى 5 أسابيع، وبتصميم مخصص من شهرين إلى ثلاثة، والمتجر المخصص من شهرين إلى أربعة. ونقدم عرض سعر ثابتاً بعد مكالمة مجانية."
          },
          {
            "q": "هل أستخدم WooCommerce أم أبني متجراً مخصصاً؟",
            "a": "WooCommerce يكفي وأرخص لمعظم المتاجر القياسية. والمتجر المخصص منطقي لمنطق تسعير أو مخزون خاص، أو كتالوج كبير وزيارات كثيرة، أو ربط ببرامج المستودعات والمحاسبة."
          },
          {
            "q": "ماذا يشمل المتجر الأساسي؟",
            "a": "صفحات المتجر وحسابات العملاء وبوابة دفع واحدة وشحناً قياسياً وأول 20 منتجاً."
          }
        ]
      }
    }
  },
  {
    "slug": "app-development-cost",
    "cover": "/blog/app-development-cost.svg",
    "date": "2026-12-29",
    "faDate": "۱۴۰۵/۱۰/۰۸",
    "copy": {
      "fa": {
        "title": "هزینهٔ طراحی اپلیکیشن در ۱۴۰۵: قیمت به چه چیزهایی بستگی دارد؟",
        "metaTitle": "هزینهٔ طراحی اپلیکیشن ۱۴۰۵؛ قیمت اپ اندروید و iOS از چه تشکیل می‌شود",
        "excerpt": "قیمت طراحی اپلیکیشن به تعداد صفحه‌ها، نقش‌های کاربری، پنل مدیریت، اتصال به سرویس‌های دیگر و چندسکویی یا نیتیو بودن اپ بستگی دارد. این راهنما هر عامل را توضیح می‌دهد و تعرفهٔ پایهٔ پارسیان آی‌تی را هم نشان می‌دهد.",
        "body": [
          "وقتی برای ساخت اپلیکیشن قیمت می‌گیرید، معمولاً عددها خیلی با هم فرق دارند؛ از چند ده میلیون تا چند صد میلیون تومان. بیشتر این فاصله از تفاوت در دامنهٔ کار می‌آید، نه فقط از گران یا ارزان بودن تیم. این راهنما می‌گوید قیمت اپ از چه چیزهایی ساخته می‌شود تا پیشنهادها را درست مقایسه کنید.",
          "## ۱. چندسکویی یا نیتیو",
          "اپ چندسکویی (مثلاً با React Native) با یک کد برای iOS و اندروید ساخته می‌شود و برای بیشتر اپ‌های فروشگاهی، خدماتی و محتوایی کافی است. اپ نیتیو با Kotlin و Swift جدا برای هر سیستم‌عامل نوشته می‌شود و وقتی لازم است که اپ به سخت‌افزاری مثل دستگاه بلوتوثی وصل شود یا امکان خاصی از گوشی را بخواهد. نیتیو معمولاً گران‌تر است چون کار دو بار انجام می‌شود.",
          "## ۲. تعداد صفحه‌ها و نقش‌های کاربری",
          "هر صفحه طراحی، پیاده‌سازی و تست می‌خواهد. اپی که فقط یک نوع کاربر دارد ساده‌تر از اپی است که مثلاً مشتری، راننده و پشتیبان هر کدام صفحه‌ها و دسترسی جدا دارند. هر نقش تازه تقریباً یک اپ کوچک جدید است.",
          "## ۳. پنل مدیریت و سرور",
          "بیشتر اپ‌ها یک پنل مدیریت می‌خواهند تا تیم شما محصول، سفارش، کاربر یا محتوا را مدیریت کند، و یک سرور و API که داده را نگه دارد. این بخش‌ها دیده نمی‌شوند ولی بخش بزرگی از هزینه‌اند. اگر پیشنهادی پنل و سرور را جدا حساب نکرده، بپرسید چه چیزی شامل آن است.",
          "## ۴. اتصال به سرویس‌های دیگر",
          "درگاه پرداخت، ورود با پیامک، نقشه، پیام‌رسان، نرم‌افزار حسابداری یا CRM و دستگاه‌های بلوتوثی هر کدام کار جداگانه دارند. هرچه اپ به سرویس‌های بیشتری وصل شود، زمان ساخت و تست بیشتر می‌شود.",
          "## ۵. طراحی رابط کاربری",
          "طراحی اختصاصی با هویت برند و نمونهٔ قابل کلیک، پیش از برنامه‌نویسی، هزینه دارد ولی جلوی تغییرهای گران بعد از ساخت را می‌گیرد. استفاده از الگوهای آماده ارزان‌تر است ولی اپ شبیه اپ‌های دیگر می‌شود.",
          "## ۶. انتشار و نگهداری",
          "انتشار در App Store و Google Play (و در ایران، بازار و مایکت) نیاز به آماده‌سازی صفحهٔ استور و گذر از بررسی دارد. بعد از انتشار هم اپ با هر نسخهٔ تازهٔ iOS و اندروید به‌روزرسانی می‌خواهد. هزینهٔ نگهداری را از اول در برنامه بگذارید.",
          "## تعرفهٔ پایهٔ پارسیان آی‌تی (دی ۱۴۰۵)",
          "| نوع اپ | قیمت پایه | زمان |",
          "| اپ چندسکویی iOS و اندروید (React Native) | از ۱۲۰ میلیون تومان | ۴۰ تا ۷۰ روز کاری |",
          "| اپ نیتیو یا متصل به دستگاه (Kotlin و Swift) | از ۱۸۰ میلیون تومان | بعد از بررسی فنی |",
          "قیمت پایهٔ اپ چندسکویی تا ۱۰ صفحه، یک نوع کاربر، پنل مدیریت، API و انتشار در App Store و Google Play را شامل می‌شود. نقش کاربری بیشتر، اتصال‌های تازه یا طراحی پیچیده‌تر قیمت را بالا می‌برد.",
          "## چطور هزینه را کم کنیم؟",
          "- با نسخهٔ اولیه (MVP) شروع کنید: یک مسیر اصلی کامل که کاربر واقعی از آن استفاده کند.",
          "- اگر به سخت‌افزار خاص نیاز ندارید، اپ چندسکویی بسازید.",
          "- فهرست امکانات را به «حتماً لازم» و «بعداً» تقسیم کنید.",
          "- پیش از برنامه‌نویسی، طرح صفحه‌ها را تأیید کنید.",
          "اگر می‌خواهید برای اپ خودتان قیمت ثابت بگیرید، ایده، نقش‌های کاربری و امکانات اصلی را برای ما بفرستید. بعد از یک جلسهٔ رایگان، دامنهٔ کار را می‌نویسیم و قیمت می‌دهیم."
        ],
        "links": [
          {
            "href": "/fa/services/mobile-app-development/",
            "label": "طراحی اپلیکیشن"
          },
          {
            "href": "/fa/case-studies/jibjib/",
            "label": "نمونه‌کار جیب‌جیب"
          },
          {
            "href": "/fa/case-studies/italfit/",
            "label": "نمونه‌کار ItalFit"
          },
          {
            "href": "/fa/blog/mvp-before-the-full-system/",
            "label": "چرا اول MVP بسازیم؟"
          }
        ],
        "faqs": [
          {
            "q": "هزینهٔ طراحی اپلیکیشن چقدر است؟",
            "a": "در تعرفهٔ دی ۱۴۰۵ پارسیان آی‌تی، اپ چندسکویی iOS و اندروید از ۱۲۰ میلیون تومان و ۴۰ تا ۷۰ روز کاری است، و اپ نیتیو یا متصل به دستگاه از ۱۸۰ میلیون تومان. قیمت نهایی به تعداد صفحه‌ها، نقش‌ها و اتصال‌ها بستگی دارد."
          },
          {
            "q": "چه چیزهایی قیمت اپلیکیشن را بالا می‌برد؟",
            "a": "نیتیو بودن، نقش‌های کاربری بیشتر، صفحه‌های بیشتر، پنل مدیریت پیچیده، اتصال به سرویس‌هایی مثل درگاه پرداخت، نقشه یا دستگاه بلوتوثی، و طراحی اختصاصی رابط کاربری."
          },
          {
            "q": "اپ چندسکویی بهتر است یا نیتیو؟",
            "a": "برای بیشتر اپ‌های فروشگاهی، خدماتی و محتوایی، چندسکویی کافی و ارزان‌تر است. نیتیو وقتی لازم است که اپ به سخت‌افزار خاص وصل شود یا امکانی از گوشی را بخواهد که چندسکویی خوب پشتیبانی نمی‌کند."
          }
        ]
      },
      "en": {
        "title": "How much does it cost to build a mobile app? What drives the price",
        "metaTitle": "How Much Does It Cost to Build an App? What Drives the Price",
        "excerpt": "App prices depend on the number of screens and user roles, the admin panel and backend, integrations, and whether the app is cross-platform or native. This guide explains each factor and shows our MVP starting price.",
        "body": [
          "Quotes for the same app idea can differ by a factor of ten. Most of that gap comes from differences in scope, not just from one team being expensive. This guide explains what an app's price is made of, so you can compare proposals properly.",
          "## 1. Cross-platform or native",
          "A cross-platform app (for example in React Native) uses one codebase for iOS and Android and is enough for most commerce, service and content apps. A native app is written separately in Kotlin and Swift, and makes sense when the app talks to hardware such as Bluetooth devices or needs platform features that cross-platform tools handle poorly. Native usually costs more because much of the work is done twice.",
          "## 2. Screens and user roles",
          "Every screen has to be designed, built and tested. An app with one type of user is simpler than one where customers, drivers and support staff each have their own screens and permissions. Each new role is close to a small new app.",
          "## 3. Admin panel and backend",
          "Most apps need an admin panel where your team manages products, orders, users or content, and a backend and API that store the data. You don't see these parts, but they are a large share of the cost. If a quote doesn't list them, ask what it includes.",
          "## 4. Integrations",
          "Payments, SMS or social login, maps, messaging, accounting or CRM software and Bluetooth devices each add their own work. The more services an app connects to, the longer it takes to build and test.",
          "## 5. UI design",
          "A custom design in your brand, with a clickable prototype before development, costs more up front but prevents expensive changes after the build. Ready-made patterns are cheaper but make the app look like everyone else's.",
          "## 6. Launch and maintenance",
          "Publishing on the App Store and Google Play takes store listings and a review process. After launch, the app needs updates for each new iOS and Android version. Budget for maintenance from the start.",
          "## Our starting point",
          "| Package | Starting price | Timeline |",
          "| MVP Sprint (web or mobile) | from $9,500 | about 8 weeks |",
          "The MVP Sprint covers sign-up and login, a user dashboard, one or two core features, an admin panel, an API, UI design and deployment. Larger apps get a fixed quote after a free call.",
          "## How to keep the cost down",
          "- Start with an MVP: one complete core flow that real users can use.",
          "- Build cross-platform unless you need specific hardware.",
          "- Split features into must-have now and later.",
          "- Approve screen designs before development starts.",
          "If you'd like a fixed quote for your app, send us the idea, the user roles and the main features."
        ],
        "links": [
          {
            "href": "/en/services/mobile-app-development/",
            "label": "Mobile app development"
          },
          {
            "href": "/en/packages/",
            "label": "Packages and prices"
          },
          {
            "href": "/en/case-studies/jibjib/",
            "label": "JibJib case study"
          },
          {
            "href": "/en/blog/mvp-before-the-full-system/",
            "label": "Why build an MVP first"
          }
        ],
        "faqs": [
          {
            "q": "How much does it cost to build a mobile app?",
            "a": "It depends on screens, user roles, the admin panel, integrations and whether the app is native. Our MVP Sprint for a web or mobile first version starts at $9,500 and takes about 8 weeks; larger apps get a fixed quote after a free call."
          },
          {
            "q": "What makes an app more expensive?",
            "a": "Native development, more user roles and screens, a complex admin panel, integrations such as payments, maps or Bluetooth devices, and custom UI design."
          },
          {
            "q": "Should I build cross-platform or native?",
            "a": "Cross-platform is enough and cheaper for most commerce, service and content apps. Native is worth it when the app depends on specific hardware or platform features that cross-platform tools handle poorly."
          }
        ]
      },
      "ar": {
        "title": "كم تكلفة تطوير تطبيق جوال؟ ما الذي يحدد السعر",
        "metaTitle": "كم تكلفة تطوير تطبيق جوال؟ العوامل التي تحدد السعر",
        "excerpt": "يعتمد سعر التطبيق على عدد الشاشات وأدوار المستخدمين، ولوحة الإدارة والخادم، والربط بالخدمات الأخرى، وكون التطبيق متعدد المنصات أو أصلياً. يشرح هذا الدليل كل عامل ويعرض سعر البداية لباقة النسخة الأولى لدينا.",
        "body": [
          "قد تختلف عروض الأسعار لفكرة التطبيق نفسها عشرة أضعاف. ومعظم هذا الفرق يأتي من اختلاف نطاق العمل، لا من غلاء فريق أو رخص آخر فقط. يشرح هذا الدليل مما يتكون سعر التطبيق لتقارن العروض بشكل صحيح.",
          "## 1. متعدد المنصات أم أصلي",
          "التطبيق متعدد المنصات (مثلاً بـ React Native) يستخدم شيفرة واحدة لـ iOS وAndroid، ويكفي لمعظم تطبيقات التجارة والخدمات والمحتوى. أما التطبيق الأصلي فيُكتب بـ Kotlin وSwift لكل نظام على حدة، ويكون منطقياً عندما يتصل التطبيق بأجهزة مثل البلوتوث أو يحتاج إلى مزايا لا تدعمها الأدوات متعددة المنصات جيداً. والأصلي أغلى عادةً لأن جزءاً كبيراً من العمل يُنجز مرتين.",
          "## 2. الشاشات وأدوار المستخدمين",
          "كل شاشة تحتاج إلى تصميم وبناء واختبار. والتطبيق الذي له نوع واحد من المستخدمين أبسط من تطبيق لكل من العميل والسائق وفريق الدعم فيه شاشات وصلاحيات خاصة. وكل دور جديد يكاد يكون تطبيقاً صغيراً جديداً.",
          "## 3. لوحة الإدارة والخادم",
          "تحتاج معظم التطبيقات إلى لوحة إدارة يدير منها فريقك المنتجات أو الطلبات أو المستخدمين أو المحتوى، وإلى خادم وواجهة API لحفظ البيانات. هذه الأجزاء لا تُرى لكنها نصيب كبير من التكلفة. وإن لم يذكرها العرض فاسأل عما يشمله.",
          "## 4. الربط بالخدمات الأخرى",
          "الدفع الإلكتروني، وتسجيل الدخول بالرسائل أو الحسابات الاجتماعية، والخرائط، والمراسلة، وبرامج المحاسبة أو CRM، وأجهزة البلوتوث، كلٌّ منها يضيف عملاً خاصاً. وكلما زادت الخدمات المرتبطة طال البناء والاختبار.",
          "## 5. تصميم الواجهة",
          "التصميم المخصص بهوية علامتك مع نموذج قابل للنقر قبل البرمجة يكلف أكثر في البداية، لكنه يمنع تعديلات مكلفة بعد البناء. والأنماط الجاهزة أرخص لكنها تجعل التطبيق يشبه غيره.",
          "## 6. النشر والصيانة",
          "يتطلب النشر على App Store وGoogle Play صفحات متجر وعملية مراجعة. وبعد الإطلاق يحتاج التطبيق إلى تحديث مع كل إصدار جديد من iOS وAndroid، فخطّط لميزانية الصيانة من البداية.",
          "## نقطة البداية لدينا",
          "| الباقة | سعر البداية | المدة |",
          "| MVP Sprint (ويب أو جوال) | من 9,500 دولار | نحو 8 أسابيع |",
          "تشمل باقة MVP Sprint التسجيل وتسجيل الدخول، ولوحة للمستخدم، وميزة أو ميزتين أساسيتين، ولوحة إدارة، وواجهة API، وتصميم الواجهة، والنشر. أما التطبيقات الأكبر فنقدم لها عرض سعر ثابتاً بعد مكالمة مجانية.",
          "## كيف تخفض التكلفة",
          "- ابدأ بنسخة أولى (MVP): مسار أساسي كامل يستخدمه مستخدمون حقيقيون.",
          "- اختر متعدد المنصات ما لم تحتج إلى أجهزة خاصة.",
          "- قسّم المزايا إلى ضروري الآن ومؤجل.",
          "- وافق على تصميم الشاشات قبل بدء البرمجة.",
          "إذا أردت عرض سعر ثابتاً لتطبيقك، أرسل لنا الفكرة وأدوار المستخدمين والمزايا الأساسية."
        ],
        "links": [
          {
            "href": "/ar/services/mobile-app-development/",
            "label": "تطوير تطبيقات الجوال"
          },
          {
            "href": "/ar/packages/",
            "label": "الباقات والأسعار"
          },
          {
            "href": "/ar/case-studies/jibjib/",
            "label": "دراسة حالة جيب جيب"
          },
          {
            "href": "/ar/blog/mvp-before-the-full-system/",
            "label": "لماذا نبدأ بنسخة أولى"
          }
        ],
        "faqs": [
          {
            "q": "كم تكلفة تطوير تطبيق جوال؟",
            "a": "يعتمد ذلك على الشاشات وأدوار المستخدمين ولوحة الإدارة والربط بالخدمات وكون التطبيق أصلياً. تبدأ باقة MVP Sprint لنسخة أولى للويب أو الجوال من 9,500 دولار وتستغرق نحو 8 أسابيع، والتطبيقات الأكبر تحصل على عرض سعر ثابت بعد مكالمة مجانية."
          },
          {
            "q": "ما الذي يرفع تكلفة التطبيق؟",
            "a": "التطوير الأصلي، وزيادة أدوار المستخدمين والشاشات، ولوحة إدارة معقدة، والربط بخدمات مثل الدفع والخرائط وأجهزة البلوتوث، والتصميم المخصص للواجهة."
          },
          {
            "q": "هل أختار تطبيقاً متعدد المنصات أم أصلياً؟",
            "a": "متعدد المنصات يكفي وأرخص لمعظم تطبيقات التجارة والخدمات والمحتوى. والأصلي يستحق عندما يعتمد التطبيق على أجهزة خاصة أو مزايا لا تدعمها الأدوات متعددة المنصات جيداً."
          }
        ]
      }
    }
  },
  {
    "slug": "website-design-process",
    "cover": "/blog/website-design-process.svg",
    "date": "2026-12-29",
    "faDate": "۱۴۰۵/۱۰/۰۸",
    "copy": {
      "fa": {
        "title": "مراحل طراحی سایت: از جلسهٔ اول تا انتشار، قدم به قدم",
        "metaTitle": "مراحل طراحی سایت قدم به قدم؛ از جلسهٔ اول تا انتشار",
        "excerpt": "طراحی سایت از چند مرحلهٔ مشخص تشکیل می‌شود: تعیین هدف، نقشهٔ صفحه‌ها و محتوا، انتخاب روش ساخت، طراحی ظاهر، پیاده‌سازی، سئوی فنی، تست و انتشار. این راهنما می‌گوید هر مرحله چه خروجی‌ای دارد و چه چیزی از شما لازم است.",
        "body": [
          "اگر اولین بار است که سایت سفارش می‌دهید، دانستن مراحل کار کمک می‌کند بدانید هر هفته منتظر چه چیزی باشید و کجا باید تصمیم بگیرید. این راهنما مراحل طراحی سایت را به ترتیبی که ما کار می‌کنیم توضیح می‌دهد.",
          "## ۱. جلسهٔ اول و تعیین هدف",
          "اول مشخص می‌شود سایت قرار است چه کاری بکند: معرفی شرکت، گرفتن تماس و درخواست مشاوره، فروش آنلاین یا نوبت‌دهی. مخاطب اصلی، زبان‌های سایت، سایت‌های رقیب و بودجه هم در همین جلسه روشن می‌شود. خروجی این مرحله یک فهرست کوتاه از هدف‌ها و صفحه‌های اصلی است.",
          "## ۲. نقشهٔ صفحه‌ها و محتوا",
          "فهرست صفحه‌ها و ترتیب منو نوشته می‌شود و برای هر خدمت مهم یک صفحهٔ جدا در نظر گرفته می‌شود، چون هر صفحه برای جستجوی مخصوص خودش در گوگل دیده می‌شود. متن، عکس و لوگو را معمولاً خود شما می‌دهید؛ اگر آماده نیست، از همین مرحله شروع کنید، چون آماده نبودن محتوا یکی از دلایل رایج طولانی شدن پروژه است.",
          "## ۳. انتخاب روش ساخت",
          "برای سایت معرفی، محتوایی یا فروشگاه استاندارد، وردپرس سریع‌تر و ارزان‌تر است. اگر سایت منطق خاص، پنل کاربری، اتصال به نرم‌افزار دیگر یا سرعت بسیار بالا لازم دارد، ساخت اختصاصی با React و Node.js بهتر است. این انتخاب روی قیمت و زمان اثر مستقیم دارد.",
          "## ۴. طراحی ظاهر",
          "اول چیدمان صفحه‌ها (وایرفریم) آماده می‌شود و بعد طرح نهایی صفحهٔ اصلی و یک صفحهٔ داخلی با رنگ‌ها و فونت برند. تا این طرح‌ها را تأیید نکنید، پیاده‌سازی شروع نمی‌شود؛ تغییر در این مرحله ارزان است و بعد از ساخت گران.",
          "## ۵. پیاده‌سازی",
          "صفحه‌ها ساخته می‌شوند، نمایش در موبایل درست می‌شود، فرم‌ها، دکمهٔ تماس و واتس‌اپ وصل می‌شوند و پنل مدیریت محتوا آماده می‌شود تا تیم خودتان بتواند متن و عکس را عوض کند. در سایت فروشگاهی درگاه پرداخت و روش ارسال هم در همین مرحله وصل می‌شود.",
          "## ۶. سئوی فنی و آماده‌سازی انتشار",
          "پیش از انتشار، عنوان و توضیح هر صفحه، آدرس‌ها، نقشهٔ سایت، سرعت بارگذاری و دادهٔ ساختاریافته بررسی می‌شود. سایت به Google Search Console و ابزار آمار وصل می‌شود تا از روز اول بدانید چند نفر سایت را دیده‌اند و چند نفر تماس گرفته‌اند. اگر سایت قبلی دارید، آدرس‌های قدیمی به آدرس جدید منتقل (ریدایرکت) می‌شوند تا رتبهٔ فعلی از دست نرود.",
          "## ۷. تست و تحویل",
          "سایت در موبایل و کامپیوتر و در چند مرورگر تست می‌شود، همهٔ فرم‌ها یک بار واقعاً ارسال می‌شوند و یک جلسهٔ آموزش کار با پنل برگزار می‌شود.",
          "## ۸. انتشار و پشتیبانی",
          "سایت روی دامنهٔ اصلی منتشر می‌شود. در ۳۰ روز اول اشکال‌ها رفع می‌شوند و بعد از آن می‌توانید پشتیبانی ماهانه بگیرید یا سایت را خودتان نگه دارید.",
          "## خلاصهٔ مراحل",
          "| مرحله | از شما چه لازم است | خروجی |",
          "| جلسهٔ اول | هدف، مخاطب و بودجه | فهرست هدف‌ها و صفحه‌ها |",
          "| نقشه و محتوا | متن، عکس و لوگو | نقشهٔ صفحه‌ها |",
          "| روش ساخت | تصمیم دربارهٔ امکانات | وردپرس یا اختصاصی |",
          "| طراحی ظاهر | تأیید طرح | طرح صفحهٔ اصلی و داخلی |",
          "| پیاده‌سازی | جواب سریع به سؤال‌ها | سایت روی نسخهٔ آزمایشی |",
          "| سئو و تست | بررسی نسخهٔ آزمایشی | سایت آمادهٔ انتشار |",
          "| انتشار | دسترسی دامنه و هاست | سایت منتشرشده و ۳۰ روز پشتیبانی |",
          "## طراحی سایت چقدر طول می‌کشد؟",
          "در پارسیان آی‌تی سایت شرکتی وردپرسی معمولاً ۱۰ تا ۱۵ روز کاری و سایت اختصاصی ۲۰ تا ۵۰ روز کاری زمان می‌برد. این زمان از روزی حساب می‌شود که محتوا آماده باشد و طرح تأیید شده باشد.",
          "اگر می‌خواهید برای سایتتان برنامهٔ زمانی و قیمت دقیق بگیریم، نوع سایت و صفحه‌های اصلی را برای ما بفرستید."
        ],
        "links": [
          {
            "href": "/fa/services/web-development/",
            "label": "طراحی سایت"
          },
          {
            "href": "/fa/blog/website-design-cost/",
            "label": "هزینهٔ طراحی سایت از چه چیزهایی تشکیل می‌شود؟"
          },
          {
            "href": "/fa/blog/wordpress-or-custom-website/",
            "label": "وردپرس یا سایت اختصاصی؟"
          },
          {
            "href": "/fa/blog/corporate-website-checklist/",
            "label": "چک‌لیست سایت شرکتی"
          },
          {
            "href": "/fa/packages/",
            "label": "قیمت طراحی سایت"
          }
        ],
        "faqs": [
          {
            "q": "مراحل طراحی سایت چیست؟",
            "a": "جلسهٔ اول و تعیین هدف، نقشهٔ صفحه‌ها و محتوا، انتخاب روش ساخت (وردپرس یا اختصاصی)، طراحی ظاهر، پیاده‌سازی، سئوی فنی و آماده‌سازی انتشار، تست و تحویل، و در آخر انتشار و ۳۰ روز پشتیبانی."
          },
          {
            "q": "طراحی سایت چقدر طول می‌کشد؟",
            "a": "سایت شرکتی وردپرسی معمولاً ۱۰ تا ۱۵ روز کاری و سایت اختصاصی ۲۰ تا ۵۰ روز کاری، از روزی که محتوا آماده و طرح تأیید شده باشد."
          },
          {
            "q": "متن و عکس سایت را چه کسی آماده می‌کند؟",
            "a": "معمولاً خود کارفرما، چون اطلاعات دقیق کسب‌وکار را دارد. ما ساختار صفحه‌ها و عنوان‌ها را پیشنهاد می‌دهیم تا متن‌ها برای کاربر و گوگل مناسب باشند."
          }
        ]
      },
      "en": {
        "title": "The website design process, step by step: from first call to launch",
        "metaTitle": "Website Design Process: 8 Steps from First Call to Launch",
        "excerpt": "A website project has clear stages: goals, sitemap and content, build approach, visual design, development, technical SEO, testing and launch. This guide explains what each stage produces and what you need to provide.",
        "body": [
          "If this is your first website project, knowing the stages helps you see what to expect each week and where you need to make decisions. This guide walks through the website design process in the order we work.",
          "## 1. First call and goals",
          "First we agree on what the site has to do: present the company, bring in calls and enquiries, sell online or take bookings. The main audience, the languages, competing sites and the budget are settled in the same call. The output is a short list of goals and main pages.",
          "## 2. Sitemap and content",
          "We write the list of pages and the menu order, with a separate page for each important service, because each page can rank for its own search. You usually supply the text, photos and logo. If they aren't ready, start now: missing content is one of the most common reasons a project runs late.",
          "## 3. Choosing how to build it",
          "For a company site, a content site or a standard store, WordPress is faster and cheaper. If the site needs custom logic, user accounts, integrations with other software or very high speed, a custom build with React and Node.js is the better fit. This choice drives both price and timeline.",
          "## 4. Visual design",
          "We start with page layouts (wireframes), then the final design of the home page and one inner page in your brand colours and fonts. Development starts only after you approve them: changes are cheap at this stage and expensive later.",
          "## 5. Development",
          "We build the pages, make them work on mobile, connect forms, call and WhatsApp buttons, and set up the content management panel so your team can change text and images. For an online store, payments and shipping are connected at this stage too.",
          "## 6. Technical SEO and launch preparation",
          "Before launch we check every page's title and description, the URLs, the sitemap, load speed and structured data. The site is connected to Google Search Console and analytics so you know from day one how many people visit and how many get in touch. If you have an existing site, old URLs are redirected to the new ones so you keep your current rankings.",
          "## 7. Testing and handover",
          "We test on mobile and desktop in several browsers, send every form once for real, and run a training session on the admin panel.",
          "## 8. Launch and support",
          "The site goes live on your domain. After launch you can take a monthly Care plan for updates, security and small changes, or run the site yourself.",
          "## The stages at a glance",
          "| Stage | What we need from you | Output |",
          "| First call | Goals, audience and budget | List of goals and pages |",
          "| Sitemap and content | Text, photos and logo | Page map |",
          "| Build approach | Decisions on features | WordPress or custom |",
          "| Visual design | Design approval | Home and inner page designs |",
          "| Development | Quick answers to questions | Site on a staging version |",
          "| SEO and testing | Review of the staging site | Site ready to launch |",
          "| Launch | Domain and hosting access | Live site |",
          "## How long does it take?",
          "Our Launch Site package takes about 3 weeks. Larger custom sites and web apps take longer and get a timeline after the first call. Timelines start once content is ready and the design is approved.",
          "If you'd like a timeline and quote for your site, send us the type of site and its main pages."
        ],
        "links": [
          {
            "href": "/en/services/web-development/",
            "label": "Web development"
          },
          {
            "href": "/en/blog/website-design-cost/",
            "label": "How much does a website cost?"
          },
          {
            "href": "/en/blog/wordpress-or-custom-website/",
            "label": "WordPress or a custom website?"
          },
          {
            "href": "/en/blog/corporate-website-checklist/",
            "label": "Corporate website checklist"
          },
          {
            "href": "/en/packages/",
            "label": "Packages and prices"
          }
        ],
        "faqs": [
          {
            "q": "What are the steps of website design?",
            "a": "First call and goals, sitemap and content, choosing WordPress or a custom build, visual design, development, technical SEO and launch preparation, testing and handover, then launch."
          },
          {
            "q": "How long does it take to design a website?",
            "a": "Our Launch Site package takes about 3 weeks. Larger custom sites take longer and get a timeline after the first call, counted from when content is ready and the design is approved."
          },
          {
            "q": "Who writes the website content?",
            "a": "Usually the client, because you know the business best. We propose the page structure and headings so the text works for visitors and for Google."
          }
        ]
      },
      "ar": {
        "title": "مراحل تصميم الموقع الإلكتروني خطوة بخطوة: من الاجتماع الأول إلى الإطلاق",
        "metaTitle": "مراحل تصميم الموقع الإلكتروني: 8 خطوات من الاجتماع الأول إلى الإطلاق",
        "excerpt": "لمشروع الموقع مراحل واضحة: الأهداف، وخريطة الصفحات والمحتوى، وطريقة البناء، والتصميم، والتطوير، وتحسين محركات البحث التقني، والاختبار والإطلاق. يشرح هذا الدليل ما تنتجه كل مرحلة وما المطلوب منك.",
        "body": [
          "إذا كان هذا أول موقع تطلبه، فمعرفة المراحل تساعدك على فهم ما تنتظره كل أسبوع وأين تحتاج إلى اتخاذ قرار. يشرح هذا الدليل مراحل تصميم الموقع بالترتيب الذي نعمل به.",
          "## 1. الاجتماع الأول وتحديد الأهداف",
          "نتفق أولاً على ما يجب أن يحققه الموقع: تعريف الشركة، أو جلب الاتصالات وطلبات الاستشارة، أو البيع عبر الإنترنت، أو حجز المواعيد. ونحدد في الاجتماع نفسه الجمهور الرئيسي واللغات والمواقع المنافسة والميزانية. والنتيجة قائمة قصيرة بالأهداف والصفحات الرئيسية.",
          "## 2. خريطة الصفحات والمحتوى",
          "نكتب قائمة الصفحات وترتيب القائمة، مع صفحة مستقلة لكل خدمة مهمة، لأن كل صفحة يمكن أن تظهر في Google لبحثها الخاص. عادةً تقدّم أنت النصوص والصور والشعار، وإن لم تكن جاهزة فابدأ بها الآن، لأن تأخر المحتوى من أكثر أسباب تأخر المشاريع شيوعاً.",
          "## 3. اختيار طريقة البناء",
          "لموقع تعريفي أو محتوى أو متجر قياسي، يكون WordPress أسرع وأقل تكلفة. وإذا احتاج الموقع إلى منطق خاص أو حسابات مستخدمين أو ربط ببرامج أخرى أو سرعة عالية جداً، فالبناء المخصص بـ React وNode.js أنسب. ويؤثر هذا الاختيار مباشرة في السعر والمدة.",
          "## 4. التصميم المرئي",
          "نبدأ بتخطيط الصفحات (Wireframe)، ثم التصميم النهائي للصفحة الرئيسية وصفحة داخلية بألوان وخطوط علامتك التجارية. ولا يبدأ التطوير قبل موافقتك، لأن التعديل في هذه المرحلة رخيص وبعد البناء مكلف.",
          "## 5. التطوير",
          "نبني الصفحات ونضبط عرضها على الجوال، ونربط النماذج وأزرار الاتصال وواتساب، ونجهّز لوحة إدارة المحتوى ليغيّر فريقك النصوص والصور بنفسه. وفي المتجر الإلكتروني نربط الدفع والشحن في هذه المرحلة أيضاً.",
          "## 6. تحسين محركات البحث التقني والتحضير للإطلاق",
          "قبل الإطلاق نراجع عنوان ووصف كل صفحة، والروابط، وخريطة الموقع، وسرعة التحميل، والبيانات المنظمة. ونربط الموقع بـ Google Search Console وأداة الإحصاءات لتعرف من اليوم الأول عدد الزوار وعدد من تواصلوا معك. وإن كان لديك موقع سابق، نعيد توجيه الروابط القديمة إلى الجديدة كي لا تخسر ترتيبك الحالي.",
          "## 7. الاختبار والتسليم",
          "نختبر الموقع على الجوال والحاسوب وفي عدة متصفحات، ونرسل كل نموذج مرة فعلية، ونعقد جلسة تدريب على لوحة الإدارة.",
          "## 8. الإطلاق والدعم",
          "يُطلق الموقع على نطاقك. وبعد الإطلاق يمكنك الاشتراك في خطة دعم شهرية للتحديثات والأمان والتعديلات الصغيرة، أو إدارة الموقع بنفسك.",
          "## المراحل باختصار",
          "| المرحلة | المطلوب منك | النتيجة |",
          "| الاجتماع الأول | الأهداف والجمهور والميزانية | قائمة الأهداف والصفحات |",
          "| الخريطة والمحتوى | النصوص والصور والشعار | خريطة الصفحات |",
          "| طريقة البناء | قرارات حول المزايا | WordPress أو بناء مخصص |",
          "| التصميم | الموافقة على التصميم | تصميم الصفحة الرئيسية والداخلية |",
          "| التطوير | إجابات سريعة عن الأسئلة | الموقع على نسخة تجريبية |",
          "| SEO والاختبار | مراجعة النسخة التجريبية | موقع جاهز للإطلاق |",
          "| الإطلاق | الوصول إلى النطاق والاستضافة | موقع منشور |",
          "## كم يستغرق تصميم الموقع؟",
          "تستغرق باقة Launch Site لدينا نحو 3 أسابيع. أما المواقع المخصصة الأكبر وتطبيقات الويب فتستغرق وقتاً أطول ونحدد مدتها بعد الاجتماع الأول. وتُحسب المدة من جاهزية المحتوى والموافقة على التصميم.",
          "إذا أردت جدولاً زمنياً وعرض سعر لموقعك، أرسل لنا نوع الموقع وصفحاته الرئيسية."
        ],
        "links": [
          {
            "href": "/ar/services/web-development/",
            "label": "تطوير المواقع"
          },
          {
            "href": "/ar/blog/website-design-cost/",
            "label": "كم تكلفة بناء موقع إلكتروني؟"
          },
          {
            "href": "/ar/blog/wordpress-or-custom-website/",
            "label": "WordPress أم موقع مخصص؟"
          },
          {
            "href": "/ar/blog/corporate-website-checklist/",
            "label": "قائمة تحقق موقع الشركة"
          },
          {
            "href": "/ar/packages/",
            "label": "الباقات والأسعار"
          }
        ],
        "faqs": [
          {
            "q": "ما مراحل تصميم الموقع الإلكتروني؟",
            "a": "الاجتماع الأول وتحديد الأهداف، وخريطة الصفحات والمحتوى، واختيار WordPress أو البناء المخصص، والتصميم، والتطوير، وتحسين محركات البحث التقني والتحضير للإطلاق، والاختبار والتسليم، ثم الإطلاق."
          },
          {
            "q": "كم يستغرق تصميم الموقع؟",
            "a": "تستغرق باقة Launch Site نحو 3 أسابيع. أما المواقع المخصصة الأكبر فتستغرق وقتاً أطول ونحدد مدتها بعد الاجتماع الأول، محسوبة من جاهزية المحتوى والموافقة على التصميم."
          },
          {
            "q": "من يكتب محتوى الموقع؟",
            "a": "عادةً العميل، لأنه يعرف نشاطه أفضل من أي أحد. ونحن نقترح بنية الصفحات والعناوين لتناسب النصوص الزوار وGoogle."
          }
        ]
      }
    }
  },
  {
    "slug": "what-seo-service-includes",
    "cover": "/blog/what-seo-service-includes.svg",
    "date": "2026-12-26",
    "faDate": "۱۴۰۵/۱۰/۰۵",
    "copy": {
      "fa": {
        "title": "خدمات سئو شامل چه کارهایی است؟ قبل از سپردن سئو سایت چه بپرسیم",
        "metaTitle": "خدمات سئو شامل چه کارهایی است؛ سؤال‌های قبل از قرارداد سئو",
        "excerpt": "سئو فقط کلمهٔ کلیدی و لینک نیست. این راهنما توضیح می‌دهد خدمات سئو در ۲۰۲۶ از چه بخش‌هایی تشکیل می‌شود، از سئوی فنی تا دیده شدن در جواب‌های هوش مصنوعی، و قبل از سپردن سئو چه سؤال‌هایی بپرسید.",
        "body": [
          "وقتی برای سئو سایت از چند شرکت پیشنهاد می‌گیرید، معمولاً با فهرستی از کارها روبه‌رو می‌شوید که مقایسه‌شان سخت است. این راهنما توضیح می‌دهد خدمات سئوی درست از چه بخش‌هایی تشکیل می‌شود، هر بخش چه اثری دارد و قبل از قرارداد چه سؤال‌هایی بپرسید.",
          "## ۱. بررسی فنی سایت",
          "کار با بررسی فنی شروع می‌شود: آیا گوگل می‌تواند همهٔ صفحه‌ها را پیدا و ایندکس کند، صفحهٔ تکراری یا لینک خراب هست، سرعت و تجربهٔ موبایل در چه وضعی است و نقشهٔ سایت و robots.txt درست تنظیم شده‌اند. خروجی این مرحله باید یک فهرست اولویت‌دار باشد، نه گزارشی صدصفحه‌ای که کسی اجرایش نمی‌کند.",
          "## ۲. اصلاح در کد",
          "بیشتر مشکلات فنی در خود کد سایت حل می‌شوند: عنوان و توضیح هر صفحه، آدرس canonical، دادهٔ ساختاریافته (Schema)، سرعت بارگذاری و ساختار لینک‌های داخلی. اگر شرکت سئو به کد سایت دسترسی ندارد یا نمی‌تواند تغییرش دهد، بخش زیادی از کار روی کاغذ می‌ماند.",
          "## ۳. تحقیق کلمات و نقشهٔ صفحه‌ها",
          "تحقیق کلمات یعنی بفهمیم مشتری‌ها با چه عبارت‌هایی دنبال خدمات شما می‌گردند و برای هر عبارت مهم کدام صفحه جواب می‌دهد. اگر برای یک خدمت مهم صفحه‌ای ندارید، باید ساخته شود؛ و اگر چند صفحه برای یک عبارت با هم رقابت می‌کنند، باید یکی شوند.",
          "## ۴. محتوا",
          "محتوای خوب به سؤال واقعی مشتری جواب می‌دهد: قیمت، زمان، مقایسه و مراحل کار. صفحه‌های خدمت را کامل کنید و مقاله‌هایی بنویسید که به همان صفحه‌ها لینک می‌دهند. هر عدد و ادعایی باید واقعی باشد؛ آمار ساختگی هم به اعتماد مشتری آسیب می‌زند و هم به اعتبار سایت.",
          "## ۵. دیده شدن در جواب‌های هوش مصنوعی",
          "حالا بخشی از جستجوها در ChatGPT، Gemini و خلاصه‌های هوش مصنوعی گوگل جواب می‌گیرند. برای اینکه این ابزارها سایت شما را منبع بدانند، جواب‌های کوتاه و روشن بالای صفحه، پرسش‌های متداول، جدول مقایسه، نام نویسنده و اطلاعات یکسان کسب‌وکار در همه‌جا کمک می‌کند. این کار جدا از سئو نیست؛ روی همان پایهٔ فنی و محتوایی ساخته می‌شود.",
          "## ۶. سئوی چندزبانه",
          "اگر سایت به فارسی، انگلیسی یا عربی است، هر زبان باید آدرس جدا، hreflang درست و عنوان و توضیح مخصوص خودش را داشته باشد. ترجمهٔ ماشینی صفحه‌ها کافی نیست؛ هر زبان باید برای جستجوی همان بازار نوشته شود.",
          "## ۷. اندازه‌گیری",
          "Google Search Console و ابزار آمار باید از روز اول وصل باشند تا ببینید سایت برای چه عبارت‌هایی نمایش داده می‌شود، چند نفر کلیک می‌کنند و چند نفر تماس می‌گیرند یا فرم پر می‌کنند. گزارش ماهانه باید همین عددها را نشان دهد، نه فقط فهرست کارهای انجام‌شده.",
          "## سؤال‌هایی که قبل از قرارداد سئو بپرسید",
          "| سؤال | جواب خوب |",
          "| کار از کجا شروع می‌شود؟ | بررسی فنی و فهرست اولویت‌دار |",
          "| اصلاحات فنی را چه کسی در کد انجام می‌دهد؟ | خود تیم سئو، یا با هماهنگی روشن با برنامه‌نویس شما |",
          "| رتبهٔ اول را تضمین می‌کنید؟ | نه؛ کسی نمی‌تواند رتبه را تضمین کند |",
          "| لینک می‌خرید؟ | نه؛ خرید لینک خطر جریمه دارد |",
          "| گزارش ماهانه چه چیزی نشان می‌دهد؟ | نمایش، کلیک و تماس واقعی از Search Console و ابزار آمار |",
          "| نتیجه کی دیده می‌شود؟ | اصلاحات فنی در چند هفته؛ رتبه در کلمات رقابتی معمولاً سه تا شش ماه |",
          "اگر می‌خواهید سایتتان را بررسی کنیم، آدرس سایت و خدمات اصلی‌تان را برای ما بفرستید تا فهرست اولویت‌ها را بگوییم."
        ],
        "links": [
          {
            "href": "/fa/services/seo-services/",
            "label": "خدمات سئو"
          },
          {
            "href": "/fa/blog/multilingual-website-seo/",
            "label": "سئوی سایت چندزبانه"
          },
          {
            "href": "/fa/services/multilingual-website-design/",
            "label": "طراحی سایت چندزبانه"
          },
          {
            "href": "/fa/blog/website-design-cost/",
            "label": "هزینهٔ طراحی سایت از چه چیزهایی تشکیل می‌شود؟"
          }
        ],
        "faqs": [
          {
            "q": "خدمات سئو شامل چه کارهایی است؟",
            "a": "بررسی فنی سایت، اصلاح مشکلات در کد، تحقیق کلمات و نقشهٔ صفحه‌ها، محتوا، آماده‌سازی برای جواب‌های هوش مصنوعی، سئوی چندزبانه و اندازه‌گیری با Search Console و ابزار آمار."
          },
          {
            "q": "نتیجهٔ سئو کی دیده می‌شود؟",
            "a": "اصلاحات فنی معمولاً در چند هفته دیده می‌شوند. رتبه در کلمات رقابتی معمولاً سه تا شش ماه کار پیوسته روی محتوا و لینک لازم دارد."
          },
          {
            "q": "آیا شرکت سئو می‌تواند رتبهٔ اول گوگل را تضمین کند؟",
            "a": "نه. هیچ‌کس نمی‌تواند رتبه را تضمین کند، چون گوگل الگوریتمش را منتشر نمی‌کند. شرکتی که تضمین رتبه می‌دهد یا لینک می‌خرد، سایت شما را در خطر جریمه قرار می‌دهد."
          }
        ]
      },
      "en": {
        "title": "What does an SEO service include? Questions to ask before you hire",
        "metaTitle": "What Does an SEO Service Include? Questions to Ask Before Hiring",
        "excerpt": "SEO isn't just keywords and links. This guide explains what a proper SEO service includes in 2026, from technical fixes to showing up in AI answers, and what to ask before you hire someone.",
        "body": [
          "When you get SEO proposals from several companies, you usually face lists of tasks that are hard to compare. This guide explains what a proper SEO service is made of, what each part does, and what to ask before you sign.",
          "## 1. Technical audit",
          "The work starts with a technical audit: can Google find and index every page, are there duplicate pages or broken links, how are speed and the mobile experience, and are the sitemap and robots.txt set up correctly. The output should be a prioritized list, not a hundred-page report nobody acts on.",
          "## 2. Fixes in the code",
          "Most technical problems are fixed in the site's code: each page's title and description, canonical URLs, structured data (schema), load speed and internal linking. If the SEO company can't access or change your code, much of the work stays on paper.",
          "## 3. Keyword research and page mapping",
          "Keyword research means finding the phrases customers use to look for your services and which page answers each important phrase. If an important service has no page, one should be built; if several pages compete for one phrase, they should be merged.",
          "## 4. Content",
          "Good content answers real customer questions: price, timeline, comparisons and process. Complete your service pages and write articles that link to them. Every number and claim must be true; fake statistics hurt both customer trust and your site's credibility.",
          "## 5. Showing up in AI answers",
          "A growing share of searches are now answered in ChatGPT, Gemini and Google's AI summaries. To be cited by these tools, short clear answers at the top of pages, FAQs, comparison tables, named authors and consistent business details everywhere all help. This isn't separate from SEO; it's built on the same technical and content foundation.",
          "## 6. Multilingual SEO",
          "If your site is in English and Arabic, each language needs its own URLs, correct hreflang, and its own titles and descriptions. Machine-translating pages isn't enough; each language should be written for searches in its own market.",
          "## 7. Measurement",
          "Google Search Console and analytics should be connected from day one so you can see which phrases the site appears for, how many people click, and how many call or fill in a form. The monthly report should show these numbers, not just a list of completed tasks.",
          "## Questions to ask before you hire",
          "| Question | A good answer |",
          "| Where does the work start? | A technical audit and a prioritized list |",
          "| Who makes the technical fixes in the code? | The SEO team itself, or in clear coordination with your developer |",
          "| Do you guarantee the top position? | No; nobody can guarantee rankings |",
          "| Do you buy links? | No; buying links risks a penalty |",
          "| What does the monthly report show? | Real impressions, clicks and leads from Search Console and analytics |",
          "| When will we see results? | Technical fixes within weeks; competitive rankings usually take 3 to 6 months |",
          "If you'd like us to review your site, send us its address and your main services and we'll tell you the priorities."
        ],
        "links": [
          {
            "href": "/en/services/seo-services/",
            "label": "SEO services"
          },
          {
            "href": "/en/blog/multilingual-website-seo/",
            "label": "Multilingual website SEO"
          },
          {
            "href": "/en/services/multilingual-website-design/",
            "label": "Multilingual website design"
          },
          {
            "href": "/en/blog/website-design-cost/",
            "label": "How much does a website cost?"
          }
        ],
        "faqs": [
          {
            "q": "What does an SEO service include?",
            "a": "A technical audit, fixes in the code, keyword research and page mapping, content, preparation for AI answers, multilingual SEO, and measurement with Search Console and analytics."
          },
          {
            "q": "How long does SEO take to show results?",
            "a": "Technical fixes are often picked up within weeks. Rankings for competitive terms usually take three to six months of steady work on content and links."
          },
          {
            "q": "Can an SEO company guarantee the top position on Google?",
            "a": "No. Nobody can guarantee rankings, because Google doesn't publish its algorithm. A company that guarantees rankings or buys links puts your site at risk of a penalty."
          }
        ]
      },
      "ar": {
        "title": "ماذا تشمل خدمات تحسين محركات البحث؟ أسئلة قبل التعاقد",
        "metaTitle": "ماذا تشمل خدمات SEO؟ أسئلة تطرحها قبل التعاقد",
        "excerpt": "تحسين محركات البحث ليس كلمات مفتاحية وروابط فقط. يشرح هذا الدليل ما تشمله خدمة SEO الصحيحة في 2026، من الإصلاحات التقنية إلى الظهور في إجابات الذكاء الاصطناعي، وما تسأله قبل التعاقد.",
        "body": [
          "عندما تتلقى عروض SEO من عدة شركات، تواجه عادة قوائم مهام يصعب مقارنتها. يشرح هذا الدليل مكونات خدمة تحسين محركات البحث الصحيحة، وأثر كل جزء، وما تسأله قبل التوقيع.",
          "## 1. التدقيق التقني",
          "يبدأ العمل بتدقيق تقني: هل يستطيع Google العثور على كل الصفحات وفهرستها، وهل توجد صفحات مكررة أو روابط معطلة، وما حال السرعة وتجربة الجوال، وهل خريطة الموقع وملف robots.txt مضبوطان. ويجب أن يكون الناتج قائمة أولويات، لا تقريراً من مئة صفحة لا ينفذه أحد.",
          "## 2. الإصلاحات في الكود",
          "تُحل معظم المشكلات التقنية في كود الموقع نفسه: عنوان ووصف كل صفحة، والروابط الأساسية canonical، والبيانات المنظمة (Schema)، وسرعة التحميل، والروابط الداخلية. وإذا لم تستطع شركة SEO الوصول إلى الكود أو تعديله، يبقى جزء كبير من العمل على الورق.",
          "## 3. بحث الكلمات المفتاحية وتوزيع الصفحات",
          "بحث الكلمات المفتاحية يعني معرفة العبارات التي يستخدمها العملاء للبحث عن خدماتك، وأي صفحة تجيب عن كل عبارة مهمة. وإذا لم تكن لخدمة مهمة صفحة، فيجب بناؤها؛ وإذا تنافست عدة صفحات على عبارة واحدة، فيجب دمجها.",
          "## 4. المحتوى",
          "المحتوى الجيد يجيب عن أسئلة العملاء الحقيقية: السعر والمدة والمقارنات وخطوات العمل. أكمل صفحات الخدمات واكتب مقالات تربط بها. ويجب أن يكون كل رقم وادعاء حقيقياً؛ فالإحصاءات المختلقة تضر بثقة العملاء وبمصداقية موقعك معاً.",
          "## 5. الظهور في إجابات الذكاء الاصطناعي",
          "باتت نسبة متزايدة من عمليات البحث تُجاب في ChatGPT وGemini وملخصات Google بالذكاء الاصطناعي. ولكي تستشهد هذه الأدوات بموقعك، تساعد الإجابات القصيرة الواضحة في أعلى الصفحات، والأسئلة الشائعة، وجداول المقارنة، وأسماء الكتّاب، وتطابق بيانات النشاط في كل مكان. وهذا ليس منفصلاً عن SEO، بل يُبنى على الأساس التقني والمحتوى نفسه.",
          "## 6. تحسين محركات البحث متعدد اللغات",
          "إذا كان موقعك بالعربية والإنجليزية، فكل لغة تحتاج إلى روابط مستقلة وhreflang صحيح وعناوين وأوصاف خاصة بها. والترجمة الآلية للصفحات لا تكفي؛ يجب أن تُكتب كل لغة لعمليات البحث في سوقها.",
          "## 7. القياس",
          "يجب ربط Google Search Console وأدوات التحليلات من اليوم الأول لترى العبارات التي يظهر لها الموقع، وكم شخصاً ينقر، وكم يتصل أو يملأ نموذجاً. ويجب أن يعرض التقرير الشهري هذه الأرقام، لا قائمة المهام المنجزة فقط.",
          "## أسئلة تطرحها قبل التعاقد",
          "| السؤال | الإجابة الجيدة |",
          "| من أين يبدأ العمل؟ | تدقيق تقني وقائمة أولويات |",
          "| من ينفذ الإصلاحات التقنية في الكود؟ | فريق SEO نفسه، أو بتنسيق واضح مع مطورك |",
          "| هل تضمنون المركز الأول؟ | لا؛ لا أحد يستطيع ضمان الترتيب |",
          "| هل تشترون روابط؟ | لا؛ شراء الروابط يعرّض الموقع للعقوبة |",
          "| ماذا يعرض التقرير الشهري؟ | مرات الظهور والنقرات والعملاء الفعليون من Search Console والتحليلات |",
          "| متى نرى النتائج؟ | الإصلاحات التقنية خلال أسابيع؛ الترتيب التنافسي عادة من 3 إلى 6 أشهر |",
          "إذا أردت أن نراجع موقعك، أرسل لنا عنوانه وخدماتك الرئيسية وسنخبرك بالأولويات."
        ],
        "links": [
          {
            "href": "/ar/services/seo-services/",
            "label": "خدمات تحسين محركات البحث"
          },
          {
            "href": "/ar/blog/multilingual-website-seo/",
            "label": "تحسين محركات البحث للمواقع متعددة اللغات"
          },
          {
            "href": "/ar/services/multilingual-website-design/",
            "label": "تصميم المواقع متعددة اللغات"
          },
          {
            "href": "/ar/blog/website-design-cost/",
            "label": "كم تكلفة بناء موقع إلكتروني؟"
          }
        ],
        "faqs": [
          {
            "q": "ماذا تشمل خدمات تحسين محركات البحث؟",
            "a": "تدقيقاً تقنياً، وإصلاحات في الكود، وبحث الكلمات المفتاحية وتوزيع الصفحات، والمحتوى، والتهيئة لإجابات الذكاء الاصطناعي، وتحسيناً متعدد اللغات، وقياساً عبر Search Console والتحليلات."
          },
          {
            "q": "متى تظهر نتائج SEO؟",
            "a": "الإصلاحات التقنية تظهر غالباً خلال أسابيع، أما الترتيب في الكلمات التنافسية فيحتاج عادة من ثلاثة إلى ستة أشهر من العمل المستمر."
          },
          {
            "q": "هل تستطيع شركة SEO ضمان المركز الأول في Google؟",
            "a": "لا. لا أحد يستطيع ضمان الترتيب لأن Google لا ينشر خوارزميته. والشركة التي تضمن الترتيب أو تشتري الروابط تعرّض موقعك لخطر العقوبة."
          }
        ]
      }
    }
  },
  {
    "slug": "corporate-website-checklist",
    "cover": "/blog/corporate-website-checklist.svg",
    "date": "2026-12-24",
    "faDate": "۱۴۰۵/۱۰/۰۳",
    "copy": {
      "fa": {
        "title": "سایت شرکتی چه صفحه‌هایی لازم دارد؟ چک‌لیست محتوا قبل از طراحی",
        "metaTitle": "سایت شرکتی چه صفحاتی لازم دارد؛ چک‌لیست طراحی سایت شرکتی",
        "excerpt": "سایت شرکتی خوب به بازدیدکننده می‌گوید شما چه کار می‌کنید، چرا می‌شود به شما اعتماد کرد و قدم بعدی چیست. این چک‌لیست صفحه‌ها و محتوایی را مرور می‌کند که قبل از شروع طراحی سایت شرکتی باید آماده کنید.",
        "body": [
          "بیشتر کسانی که سایت شرکت شما را باز می‌کنند، در چند ثانیه دنبال جواب سه سؤال هستند: این شرکت دقیقاً چه کار می‌کند، چرا به آن اعتماد کنم و حالا چطور با آن تماس بگیرم. سایت شرکتی خوب این سه جواب را روشن و سریع می‌دهد. این چک‌لیست را بر اساس بستهٔ طراحی سایت شرکتی پارسیان آی‌تی نوشته‌ایم تا قبل از شروع بدانید چه صفحه‌ها و چه محتوایی لازم است.",
          "## ۱. صفحهٔ اصلی",
          "صفحهٔ اصلی باید در یک جمله بگوید چه کار می‌کنید و برای چه کسی. زیر آن خدمات اصلی، چند نمونه‌کار یا مشتری واقعی و یک دکمهٔ روشن برای درخواست مشاوره یا تماس بیاید. از اسلایدرهای سنگین و جمله‌های کلی مثل «ما بهترین هستیم» پرهیز کنید.",
          "## ۲. یک صفحه برای هر خدمت",
          "به‌جای یک صفحهٔ کلی «خدمات»، برای هر خدمت اصلی صفحهٔ جدا بسازید: این خدمت چیست، برای چه کسی مناسب است، چه چیزی تحویل می‌دهید، چقدر طول می‌کشد و قدم بعدی چیست. مشتری‌ها معمولاً نام خدمت را جستجو می‌کنند، پس این صفحه‌ها بیشترین شانس دیده شدن در گوگل را دارند.",
          "## ۳. نمونه‌کار و مشتریان",
          "نمونه‌کار واقعی قوی‌ترین دلیل اعتماد است. برای هر پروژه بنویسید مشتری چه مشکلی داشت، شما چه کردید و نتیجه چه شد. نام یا لوگوی مشتری را فقط با اجازهٔ خودش بیاورید و هرگز نظر یا آمار ساختگی نگذارید.",
          "## ۴. دربارهٔ ما و تیم",
          "صفحهٔ «دربارهٔ ما» بگوید شرکت از چه سالی کار می‌کند، چه کسانی آن را اداره می‌کنند و چه چیزی شما را متفاوت می‌کند. عکس واقعی از تیم و مدیران، به‌جای عکس‌های آماده، اعتماد بیشتری می‌سازد.",
          "## ۵. تماس و درخواست مشاوره",
          "صفحهٔ تماس باید شماره تلفن قابل کلیک، واتس‌اپ یا پیام‌رسان، ایمیل، آدرس دقیق با لینک نقشه و ساعت کاری داشته باشد. فرم درخواست را کوتاه نگه دارید: نام، شماره تماس و یک خط دربارهٔ نیاز کافی است. همین اطلاعات تماس را پایین همهٔ صفحه‌ها هم بیاورید.",
          "## ۶. مقاله‌ها و پرسش‌های متداول",
          "بخش مقالات کمک می‌کند کسانی که سؤالشان را جستجو می‌کنند به سایت شما برسند. با چند مقاله که به سؤال‌های واقعی مشتریان جواب می‌دهد شروع کنید. صفحهٔ پرسش‌های متداول هم سؤال‌های تکراری را پیش از تماس جواب می‌دهد.",
          "## ۷. فنی و سئو",
          "سایت باید روی گوشی سریع باز شود، هر صفحه عنوان و توضیح خودش را داشته باشد و نقشهٔ سایت و دادهٔ ساختاریافته برای گوگل آماده باشد. Google Search Console و ابزار آمار را از روز اول وصل کنید تا بدانید بازدیدکننده‌ها از کجا می‌آیند.",
          "## خلاصهٔ چک‌لیست",
          "| صفحه | چه چیزی لازم است |",
          "| صفحهٔ اصلی | یک جملهٔ روشن دربارهٔ کار شما، خدمات اصلی، نمونه‌کار، دکمهٔ تماس |",
          "| صفحهٔ خدمت | چیست، برای چه کسی، چه تحویل می‌دهید، زمان، قدم بعدی |",
          "| نمونه‌کار | مشکل، راه‌حل، نتیجه؛ نام مشتری فقط با اجازه |",
          "| دربارهٔ ما | سابقه، مدیران، تفاوت شما، عکس واقعی |",
          "| تماس | تلفن قابل کلیک، واتس‌اپ، آدرس و نقشه، ساعت کاری، فرم کوتاه |",
          "| مقالات و پرسش‌ها | جواب سؤال‌های واقعی مشتریان |",
          "| فنی | سرعت، موبایل، عنوان و توضیح هر صفحه، نقشهٔ سایت |",
          "در تعرفهٔ آذر ۱۴۰۵ پارسیان آی‌تی، سایت شرکتی وردپرسی از ۲۵ میلیون تومان و اختصاصی با React و Node.js از ۵۵ میلیون تومان شروع می‌شود و بستهٔ پایه تا ۸ صفحه، فرم درخواست، بخش مقالات و پنل مدیریت را دارد. متن و تصاویر را در قیمت پایه خودتان می‌دهید؛ اگر بخواهید، نگارش محتوای هر صفحه هم جدا قیمت دارد. برای برآورد دقیق سایت شرکت خودتان، نیازتان را برای ما بفرستید."
        ],
        "links": [
          {
            "href": "/fa/services/corporate-website-design/",
            "label": "طراحی سایت شرکتی"
          },
          {
            "href": "/fa/packages/",
            "label": "جدول کامل قیمت طراحی سایت"
          },
          {
            "href": "/fa/blog/website-design-cost/",
            "label": "هزینهٔ طراحی سایت از چه چیزهایی تشکیل می‌شود؟"
          },
          {
            "href": "/fa/blog/wordpress-or-custom-website/",
            "label": "وردپرس یا سایت اختصاصی؟"
          }
        ],
        "faqs": [
          {
            "q": "سایت شرکتی چه صفحه‌هایی باید داشته باشد؟",
            "a": "صفحهٔ اصلی، یک صفحه برای هر خدمت اصلی، نمونه‌کار، دربارهٔ ما، تماس با فرم کوتاه درخواست، و بخش مقالات و پرسش‌های متداول."
          },
          {
            "q": "متن سایت شرکتی را چه کسی می‌نویسد؟",
            "a": "در بستهٔ پایهٔ پارسیان آی‌تی، متن و تصاویر را خود شما می‌دهید. اگر متن ندارید، نگارش محتوای هر صفحه را می‌شود جدا به پروژه اضافه کرد تا سایت با صفحهٔ خالی منتشر نشود."
          },
          {
            "q": "قیمت طراحی سایت شرکتی چقدر است؟",
            "a": "در تعرفهٔ آذر ۱۴۰۵ پارسیان آی‌تی، سایت شرکتی وردپرسی از ۲۵ میلیون تومان و اختصاصی با React و Node.js از ۵۵ میلیون تومان شروع می‌شود. بستهٔ پایه تا ۸ صفحه، فرم درخواست، بخش مقالات و پنل مدیریت را دارد."
          }
        ]
      },
      "en": {
        "title": "What pages does a corporate website need? A content checklist before you build",
        "metaTitle": "Corporate Website Checklist: The Pages and Content You Need",
        "excerpt": "A good company website tells visitors what you do, why they can trust you and what to do next. This checklist covers the pages and content to prepare before you start building a corporate website.",
        "body": [
          "Most people who open your company's website are looking for answers to three questions within seconds: what exactly does this company do, why should I trust it, and how do I get in touch now. A good corporate website answers all three clearly and quickly. We wrote this checklist from Parsian IT's corporate website package so you know which pages and content you need before you start.",
          "## 1. Home page",
          "The home page should say in one sentence what you do and for whom. Below that, show your main services, a few real projects or clients, and one clear button to request a consultation or get in touch. Avoid heavy sliders and generic lines like \"we are the best\".",
          "## 2. A page for each service",
          "Instead of one general Services page, give each main service its own page: what it is, who it's for, what you deliver, how long it takes and what the next step is. Clients often search for the service by name, so these pages have the best chance of being found on Google.",
          "## 3. Projects and clients",
          "Real projects are the strongest reason to trust you. For each project, write what problem the client had, what you did and what the result was. Show a client's name or logo only with their permission, and never publish fake reviews or statistics.",
          "## 4. About and team",
          "The About page should say how long the company has been working, who runs it and what makes you different. Real photos of the team and leadership build more trust than stock images.",
          "## 5. Contact and consultation requests",
          "The Contact page needs a clickable phone number, WhatsApp, email, the exact address with a map link, and opening hours. Keep the request form short: name, phone number and one line about the need is enough. Repeat the contact details in the footer of every page.",
          "## 6. Articles and FAQ",
          "An articles section helps people who search for their question find your site. Start with a few articles that answer real client questions. An FAQ page answers repeated questions before people call.",
          "## 7. Technical and SEO",
          "The site should load fast on a phone, every page should have its own title and description, and a sitemap and structured data should be ready for Google. Connect Google Search Console and analytics from day one so you know where visitors come from. If you serve clients in English and Arabic, plan both languages from the start.",
          "## Checklist summary",
          "| Page | What it needs |",
          "| Home | One clear sentence about what you do, main services, projects, contact button |",
          "| Service page | What it is, who it's for, what you deliver, timeline, next step |",
          "| Projects | Problem, solution, result; client name only with permission |",
          "| About | History, leadership, what makes you different, real photos |",
          "| Contact | Clickable phone, WhatsApp, address and map, hours, a short form |",
          "| Articles and FAQ | Answers to real client questions |",
          "| Technical | Speed, mobile, a title and description per page, sitemap |",
          "If you'd like a fixed quote for your company website, send us what you need. Our fixed-price Launch Site package covers 5 to 8 pages, UI design, a CMS, basic SEO and a lead form."
        ],
        "links": [
          {
            "href": "/en/services/corporate-website-design/",
            "label": "Corporate website design"
          },
          {
            "href": "/en/packages/",
            "label": "Fixed-price packages"
          },
          {
            "href": "/en/blog/website-design-cost/",
            "label": "How much does a website cost?"
          },
          {
            "href": "/en/blog/wordpress-or-custom-website/",
            "label": "WordPress or a custom website?"
          }
        ],
        "faqs": [
          {
            "q": "What pages should a corporate website have?",
            "a": "A home page, a page for each main service, projects, About, Contact with a short request form, and an articles and FAQ section."
          },
          {
            "q": "Who writes the content for a company website?",
            "a": "Usually the company provides the text and photos. If you don't have them, content writing can be added to the project so the site doesn't launch with empty pages."
          },
          {
            "q": "How much does a corporate website cost?",
            "a": "Parsian IT's fixed-price Launch Site package, 5 to 8 pages with UI design, a CMS, basic SEO and a lead form, is $2,500 and takes 3 weeks."
          }
        ]
      },
      "ar": {
        "title": "ما الصفحات التي يحتاجها موقع الشركة؟ قائمة المحتوى قبل البناء",
        "metaTitle": "قائمة موقع الشركة: الصفحات والمحتوى الذي تحتاجه",
        "excerpt": "موقع الشركة الجيد يخبر الزائر بما تفعله ولماذا يمكنه الوثوق بك وما الخطوة التالية. تستعرض هذه القائمة الصفحات والمحتوى الذي تجهزه قبل بدء بناء موقع الشركة.",
        "body": [
          "معظم من يفتحون موقع شركتك يبحثون خلال ثوانٍ عن إجابات ثلاثة أسئلة: ماذا تفعل هذه الشركة بالضبط، ولماذا أثق بها، وكيف أتواصل معها الآن. موقع الشركة الجيد يجيب عن الثلاثة بوضوح وسرعة. كتبنا هذه القائمة من باقة مواقع الشركات في بارسيان آي تي لتعرف الصفحات والمحتوى اللازم قبل البدء.",
          "## 1. الصفحة الرئيسية",
          "يجب أن تقول الصفحة الرئيسية في جملة واحدة ماذا تفعل ولمن. وتحتها خدماتك الرئيسية وبعض المشاريع أو العملاء الحقيقيين وزر واضح لطلب استشارة أو التواصل. وتجنب شرائح العرض الثقيلة والعبارات العامة مثل «نحن الأفضل».",
          "## 2. صفحة لكل خدمة",
          "بدلاً من صفحة خدمات عامة واحدة، خصص لكل خدمة رئيسية صفحتها: ما هي، ولمن تناسب، وماذا تسلّم، وكم تستغرق، وما الخطوة التالية. يبحث العملاء غالباً عن الخدمة باسمها، لذا فهذه الصفحات لديها أفضل فرصة للظهور في Google.",
          "## 3. المشاريع والعملاء",
          "المشاريع الحقيقية أقوى سبب للثقة. اكتب لكل مشروع ما المشكلة التي واجهها العميل وما الذي فعلته وما النتيجة. واعرض اسم العميل أو شعاره بإذنه فقط، ولا تنشر أبداً آراء أو إحصاءات مختلقة.",
          "## 4. من نحن والفريق",
          "يجب أن تقول صفحة «من نحن» منذ متى تعمل الشركة ومن يديرها وما الذي يميزك. والصور الحقيقية للفريق والإدارة تبني ثقة أكبر من الصور الجاهزة.",
          "## 5. التواصل وطلب الاستشارة",
          "تحتاج صفحة التواصل إلى رقم هاتف قابل للنقر وواتساب وبريد إلكتروني والعنوان الدقيق مع رابط الخريطة وساعات العمل. اجعل نموذج الطلب قصيراً: الاسم ورقم الهاتف وسطر عن الحاجة يكفي. وكرر بيانات التواصل في أسفل كل صفحة.",
          "## 6. المقالات والأسئلة الشائعة",
          "يساعد قسم المقالات من يبحثون عن أسئلتهم في الوصول إلى موقعك. ابدأ ببعض المقالات التي تجيب عن أسئلة العملاء الحقيقية. وصفحة الأسئلة الشائعة تجيب عن الأسئلة المتكررة قبل الاتصال.",
          "## 7. الجانب التقني وتحسين محركات البحث",
          "يجب أن يفتح الموقع بسرعة على الهاتف، وأن يكون لكل صفحة عنوانها ووصفها، وأن تكون خريطة الموقع والبيانات المنظمة جاهزة لـ Google. واربط Google Search Console وأدوات التحليلات من اليوم الأول لتعرف من أين يأتي الزوار. وإذا كنت تخدم عملاء بالعربية والإنجليزية، فخطط للغتين من البداية.",
          "## ملخص القائمة",
          "| الصفحة | ما تحتاجه |",
          "| الرئيسية | جملة واضحة عما تفعله، الخدمات الرئيسية، المشاريع، زر التواصل |",
          "| صفحة الخدمة | ما هي، لمن تناسب، ماذا تسلّم، المدة، الخطوة التالية |",
          "| المشاريع | المشكلة، الحل، النتيجة؛ اسم العميل بإذنه فقط |",
          "| من نحن | التاريخ، الإدارة، ما يميزك، صور حقيقية |",
          "| التواصل | هاتف قابل للنقر، واتساب، العنوان والخريطة، الساعات، نموذج قصير |",
          "| المقالات والأسئلة | إجابات عن أسئلة العملاء الحقيقية |",
          "| الجانب التقني | السرعة، الجوال، عنوان ووصف لكل صفحة، خريطة الموقع |",
          "إذا أردت عرض سعر ثابتاً لموقع شركتك، أرسل لنا احتياجاتك. تشمل باقة موقع الإطلاق بسعر ثابت من 5 إلى 8 صفحات وتصميم الواجهات ونظام إدارة محتوى وتهيئة أساسية لمحركات البحث ونموذجاً للعملاء المحتملين."
        ],
        "links": [
          {
            "href": "/ar/services/corporate-website-design/",
            "label": "تصميم مواقع الشركات"
          },
          {
            "href": "/ar/packages/",
            "label": "باقات بأسعار ثابتة"
          },
          {
            "href": "/ar/blog/website-design-cost/",
            "label": "كم تكلفة بناء موقع إلكتروني؟"
          },
          {
            "href": "/ar/blog/wordpress-or-custom-website/",
            "label": "ووردبريس أم موقع مخصص؟"
          }
        ],
        "faqs": [
          {
            "q": "ما الصفحات التي يجب أن يتضمنها موقع الشركة؟",
            "a": "الصفحة الرئيسية، وصفحة لكل خدمة رئيسية، والمشاريع، ومن نحن، والتواصل مع نموذج طلب قصير، وقسم للمقالات والأسئلة الشائعة."
          },
          {
            "q": "من يكتب محتوى موقع الشركة؟",
            "a": "عادة تقدم الشركة النصوص والصور. وإذا لم تكن لديك، يمكن إضافة كتابة المحتوى إلى المشروع حتى لا يُطلق الموقع بصفحات فارغة."
          },
          {
            "q": "كم تكلفة موقع الشركة؟",
            "a": "باقة موقع الإطلاق بسعر ثابت من بارسيان آي تي، من 5 إلى 8 صفحات بتصميم واجهات ونظام إدارة محتوى وتهيئة أساسية لمحركات البحث ونموذج للعملاء المحتملين، سعرها $2,500 وتستغرق 3 أسابيع."
          }
        ]
      }
    }
  },
  {
    "slug": "medical-website-checklist",
    "cover": "/blog/medical-website-checklist.svg",
    "date": "2026-12-24",
    "faDate": "۱۴۰۵/۱۰/۰۳",
    "copy": {
      "en": {
        "title": "What should a medical or clinic website include? A checklist before you build",
        "metaTitle": "Medical & Clinic Website Checklist: What Pages You Need",
        "excerpt": "A good medical website does three things well: it reassures patients they've found the right doctor, answers their question, and makes booking easy. This checklist covers what a clinic, practice or dental website needs.",
        "body": [
          "Patients looking for a doctor or clinic usually search on their phone, open a few sites and decide within seconds. A good medical website does three things well: it reassures patients they've found the right doctor, answers their question, and makes booking an appointment easy. We wrote this checklist from Parsian IT's medical website package.",
          "## 1. A page for each doctor",
          "Give every doctor their own page: specialty, background and qualifications, the services they provide, the days and hours they see patients, and a real photo. Patients often search for a doctor by name, so these pages have the best chance of being found on Google. Write the name and specialty the same way everywhere: on the site, on maps and on social media.",
          "## 2. A page for each service",
          "Instead of one general Services page, give each main service its own page: what it is, who it's for, what the steps are, and what to do before and after. Patients arrive on these pages with a question, so put the answer at the top in plain language.",
          "## 3. An easy way to request an appointment",
          "The appointment button should be visible on every page. Keep the form short: name, phone number, service or doctor, and a preferred time is enough. Make the phone number clickable, and if you answer on WhatsApp, add a button for it. Online booking with a calendar and your own rules can be added later; to start, a request form that reaches reception quickly is usually enough.",
          "## 4. Address, map and opening hours",
          "Put the exact address, a Google Maps link, opening hours and contact details on the Contact page and in the footer of every page. Register the same details on Google Maps and keep them identical everywhere. That consistency matters for local searches like \"dentist near me\".",
          "## 5. Articles that answer patients' questions",
          "An articles section helps patients who search for their question find your site. Have each article written or reviewed by a doctor and show their name on it. Avoid promising guaranteed results, disparaging comparisons and unsourced claims, and follow the medical advertising rules in your country.",
          "## 6. Trust and privacy",
          "Licences and qualifications, real photos of the clinic and team, and genuine patient reviews shared with their permission build trust. Never publish fake reviews or statistics. Collect only the information you need through forms, run the site on HTTPS, and limit access to requests to the people responsible for them.",
          "## 7. Speed and mobile",
          "Most patients arrive on a phone. Pages should load fast, text should be easy to read, and the call and booking buttons should be visible without much scrolling. Compress images and avoid heavy sliders at the top of the page.",
          "## Checklist summary",
          "| Section | What it needs |",
          "| Doctor page | Specialty, background, services, hours, a real photo |",
          "| Service page | Plain explanation, who it's for, steps, before and after care |",
          "| Appointments | Button on every page, a short form, a clickable phone number |",
          "| Address and map | Exact address, Google Maps, opening hours, identical everywhere |",
          "| Articles | Written or reviewed by a doctor, no guaranteed results |",
          "| Trust | Licences, real photos, genuine reviews with patient permission |",
          "| Technical | Speed, mobile, HTTPS, technical SEO |",
          "Parsian IT's medical website package includes doctor and service pages, health articles and an appointment request form; online booking with your own rules is scoped separately. If you'd like an estimate for your clinic or practice, send us what you need."
        ],
        "links": [
          {
            "href": "/en/services/medical-website-design/",
            "label": "Medical and clinic website design"
          },
          {
            "href": "/en/packages/",
            "label": "Fixed-price packages"
          },
          {
            "href": "/en/services/seo-services/",
            "label": "SEO services"
          },
          {
            "href": "/en/blog/wordpress-or-custom-website/",
            "label": "WordPress or a custom website?"
          }
        ],
        "faqs": [
          {
            "q": "What pages should a medical website have?",
            "a": "A page for each doctor and each main service, an appointment request page, a Contact page with address, map and opening hours, and an articles section written or reviewed by a doctor."
          },
          {
            "q": "Does a clinic website need online booking?",
            "a": "To start, a short appointment request form that reaches reception quickly and a clickable phone number are usually enough. Online booking with a calendar and your own rules can be added later."
          },
          {
            "q": "Can I publish patient reviews on my clinic website?",
            "a": "Yes, if they are genuine and shared with the patient's permission. Never publish fake reviews or statistics."
          }
        ]
      },
      "ar": {
        "title": "ماذا يجب أن يتضمن موقع طبي أو موقع عيادة؟ قائمة قبل البناء",
        "metaTitle": "قائمة موقع العيادة والموقع الطبي: الصفحات التي تحتاجها",
        "excerpt": "الموقع الطبي الجيد يقوم بثلاثة أمور جيداً: يطمئن المريض أنه وجد الطبيب المناسب، ويجيب عن سؤاله، ويسهّل حجز الموعد. تستعرض هذه القائمة ما يحتاجه موقع العيادة أو العيادة الخاصة أو عيادة الأسنان.",
        "body": [
          "المرضى الذين يبحثون عن طبيب أو عيادة يبحثون عادة من الهاتف، ويفتحون عدة مواقع، ويقررون خلال ثوانٍ. الموقع الطبي الجيد يقوم بثلاثة أمور جيداً: يطمئن المريض أنه وجد الطبيب المناسب، ويجيب عن سؤاله، ويسهّل حجز الموعد. كتبنا هذه القائمة من باقة المواقع الطبية في بارسيان آي تي.",
          "## 1. صفحة لكل طبيب",
          "خصص لكل طبيب صفحته: التخصص والخبرة والمؤهلات والخدمات التي يقدمها وأيام وساعات استقبال المرضى وصورة حقيقية. يبحث المرضى غالباً عن الطبيب باسمه، لذا فهذه الصفحات لديها أفضل فرصة للظهور في Google. واكتب الاسم والتخصص بالطريقة نفسها في كل مكان: في الموقع والخرائط ووسائل التواصل.",
          "## 2. صفحة لكل خدمة",
          "بدلاً من صفحة خدمات عامة واحدة، خصص لكل خدمة رئيسية صفحتها: ما هي، ولمن تناسب، وما خطواتها، وما الذي يجب فعله قبلها وبعدها. يصل المريض إلى هذه الصفحات بسؤاله، فضع الإجابة في أعلى الصفحة بلغة بسيطة.",
          "## 3. طريقة سهلة لطلب موعد",
          "يجب أن يظهر زر طلب الموعد في كل الصفحات. اجعل النموذج قصيراً: الاسم ورقم الهاتف والخدمة أو الطبيب والوقت المفضل تكفي. اجعل رقم الهاتف قابلاً للنقر، وإذا كنت ترد عبر واتساب فأضف زراً له. يمكن إضافة الحجز الإلكتروني بتقويم وقواعدك الخاصة لاحقاً؛ وللبداية يكفي عادة نموذج طلب يصل إلى الاستقبال بسرعة.",
          "## 4. العنوان والخريطة وساعات العمل",
          "ضع العنوان الدقيق ورابط خرائط Google وساعات العمل وطرق التواصل في صفحة التواصل وفي أسفل كل صفحة. سجّل البيانات نفسها في خرائط Google وأبقها متطابقة في كل مكان؛ فهذا التطابق مهم لعمليات البحث المحلية مثل «طبيب أسنان قريب مني».",
          "## 5. مقالات تجيب عن أسئلة المرضى",
          "يساعد قسم المقالات المرضى الذين يبحثون عن أسئلتهم في الوصول إلى موقعك. اجعل كل مقال يكتبه طبيب أو يراجعه، واذكر اسمه عليه. تجنب وعود النتائج المضمونة والمقارنات المسيئة والادعاءات دون مصدر، والتزم بقواعد الإعلان الطبي في بلدك.",
          "## 6. الثقة والخصوصية",
          "التراخيص والمؤهلات والصور الحقيقية للعيادة والفريق وآراء المرضى الحقيقية المنشورة بإذنهم تبني الثقة. لا تنشر أبداً آراء أو إحصاءات مختلقة. اجمع عبر النماذج المعلومات اللازمة فقط، وشغّل الموقع عبر HTTPS، واجعل الوصول إلى الطلبات مقصوراً على المسؤولين عنها.",
          "## 7. السرعة والجوال",
          "يدخل معظم المرضى من الهاتف. يجب أن تفتح الصفحات بسرعة، وأن يكون النص سهل القراءة، وأن يظهر زرا الاتصال والحجز دون تمرير كثير. اضغط الصور وتجنب شرائح العرض الثقيلة في أعلى الصفحة.",
          "## ملخص القائمة",
          "| القسم | ما يحتاجه |",
          "| صفحة الطبيب | التخصص والخبرة والخدمات والساعات وصورة حقيقية |",
          "| صفحة الخدمة | شرح بسيط، لمن تناسب، الخطوات، العناية قبل وبعد |",
          "| المواعيد | زر في كل صفحة، نموذج قصير، رقم هاتف قابل للنقر |",
          "| العنوان والخريطة | عنوان دقيق، خرائط Google، ساعات العمل، متطابقة في كل مكان |",
          "| المقالات | يكتبها طبيب أو يراجعها، دون وعود بنتائج مضمونة |",
          "| الثقة | التراخيص، صور حقيقية، آراء حقيقية بإذن المريض |",
          "| الجانب التقني | السرعة، الجوال، HTTPS، تحسين محركات البحث التقني |",
          "تشمل باقة المواقع الطبية في بارسيان آي تي صفحات الأطباء والخدمات ومقالات صحية ونموذج طلب موعد، ويُقدَّر الحجز الإلكتروني بقواعدك الخاصة بشكل منفصل. إذا أردت تقديراً لعيادتك، أرسل لنا احتياجاتك."
        ],
        "links": [
          {
            "href": "/ar/services/medical-website-design/",
            "label": "تصميم المواقع الطبية ومواقع العيادات"
          },
          {
            "href": "/ar/packages/",
            "label": "باقات بأسعار ثابتة"
          },
          {
            "href": "/ar/services/seo-services/",
            "label": "خدمات تحسين محركات البحث"
          },
          {
            "href": "/ar/blog/wordpress-or-custom-website/",
            "label": "ووردبريس أم موقع مخصص؟"
          }
        ],
        "faqs": [
          {
            "q": "ما الصفحات التي يجب أن يتضمنها الموقع الطبي؟",
            "a": "صفحة لكل طبيب ولكل خدمة رئيسية، وصفحة لطلب الموعد، وصفحة تواصل فيها العنوان والخريطة وساعات العمل، وقسم مقالات يكتبها طبيب أو يراجعها."
          },
          {
            "q": "هل يحتاج موقع العيادة إلى حجز إلكتروني؟",
            "a": "للبداية، يكفي عادة نموذج قصير لطلب الموعد يصل إلى الاستقبال بسرعة ورقم هاتف قابل للنقر. ويمكن إضافة الحجز الإلكتروني بتقويم وقواعدك الخاصة لاحقاً."
          },
          {
            "q": "هل يمكنني نشر آراء المرضى في موقع العيادة؟",
            "a": "نعم، إذا كانت حقيقية ومنشورة بإذن المريض. لا تنشر أبداً آراء أو إحصاءات مختلقة."
          }
        ]
      },
      "fa": {
        "title": "سایت پزشکی و کلینیک چه بخش‌هایی باید داشته باشد؟ چک‌لیست قبل از طراحی",
        "metaTitle": "سایت پزشکی چه بخش‌هایی لازم دارد؛ چک‌لیست طراحی سایت کلینیک",
        "excerpt": "سایت پزشکی خوب باید سه کار را درست انجام دهد: بیمار را مطمئن کند پزشک مناسب را پیدا کرده، به سؤالش جواب بدهد و راه گرفتن نوبت را ساده کند. این چک‌لیست بخش‌های لازم سایت کلینیک، مطب و دندانپزشکی را مرور می‌کند.",
        "body": [
          "بیمارانی که دنبال پزشک یا کلینیک می‌گردند، معمولاً با گوشی جستجو می‌کنند، چند سایت را باز می‌کنند و در چند ثانیه تصمیم می‌گیرند. سایت پزشکی خوب باید سه کار را درست انجام دهد: بیمار را مطمئن کند پزشک مناسب را پیدا کرده، به سؤالش جواب بدهد و راه گرفتن نوبت را ساده کند. این چک‌لیست را بر اساس بستهٔ طراحی سایت پزشکی پارسیان آی‌تی نوشته‌ایم.",
          "## ۱. صفحهٔ جدا برای هر پزشک",
          "برای هر پزشک یک صفحه بسازید: تخصص، سوابق و مدارک، خدماتی که انجام می‌دهد، روزها و ساعت حضور و یک عکس واقعی. بیماران معمولاً نام پزشک را جستجو می‌کنند، پس این صفحه‌ها بیشترین شانس دیده شدن در گوگل را دارند. نام و تخصص را در همه‌جا یکسان بنویسید؛ در سایت، نقشه‌ها و شبکه‌های اجتماعی.",
          "## ۲. صفحه برای هر خدمت",
          "به‌جای یک صفحهٔ کلی «خدمات»، برای هر خدمت اصلی صفحهٔ جدا داشته باشید: این خدمت چیست، برای چه کسی مناسب است، چه مراحلی دارد و قبل و بعد از آن چه باید کرد. بیمار با سؤالش به همین صفحه می‌رسد، پس جواب را بالای صفحه و ساده بنویسید.",
          "## ۳. راه سادهٔ درخواست نوبت",
          "دکمهٔ درخواست نوبت باید در همهٔ صفحه‌ها دیده شود. فرم را کوتاه نگه دارید: نام، شماره تماس، خدمت یا پزشک و زمان پیشنهادی کافی است. شماره تلفن را قابل کلیک بگذارید و اگر واتس‌اپ یا پیام‌رسان دیگری جواب می‌دهید، دکمه‌اش را هم بگذارید. نوبت‌دهی آنلاین با تقویم و قواعد خاص را می‌شود بعداً اضافه کرد؛ برای شروع، فرم درخواستی که سریع به پذیرش برسد معمولاً کافی است.",
          "## ۴. آدرس، نقشه و ساعت کاری",
          "آدرس دقیق، لینک مسیریابی در نشان و بلد، ساعت کاری و راه‌های تماس را در صفحهٔ تماس و پایین همهٔ صفحه‌ها بیاورید. همین اطلاعات را در نقشه‌ها هم ثبت کنید و همه‌جا یکسان نگه دارید؛ این یکسان بودن برای دیده شدن در جستجوهای محلی مثل «دندانپزشک در قم» مهم است.",
          "## ۵. مقاله‌هایی که به سؤال بیمار جواب می‌دهند",
          "بخش مقالات کمک می‌کند بیمارانی که سؤالشان را جستجو می‌کنند به سایت شما برسند. هر مقاله را پزشک بنویسد یا بازبینی کند و نام او زیر مقاله بیاید. از وعدهٔ درمان قطعی، مقایسهٔ تحقیرآمیز با دیگران و ادعاهای بدون منبع پرهیز کنید و قوانین تبلیغات پزشکی را رعایت کنید.",
          "## ۶. اعتماد و حریم خصوصی",
          "مدارک و مجوزها، عکس واقعی از فضای کلینیک و تیم، و نظرهای واقعی بیماران با اجازهٔ خودشان اعتماد می‌سازد. هرگز نظر یا آمار ساختگی نگذارید. اطلاعاتی که از فرم‌ها می‌گیرید را فقط به اندازهٔ لازم جمع کنید، سایت را با HTTPS اجرا کنید و دسترسی به درخواست‌ها را محدود به افراد مسئول نگه دارید.",
          "## ۷. سرعت و موبایل",
          "بیشتر بیماران از گوشی وارد می‌شوند. صفحه‌ها باید سریع باز شوند، متن خوانا باشد و دکمهٔ تماس و نوبت بدون اسکرول زیاد پیدا شود. عکس‌ها را فشرده کنید و از اسلایدرهای سنگین در بالای صفحه پرهیز کنید.",
          "## خلاصهٔ چک‌لیست",
          "| بخش | چه چیزی لازم است |",
          "| صفحهٔ پزشک | تخصص، سوابق، خدمات، ساعت حضور، عکس واقعی |",
          "| صفحهٔ خدمت | توضیح ساده، مناسب برای چه کسی، مراحل، مراقبت قبل و بعد |",
          "| نوبت | دکمه در همهٔ صفحه‌ها، فرم کوتاه، تلفن قابل کلیک |",
          "| آدرس و نقشه | آدرس دقیق، نشان و بلد، ساعت کاری، یکسان در همه‌جا |",
          "| مقالات | نوشته یا بازبینی‌شده توسط پزشک، بدون وعدهٔ قطعی |",
          "| اعتماد | مجوزها، عکس واقعی، نظرهای واقعی با اجازهٔ بیمار |",
          "| فنی | سرعت، موبایل، HTTPS، سئوی فنی |",
          "در تعرفهٔ آذر ۱۴۰۵ پارسیان آی‌تی، سایت پزشکی و کلینیک وردپرسی از ۳۰ میلیون تومان و اختصاصی از ۶۵ میلیون تومان شروع می‌شود و بستهٔ پایه تا ۸ صفحه، معرفی تا ۳ پزشک، مقالات و فرم درخواست نوبت را دارد. اگر می‌خواهید برای کلینیک یا مطب خودتان برآورد دقیق بگیرید، نیازتان را برای ما بفرستید."
        ],
        "links": [
          {
            "href": "/fa/services/medical-website-design/",
            "label": "طراحی سایت پزشکی و کلینیک"
          },
          {
            "href": "/fa/packages/",
            "label": "جدول کامل قیمت طراحی سایت"
          },
          {
            "href": "/fa/services/seo-services/",
            "label": "خدمات سئو"
          },
          {
            "href": "/fa/blog/website-design-cost/",
            "label": "هزینهٔ طراحی سایت از چه چیزهایی تشکیل می‌شود؟"
          }
        ],
        "faqs": [
          {
            "q": "سایت پزشکی چه صفحه‌هایی باید داشته باشد؟",
            "a": "صفحهٔ جدا برای هر پزشک و هر خدمت اصلی، صفحهٔ درخواست نوبت، تماس با آدرس و نقشه و ساعت کاری، و بخش مقالاتی که پزشک نوشته یا بازبینی کرده است."
          },
          {
            "q": "برای سایت کلینیک نوبت‌دهی آنلاین لازم است؟",
            "a": "برای شروع، یک فرم کوتاه درخواست نوبت که سریع به پذیرش برسد و تلفن قابل کلیک معمولاً کافی است. نوبت‌دهی آنلاین با تقویم و قواعد خاص را می‌شود بعداً اضافه کرد."
          },
          {
            "q": "قیمت طراحی سایت پزشکی چقدر است؟",
            "a": "در تعرفهٔ آذر ۱۴۰۵ پارسیان آی‌تی، سایت پزشکی و کلینیک وردپرسی از ۳۰ میلیون تومان و اختصاصی با React و Node.js از ۶۵ میلیون تومان شروع می‌شود."
          }
        ]
      }
    }
  },
  {
    "slug": "multilingual-website-seo",
    "cover": "/blog/multilingual-website-seo.svg",
    "date": "2026-12-20",
    "faDate": "۱۴۰۵/۰۹/۲۹",
    "copy": {
      "en": {
        "title": "Multilingual website SEO: how to get your English and Arabic pages found on Google",
        "metaTitle": "Multilingual Website SEO: hreflang, URLs and RTL Done Right",
        "excerpt": "Adding a second language does not make it visible on Google. This guide covers URL structure, hreflang, localized titles and right-to-left layout, so each language is found in its own market.",
        "body": [
          "Many companies selling across the Gulf and beyond have launched an English or Arabic version of their website, yet that version gets almost no visits from Google. The problem is rarely the translation; it is the structure. Google has to understand which language each page is in, where its other versions are and who should see it. This guide is based on how we built Parsian IT's own site in English, Arabic and Persian.",
          "## 1. Give every language its own URL",
          "If the language switches with a button but the URL stays the same, Google usually sees only one version. Each language needs its own address. The most common and simplest setup is a language folder on the same domain, such as example.com/en/ and example.com/ar/. It keeps the domain's authority shared across languages and is easy to manage. Translation widgets that swap text in the browser do not create new pages for search.",
          "## 2. Set up hreflang correctly",
          "hreflang tells Google which versions a page has in other languages. Each page should point to every version, including itself, and the links must go both ways: if the English page points to Arabic, the Arabic page must point back to English. Mark one version as x-default. Common mistakes:",
          "- Pointing to the home page instead of the same page in the other language.",
          "- Pointing to URLs that redirect or return 404.",
          "- Missing return links from the other version.",
          "- Wrong codes, such as a country code where a language code belongs.",
          "Each version also needs its own canonical, not a canonical to the main language; otherwise Google treats the others as duplicates.",
          "## 3. Write titles for how each market searches",
          "A word-for-word translation of an English title is often not what Arabic speakers type. For example, someone looking for website design in Arabic may search «تصميم مواقع» or «تصميم متجر إلكتروني». Write the page title, meta description, headings and image alt text separately for each language, using the phrases that market actually uses.",
          "## 4. Treat right-to-left layout seriously",
          "Arabic and Persian pages should be fully right-to-left: menus, directional icons, forms, tables and sliders. Set the lang and dir attributes on every page and choose fonts that render each language well. A broken layout hurts visitor trust and conversions directly.",
          "## 5. Sitemaps and structured data for every language",
          "List every language version in your sitemap and write structured data, such as company information and FAQs, in the language of the page. In Google Search Console, check the page indexing report for each language folder to see which versions are indexed.",
          "## 6. Real local content, not just translation",
          "An Arabic or English version ranks when it speaks to that market: relevant prices or currency, related case studies, contact options that work in that country, and answers to that audience's questions. Pages that are only machine-translated rarely rank or convert.",
          "## Short checklist",
          "- A URL per language (for example /en/ and /ar/).",
          "- Two-way hreflang with x-default.",
          "- A self-referencing canonical on each version.",
          "- Titles and descriptions written for each market's searches.",
          "- Correct lang and dir, and a complete right-to-left layout.",
          "- Every version in the sitemap.",
          "- Indexing checked per language in Search Console.",
          "If you want to add languages to your current site, or one version is not showing up on Google, we can review its structure and tell you where to start."
        ],
        "links": [
          {
            "href": "/en/services/multilingual-website-design/",
            "label": "Multilingual website design"
          },
          {
            "href": "/en/services/seo-services/",
            "label": "SEO services"
          },
          {
            "href": "/en/packages/",
            "label": "Packages and prices"
          },
          {
            "href": "/en/blog/headless-cms-or-classic-wordpress/",
            "label": "Classic WordPress or headless?"
          }
        ],
        "faqs": [
          {
            "q": "Why is the English or Arabic version of my site not showing on Google?",
            "a": "Usually the structure, not the translation: languages share one URL, hreflang is missing or wrong, every version's canonical points to the main language, or titles were not written for how that market searches."
          },
          {
            "q": "What is hreflang and how should it be set up?",
            "a": "A tag that tells Google which versions a page has in other languages. Each page should point to every version, including itself, the links must go both ways, and one version should be marked x-default."
          },
          {
            "q": "What is the best URL structure for a multilingual website?",
            "a": "The most common and simplest setup is a language folder on the same domain, such as example.com/en/ and example.com/ar/. It keeps domain authority shared across languages."
          }
        ]
      },
      "ar": {
        "title": "تحسين محركات البحث للمواقع متعددة اللغات: كيف تظهر نسختك العربية والإنجليزية في Google",
        "metaTitle": "SEO للمواقع متعددة اللغات: hreflang والروابط والتصميم من اليمين لليسار",
        "excerpt": "إضافة لغة ثانية لا تجعلها تظهر في Google. يشرح هذا الدليل بنية الروابط وhreflang والعناوين المحلية والتصميم من اليمين لليسار، حتى تظهر كل لغة في سوقها.",
        "body": [
          "أطلقت شركات كثيرة تبيع في الخليج وخارجه نسخة عربية أو إنجليزية من موقعها، لكن هذه النسخة لا تكاد تحصل على زيارات من Google. نادراً ما تكون المشكلة في الترجمة؛ إنها في البنية. يجب أن يفهم Google لغة كل صفحة، وأين نسخها الأخرى، ولمن يعرضها. هذا الدليل مبني على طريقة بنائنا لموقع بارسيان آي تي نفسه بالعربية والإنجليزية والفارسية.",
          "## ١. رابط مستقل لكل لغة",
          "إذا تغيّرت اللغة بزر مع بقاء الرابط نفسه، فغالباً سيرى Google نسخة واحدة فقط. تحتاج كل لغة إلى عنوانها الخاص. أبسط طريقة وأكثرها شيوعاً هي مجلد اللغة على النطاق نفسه، مثل example.com/ar/ وexample.com/en/. تحافظ هذه الطريقة على قوة النطاق مشتركة بين اللغات وإدارتها سهلة. أدوات الترجمة التي تغيّر النص في المتصفح لا تنشئ صفحات جديدة لمحركات البحث.",
          "## ٢. اضبط hreflang بشكل صحيح",
          "يخبر وسم hreflang محرك Google بالنسخ التي تملكها الصفحة بلغات أخرى. يجب أن تشير كل صفحة إلى جميع النسخ بما فيها نفسها، وأن تكون الإشارة متبادلة: إذا أشارت الصفحة العربية إلى الإنجليزية فيجب أن تشير الإنجليزية إلى العربية. وحدّد نسخة افتراضية بـ x-default. أخطاء شائعة:",
          "- الإشارة إلى الصفحة الرئيسية بدل الصفحة نفسها باللغة الأخرى.",
          "- الإشارة إلى روابط تُعاد توجيهها أو تعيد 404.",
          "- غياب الرابط المتبادل من النسخة الأخرى.",
          "- رموز خاطئة، مثل رمز دولة مكان رمز اللغة.",
          "ويجب أن يكون لكل نسخة رابط canonical يشير إليها نفسها، لا إلى اللغة الرئيسية؛ وإلا اعتبر Google النسخ الأخرى مكررة.",
          "## ٣. اكتب العناوين كما يبحث كل سوق",
          "الترجمة الحرفية لعنوان إنجليزي ليست غالباً ما يكتبه المستخدم العربي. فمن يبحث عن تصميم المواقع بالعربية قد يكتب «تصميم مواقع» أو «تصميم متجر إلكتروني». اكتب عنوان الصفحة ووصف الميتا والعناوين الفرعية والنص البديل للصور لكل لغة على حدة، بالعبارات التي يستخدمها ذلك السوق فعلاً.",
          "## ٤. التصميم من اليمين لليسار ليس تفصيلاً",
          "يجب أن تكون الصفحات العربية والفارسية من اليمين لليسار بالكامل: القوائم والأيقونات الاتجاهية والنماذج والجداول وشرائح العرض. اضبط خاصيتي lang وdir في كل صفحة واختر خطوطاً تعرض كل لغة بشكل جيد. التخطيط المكسور يضر بثقة الزائر وبالتحويل مباشرة.",
          "## ٥. خرائط الموقع والبيانات المنظمة لكل لغة",
          "أدرج كل نسخة لغوية في خريطة الموقع، واكتب البيانات المنظمة مثل معلومات الشركة والأسئلة الشائعة بلغة الصفحة. وفي Google Search Console راجع تقرير فهرسة الصفحات لكل مجلد لغة لترى أي النسخ مفهرسة.",
          "## ٦. محتوى محلي حقيقي، لا مجرد ترجمة",
          "تتقدم النسخة العربية أو الإنجليزية في النتائج عندما تخاطب سوقها: أسعار أو عملة مناسبة، ودراسات حالة ذات صلة، ووسائل تواصل تعمل في ذلك البلد، وإجابات عن أسئلة ذلك الجمهور. الصفحات المترجمة آلياً فقط نادراً ما تحقق ترتيباً أو عملاء.",
          "## قائمة مختصرة",
          "- رابط مستقل لكل لغة (مثل /ar/ و/en/).",
          "- hreflang متبادل مع x-default.",
          "- canonical يشير إلى الصفحة نفسها في كل نسخة.",
          "- عناوين وأوصاف مكتوبة لبحث كل سوق.",
          "- lang وdir صحيحان وتخطيط كامل من اليمين لليسار.",
          "- كل النسخ في خريطة الموقع.",
          "- مراجعة الفهرسة لكل لغة في Search Console.",
          "إذا أردت إضافة لغات إلى موقعك الحالي، أو كانت إحدى النسخ لا تظهر في Google، يمكننا مراجعة بنيته وإخبارك من أين تبدأ."
        ],
        "links": [
          {
            "href": "/ar/services/multilingual-website-design/",
            "label": "تصميم المواقع متعددة اللغات"
          },
          {
            "href": "/ar/services/seo-services/",
            "label": "خدمات تحسين محركات البحث"
          },
          {
            "href": "/ar/packages/",
            "label": "الباقات والأسعار"
          },
          {
            "href": "/ar/blog/headless-cms-or-classic-wordpress/",
            "label": "ووردبريس التقليدي أم البنية المنفصلة؟"
          }
        ],
        "faqs": [
          {
            "q": "لماذا لا تظهر النسخة العربية أو الإنجليزية من موقعي في Google؟",
            "a": "غالباً بسبب البنية لا الترجمة: اللغات تشترك في رابط واحد، أو hreflang غائب أو خاطئ، أو كل النسخ تشير بـ canonical إلى اللغة الرئيسية، أو العناوين لم تُكتب كما يبحث ذلك السوق."
          },
          {
            "q": "ما هو hreflang وكيف يُضبط؟",
            "a": "وسم يخبر Google بالنسخ التي تملكها الصفحة بلغات أخرى. يجب أن تشير كل صفحة إلى جميع النسخ بما فيها نفسها، وأن تكون الإشارة متبادلة، وأن تُحدَّد نسخة افتراضية بـ x-default."
          },
          {
            "q": "ما أفضل بنية روابط للموقع متعدد اللغات؟",
            "a": "أبسط طريقة وأكثرها شيوعاً هي مجلد اللغة على النطاق نفسه، مثل example.com/ar/ وexample.com/en/، لأنها تحافظ على قوة النطاق مشتركة بين اللغات."
          }
        ]
      },
      "fa": {
        "title": "سئوی سایت چندزبانه: چطور نسخهٔ انگلیسی و عربی سایت در گوگل دیده شود",
        "metaTitle": "سئو سایت چندزبانه؛ hreflang، آدرس هر زبان و راست‌به‌چپ",
        "excerpt": "اضافه کردن زبان دوم به سایت کافی نیست تا آن نسخه در گوگل دیده شود. این راهنما می‌گوید ساختار آدرس، hreflang، ترجمهٔ عنوان‌ها و چیدمان راست‌به‌چپ را چطور درست کنید تا هر زبان در بازار خودش پیدا شود.",
        "body": [
          "خیلی از کسب‌وکارهای ایرانی که به امارات، عراق، عمان یا بازار بین‌المللی می‌فروشند، نسخهٔ انگلیسی یا عربی سایتشان را راه انداخته‌اند اما از آن نسخه تقریباً هیچ بازدیدی از گوگل نمی‌گیرند. معمولاً مشکل از ترجمه نیست؛ از ساختار است. گوگل باید بفهمد هر صفحه به چه زبانی است، نسخه‌های دیگرش کجاست و به چه کسی نشانش بدهد. این راهنما بر اساس تجربهٔ ساخت سایت سه‌زبانهٔ خود پارسیان آی‌تی نوشته شده است.",
          "## ۱. برای هر زبان آدرس جدا داشته باشید",
          "اگر زبان سایت فقط با یک دکمه و بدون تغییر آدرس عوض شود، گوگل معمولاً فقط یکی از نسخه‌ها را می‌بیند. هر زبان باید آدرس خودش را داشته باشد. رایج‌ترین و ساده‌ترین روش، پوشهٔ زبان روی همان دامنه است؛ مثل example.com/fa/ و example.com/en/ و example.com/ar/. این روش اعتبار دامنه را بین همهٔ زبان‌ها نگه می‌دارد و مدیریتش ساده است. ابزارهای ترجمهٔ خودکاری که فقط متن را در مرورگر عوض می‌کنند، برای سئو صفحهٔ جدیدی نمی‌سازند.",
          "## ۲. hreflang را درست بگذارید",
          "تگ hreflang به گوگل می‌گوید هر صفحه چه نسخه‌هایی به زبان‌های دیگر دارد. برای هر صفحه باید به همهٔ نسخه‌ها، از جمله خودش، اشاره کنید و این اشاره دوطرفه باشد: اگر صفحهٔ فارسی به انگلیسی اشاره می‌کند، انگلیسی هم باید به فارسی اشاره کند. یک نسخه را هم با x-default به‌عنوان پیش‌فرض معرفی کنید. خطاهای رایج این‌هاست:",
          "- اشاره به صفحهٔ اصلی سایت به‌جای نسخهٔ همان صفحه.",
          "- اشاره به آدرسی که ریدایرکت یا ۴۰۴ می‌شود.",
          "- نبودن لینک برگشت از نسخهٔ دیگر.",
          "- کد زبان اشتباه؛ مثلاً استفاده از کد کشور به‌جای کد زبان.",
          "هر نسخه هم باید canonical خودش را داشته باشد، نه canonical به نسخهٔ فارسی؛ وگرنه گوگل نسخه‌های دیگر را تکراری حساب می‌کند.",
          "## ۳. عنوان و توضیح را برای جستجوی همان بازار بنویسید",
          "ترجمهٔ کلمه‌به‌کلمهٔ عنوان فارسی معمولاً همان چیزی نیست که مردم آن کشور جستجو می‌کنند. مثلاً کاربر عرب برای طراحی سایت ممکن است عبارت‌هایی مثل «تصميم مواقع» یا «تصميم متجر إلكتروني» را بنویسد. عنوان صفحه، توضیح متا، تیترها و متن جایگزین تصویرها را برای هر زبان جدا و بر اساس عبارت‌هایی بنویسید که مخاطب آن بازار به کار می‌برد.",
          "## ۴. چیدمان راست‌به‌چپ را جدی بگیرید",
          "برای فارسی و عربی، کل صفحه باید راست‌به‌چپ شود: منو، آیکون‌های جهت‌دار، فرم‌ها، جدول‌ها و اسلایدرها. تگ lang و dir را برای هر صفحه درست تنظیم کنید و فونتی انتخاب کنید که هر زبان را خوب نمایش دهد. چیدمان به‌هم‌ریخته مستقیم روی اعتماد بازدیدکننده و نرخ تبدیل اثر می‌گذارد.",
          "## ۵. نقشهٔ سایت و دادهٔ ساختاریافته برای همهٔ زبان‌ها",
          "همهٔ نسخه‌ها را در نقشهٔ سایت (sitemap) بیاورید و دادهٔ ساختاریافته، مثل اطلاعات شرکت و پرسش‌های متداول، را به زبان همان صفحه بنویسید. اگر Google Search Console دارید، گزارش صفحه‌ها را برای هر پوشهٔ زبان جدا بررسی کنید تا ببینید کدام نسخه‌ها ایندکس شده‌اند.",
          "## ۶. محتوای واقعی، نه فقط ترجمه",
          "نسخهٔ عربی یا انگلیسی وقتی در گوگل جلو می‌آید که برای همان بازار حرف داشته باشد: قیمت یا واحد پول مناسب، نمونه‌کار مرتبط، راه تماس قابل استفاده برای آن کشور و پاسخ سؤال‌های همان مخاطب. صفحه‌ای که فقط ترجمهٔ ماشینی است، معمولاً نه رتبه می‌گیرد و نه مشتری.",
          "## چک‌لیست کوتاه",
          "- آدرس جدا برای هر زبان (مثلاً /fa/ و /en/ و /ar/).",
          "- hreflang دوطرفه همراه x-default.",
          "- canonical هر نسخه به خودش.",
          "- عنوان و توضیح متا برای جستجوی هر بازار.",
          "- lang و dir درست و چیدمان راست‌به‌چپ کامل.",
          "- همهٔ نسخه‌ها در نقشهٔ سایت.",
          "- بررسی ایندکس هر زبان در Search Console.",
          "اگر می‌خواهید سایت فعلی‌تان را چندزبانه کنید یا نسخهٔ دیگرش در گوگل دیده نمی‌شود، ساختارش را بررسی می‌کنیم و می‌گوییم از کجا شروع کنید."
        ],
        "links": [
          {
            "href": "/fa/services/multilingual-website-design/",
            "label": "طراحی سایت چندزبانه"
          },
          {
            "href": "/fa/services/seo-services/",
            "label": "خدمات سئو"
          },
          {
            "href": "/fa/packages/",
            "label": "جدول کامل قیمت طراحی سایت"
          },
          {
            "href": "/fa/blog/headless-cms-or-classic-wordpress/",
            "label": "وردپرس کلاسیک یا معماری جدا؟"
          }
        ],
        "faqs": [
          {
            "q": "چرا نسخهٔ انگلیسی یا عربی سایت در گوگل دیده نمی‌شود؟",
            "a": "معمولاً مشکل از ساختار است، نه ترجمه: زبان‌ها آدرس جدا ندارند، hreflang درست نیست، canonical همهٔ نسخه‌ها به نسخهٔ فارسی اشاره می‌کند یا عنوان‌ها برای جستجوی همان بازار نوشته نشده‌اند."
          },
          {
            "q": "hreflang چیست و چطور باید تنظیم شود؟",
            "a": "تگی که به گوگل می‌گوید هر صفحه چه نسخه‌هایی به زبان‌های دیگر دارد. هر صفحه باید به همهٔ نسخه‌ها، از جمله خودش، اشاره کند، اشاره‌ها دوطرفه باشند و یک نسخه با x-default پیش‌فرض باشد."
          },
          {
            "q": "بهترین ساختار آدرس برای سایت چندزبانه چیست؟",
            "a": "رایج‌ترین و ساده‌ترین روش، پوشهٔ زبان روی همان دامنه است؛ مثل example.com/fa/ و example.com/en/ و example.com/ar/. این روش اعتبار دامنه را بین زبان‌ها نگه می‌دارد."
          }
        ]
      }
    }
  },
  {
    "slug": "online-store-launch-checklist",
    "cover": "/blog/online-store-launch-checklist.svg",
    "date": "2026-12-20",
    "faDate": "۱۴۰۵/۰۹/۲۹",
    "updated": "2026-12-21",
    "copy": {
      "en": {
        "title": "Online store launch checklist: what to prepare before building your e-commerce site",
        "metaTitle": "Online Store Launch Checklist: What to Prepare Before Development",
        "excerpt": "Most delays in an online store project don't come from code. They come from product data, photos, payment setup and shipping rules that aren't ready. This checklist shows what to prepare before development starts.",
        "body": [
          "When a business moves from Instagram or a marketplace to its own online store, the first questions are usually about price and timeline. In practice, most delays in these projects don't come from design or development. They come from product data, photos, payment setup and shipping rules that aren't ready yet. We wrote this checklist from Parsian IT's store projects so you know what to prepare before you start.",
          "## 1. Products and product data",
          "A store lives on its products, and entering them takes longer than most people expect. Before you start, prepare a spreadsheet with this for every product:",
          "- Name, category, and a short and a full description.",
          "- Price and stock; if the product comes in sizes or colours, the price and stock of each variant.",
          "- Weight or dimensions, if shipping cost depends on them.",
          "- A product code (SKU), if you will later connect the store to accounting or inventory.",
          "Products with sizes and colours (variable products) take more work and are priced separately in the project, so count them from the start.",
          "## 2. Product photos",
          "Good photos have the biggest effect on online sales. Shoot with the same background and aspect ratio, take several angles of each product, and name the files by SKU so they can be imported quickly. Phone photos work too, with good light and a plain background.",
          "## 3. Payment gateway and business documents",
          "Choose a payment provider that supports your country, your currency and the cards your customers use. Most providers ask for a registered business, a trade licence, a business bank account and published policy pages before they activate live payments. Approval can take days or weeks, so apply when design starts, not after the site is delivered. If your business is registered for VAT, decide with your accountant how prices and invoices should show it.",
          "## 4. Shipping and returns",
          "Decide how you will ship (courier, postal service or your own delivery), whether shipping is a flat fee or depends on weight and city, and the order value for free shipping. Write your return and exchange terms too: customers trust them, and the site needs them for its policy pages.",
          "## 5. Content for the main pages",
          "Prepare the text for About, Contact, Terms and Conditions, Shipping and Returns, and FAQ. If you don't have it, include content writing in the quote so the site doesn't launch with empty pages. For a store in English and Arabic, plan both languages from the start.",
          "## 6. WooCommerce or a custom store",
          "For most small and medium stores, WooCommerce with a ready theme is a fast, affordable start that your team can manage easily. If you have a complex catalogue, a special checkout, high traffic or need to connect to accounting and inventory, a custom store built with Next.js and Node.js is the better choice.",
          "| | WooCommerce | Custom store |",
          "| Timeline | 3 to 5 weeks with a ready theme; 2 to 3 months with a custom design | 2 to 4 months, depending on scope |",
          "| Day-to-day management | The WordPress dashboard, easy for your team | A custom admin panel |",
          "| Best for | Small and medium stores with a standard checkout | Complex catalogues, special checkouts, high traffic, accounting and inventory integration |",
          "## 7. After launch",
          "A store needs work after it goes live: plugin updates, backups, new products and fixes. Decide early who will do this and budget for monthly support. Connect analytics and Google Search Console from day one so you know where buyers come from.",
          "## Checklist summary",
          "- A product spreadsheet with prices, stock and variants.",
          "- Consistent photos for every product.",
          "- A domain, business documents and a payment provider application, started alongside design.",
          "- Shipping methods, costs and return terms.",
          "- Text for the main and policy pages.",
          "- A support plan for after launch.",
          "If you have these ready, or want help preparing them, send us what you need and we'll tell you the timeline and cost for your store."
        ],
        "links": [
          {
            "href": "/en/services/ecommerce-website-development/",
            "label": "E-commerce development"
          },
          {
            "href": "/en/packages/",
            "label": "Fixed-price packages"
          },
          {
            "href": "/en/blog/wordpress-or-custom-website/",
            "label": "WordPress or a custom website?"
          },
          {
            "href": "/en/blog/multilingual-website-seo/",
            "label": "Multilingual website SEO"
          }
        ],
        "faqs": [
          {
            "q": "What should I prepare before building an online store?",
            "a": "A product spreadsheet with prices, stock and variants, consistent product photos, a domain and business documents, a payment provider application, shipping methods and return terms, text for the main pages, and a support plan for after launch."
          },
          {
            "q": "How long does it take to build an online store?",
            "a": "A WooCommerce store usually takes 3 to 5 weeks with a ready theme and 2 to 3 months with a custom design. A custom-built store takes 2 to 4 months, depending on scope."
          },
          {
            "q": "Should I build my store with WooCommerce or custom?",
            "a": "For most small and medium stores, WooCommerce with a ready theme is a fast, affordable start. For a complex catalogue, a special checkout, high traffic or accounting and inventory integration, a custom store is better."
          }
        ]
      },
      "ar": {
        "title": "قائمة إطلاق المتجر الإلكتروني: ما الذي تجهزه قبل بناء متجرك",
        "metaTitle": "قائمة إطلاق المتجر الإلكتروني: ما تجهزه قبل التطوير",
        "excerpt": "معظم تأخيرات مشاريع المتاجر الإلكترونية لا تأتي من البرمجة، بل من بيانات المنتجات والصور وبوابة الدفع وقواعد الشحن غير الجاهزة. توضح هذه القائمة ما تجهزه قبل بدء التطوير.",
        "body": [
          "عندما ينتقل نشاط تجاري من إنستغرام أو منصات البيع إلى متجره الخاص، يكون السؤال الأول عادة عن السعر والمدة. لكن في الواقع، معظم تأخيرات هذه المشاريع لا تأتي من التصميم أو البرمجة، بل من بيانات المنتجات والصور وبوابة الدفع وقواعد الشحن التي لم تجهز بعد. كتبنا هذه القائمة من مشاريع المتاجر في بارسيان آي تي لتعرف ما تجهزه قبل البدء.",
          "## 1. المنتجات وبياناتها",
          "المتجر يعيش بمنتجاته، وإدخالها يستغرق وقتاً أطول مما يتوقعه معظم الناس. قبل البدء، جهّز جدول بيانات فيه لكل منتج:",
          "- الاسم والتصنيف ووصف قصير وآخر كامل.",
          "- السعر والمخزون؛ وإذا كان للمنتج مقاسات أو ألوان، فسعر ومخزون كل خيار على حدة.",
          "- الوزن أو الأبعاد، إذا كانت تكلفة الشحن تعتمد عليها.",
          "- رمز المنتج (SKU)، إذا كنت ستربط المتجر لاحقاً بالمحاسبة أو المخزون.",
          "المنتجات ذات المقاسات والألوان (المنتجات متعددة الخيارات) تحتاج عملاً أكثر وتُسعّر بشكل منفصل في المشروع، فاحسب عددها من البداية.",
          "## 2. صور المنتجات",
          "الصور الجيدة هي الأكثر تأثيراً في البيع عبر الإنترنت. صوّر بخلفية ونسبة أبعاد موحدة، والتقط عدة زوايا لكل منتج، وسمِّ الملفات برمز المنتج لتسريع استيرادها. صور الهاتف تصلح أيضاً مع إضاءة جيدة وخلفية بسيطة.",
          "## 3. بوابة الدفع ووثائق النشاط",
          "اختر مزود دفع يدعم بلدك وعملتك والبطاقات التي يستخدمها عملاؤك. يطلب معظم المزودين نشاطاً مسجلاً ورخصة تجارية وحساباً بنكياً تجارياً وصفحات سياسات منشورة قبل تفعيل الدفع الفعلي. قد تستغرق الموافقة أياماً أو أسابيع، لذا قدّم الطلب مع بدء التصميم لا بعد تسليم الموقع. وإذا كان نشاطك مسجلاً في ضريبة القيمة المضافة، فاتفق مع محاسبك على طريقة إظهارها في الأسعار والفواتير.",
          "## 4. الشحن والإرجاع",
          "حدد طريقة الشحن (شركة شحن أو بريد أو توصيل خاص بك)، وهل الشحن رسم ثابت أم يعتمد على الوزن والمدينة، والحد الأدنى للطلب للشحن المجاني. واكتب شروط الإرجاع والاستبدال أيضاً: فالعملاء يثقون بها، والموقع يحتاجها لصفحات السياسات.",
          "## 5. محتوى الصفحات الرئيسية",
          "جهّز نصوص صفحات من نحن واتصل بنا والشروط والأحكام والشحن والإرجاع والأسئلة الشائعة. وإذا لم تكن لديك، فأضف كتابة المحتوى إلى عرض السعر حتى لا يُطلق الموقع بصفحات فارغة. ولمتجر بالعربية والإنجليزية، خطط للغتين من البداية.",
          "## 6. ووكومرس أم متجر مخصص",
          "لمعظم المتاجر الصغيرة والمتوسطة، ووكومرس بقالب جاهز بداية سريعة وبتكلفة معقولة يديرها فريقك بسهولة. وإذا كان لديك كتالوج معقد أو مسار شراء خاص أو زيارات عالية أو تحتاج الربط بالمحاسبة والمخزون، فالمتجر المخصص المبني بـ Next.js وNode.js هو الخيار الأفضل.",
          "| | ووكومرس | متجر مخصص |",
          "| المدة | من 3 إلى 5 أسابيع بقالب جاهز؛ من شهرين إلى ثلاثة بتصميم مخصص | من شهرين إلى أربعة حسب النطاق |",
          "| الإدارة اليومية | لوحة ووردبريس، سهلة لفريقك | لوحة إدارة مخصصة |",
          "| الأنسب لـ | المتاجر الصغيرة والمتوسطة بمسار شراء قياسي | الكتالوجات المعقدة ومسارات الشراء الخاصة والزيارات العالية والربط بالمحاسبة والمخزون |",
          "## 7. بعد الإطلاق",
          "يحتاج المتجر إلى عمل بعد إطلاقه: تحديث الإضافات والنسخ الاحتياطي وإضافة منتجات جديدة وإصلاح المشكلات. حدد مبكراً من سيقوم بذلك وضع ميزانية للدعم الشهري. واربط أدوات التحليلات وGoogle Search Console من اليوم الأول لتعرف من أين يأتي المشترون.",
          "## ملخص القائمة",
          "- جدول منتجات بالأسعار والمخزون والخيارات.",
          "- صور موحدة لكل المنتجات.",
          "- نطاق ووثائق النشاط وطلب مزود الدفع، بالتوازي مع التصميم.",
          "- طرق الشحن وتكلفته وشروط الإرجاع.",
          "- نصوص الصفحات الرئيسية وصفحات السياسات.",
          "- خطة دعم لما بعد الإطلاق.",
          "إذا كانت هذه جاهزة لديك، أو تريد مساعدة في تجهيزها، أرسل لنا احتياجاتك وسنخبرك بمدة متجرك وتكلفته."
        ],
        "links": [
          {
            "href": "/ar/services/ecommerce-website-development/",
            "label": "تطوير المتاجر الإلكترونية"
          },
          {
            "href": "/ar/packages/",
            "label": "باقات بأسعار ثابتة"
          },
          {
            "href": "/ar/blog/wordpress-or-custom-website/",
            "label": "ووردبريس أم موقع مخصص؟"
          },
          {
            "href": "/ar/blog/multilingual-website-seo/",
            "label": "تحسين محركات البحث للمواقع متعددة اللغات"
          }
        ],
        "faqs": [
          {
            "q": "ما الذي أجهزه قبل بناء متجر إلكتروني؟",
            "a": "جدول منتجات بالأسعار والمخزون والخيارات، وصور منتجات موحدة، ونطاق ووثائق النشاط، وطلب مزود الدفع، وطرق الشحن وشروط الإرجاع، ونصوص الصفحات الرئيسية، وخطة دعم لما بعد الإطلاق."
          },
          {
            "q": "كم يستغرق بناء متجر إلكتروني؟",
            "a": "متجر ووكومرس يستغرق عادة من 3 إلى 5 أسابيع بقالب جاهز ومن شهرين إلى ثلاثة بتصميم مخصص. المتجر المبني خصيصاً يستغرق من شهرين إلى أربعة أشهر حسب النطاق."
          },
          {
            "q": "هل أبني متجري بووكومرس أم بشكل مخصص؟",
            "a": "لمعظم المتاجر الصغيرة والمتوسطة، ووكومرس بقالب جاهز بداية سريعة وبتكلفة معقولة. أما للكتالوج المعقد أو مسار الشراء الخاص أو الزيارات العالية أو الربط بالمحاسبة والمخزون، فالمتجر المخصص أفضل."
          }
        ]
      },
      "fa": {
        "title": "چک‌لیست راه‌اندازی فروشگاه اینترنتی: قبل از طراحی سایت فروشگاهی چه چیزهایی را آماده کنیم",
        "metaTitle": "چک‌لیست راه‌اندازی فروشگاه اینترنتی قبل از طراحی سایت",
        "excerpt": "بیشتر تأخیرهای پروژهٔ فروشگاه اینترنتی از کد نمی‌آید؛ از محصول، عکس، درگاه پرداخت، اینماد و روش ارسالی می‌آید که آماده نیست. این چک‌لیست می‌گوید قبل از شروع طراحی سایت فروشگاهی چه چیزهایی را آماده کنید.",
        "body": [
          "وقتی تصمیم می‌گیرید از اینستاگرام یا مارکت‌پلیس به فروشگاه اینترنتی خودتان بیایید، معمولاً اولین سؤال قیمت و زمان طراحی سایت است. اما در عمل، بیشتر تأخیرهای این پروژه‌ها از طراحی و برنامه‌نویسی نمی‌آید. از اطلاعات محصول، عکس، درگاه پرداخت، نماد اعتماد و روش ارسالی می‌آید که هنوز آماده نیست. این چک‌لیست را بر اساس پروژه‌های فروشگاهی پارسیان آی‌تی نوشته‌ایم تا قبل از شروع بدانید چه چیزهایی را باید آماده کنید.",
          "## ۱. محصول‌ها و اطلاعاتشان",
          "فروشگاه با محصول زنده است و ورود محصول بیشتر از آنچه فکر می‌کنید وقت می‌گیرد. قبل از شروع، یک فایل اکسل از محصولات آماده کنید که برای هر محصول این‌ها را داشته باشد:",
          "- نام، دسته‌بندی و توضیح کوتاه و کامل.",
          "- قیمت و موجودی؛ و اگر محصول سایز یا رنگ دارد، قیمت و موجودی هر حالت جداگانه.",
          "- وزن یا ابعاد، اگر هزینهٔ ارسال به آن بستگی دارد.",
          "- کد کالا (SKU)، اگر بعداً می‌خواهید فروشگاه را به حسابداری یا انبار وصل کنید.",
          "محصولاتی که سایز و رنگ دارند (محصول متغیر) کار بیشتری می‌برند و در قیمت پروژه هم جدا حساب می‌شوند. پس از اول مشخص کنید چند محصول متغیر دارید.",
          "## ۲. عکس محصول",
          "عکس خوب بیشترین اثر را روی فروش آنلاین دارد. عکس‌ها را با پس‌زمینه و نسبت یکسان آماده کنید، برای هر محصول چند زاویه داشته باشید و نام فایل‌ها را با کد کالا هماهنگ کنید تا ورود آن‌ها سریع‌تر شود. عکس‌های گرفته‌شده با گوشی هم قابل استفاده است، به شرط نور خوب و پس‌زمینهٔ ساده.",
          "## ۳. نماد اعتماد و درگاه پرداخت",
          "برای پرداخت آنلاین به درگاه پرداخت نیاز دارید و بیشتر درگاه‌ها پیش از فعال‌سازی، نماد اعتماد الکترونیکی (اینماد) سایت را می‌خواهند. گرفتن اینماد خودش چند مرحله دارد و ممکن است چند هفته طول بکشد، پس این کار را هم‌زمان با شروع طراحی آغاز کنید، نه بعد از تحویل سایت. برای ثبت اینماد به دامنهٔ سایت، اطلاعات تماس و آدرس واقعی کسب‌وکار نیاز دارید.",
          "## ۴. ارسال و بازگشت کالا",
          "تصمیم بگیرید با چه روشی ارسال می‌کنید (پست، پیک یا شرکت حمل‌ونقل)، هزینهٔ ارسال ثابت است یا به وزن و شهر بستگی دارد و از چه مبلغی ارسال رایگان می‌شود. شرایط بازگشت و تعویض کالا را هم بنویسید؛ هم خریدار به آن اعتماد می‌کند و هم برای صفحه‌های قوانین سایت لازم است.",
          "## ۵. محتوای صفحه‌های اصلی",
          "متن صفحه‌های «دربارهٔ ما»، «تماس با ما»، «قوانین و مقررات»، «شرایط ارسال» و «پرسش‌های متداول» را آماده کنید. اگر متن ندارید، نگارش محتوا را هم جزو پروژه قیمت بگیرید تا سایت با صفحه‌های خالی منتشر نشود.",
          "## ۶. ووکامرس یا فروشگاه اختصاصی",
          "برای بیشتر فروشگاه‌های کوچک و متوسط، ووکامرس با قالب آماده شروع سریع و کم‌هزینه‌ای است و تیم خودتان راحت مدیریتش می‌کند. اگر کاتالوگ پیچیده، مسیر خرید خاص، ترافیک بالا یا اتصال به حسابداری و انبار دارید، فروشگاه اختصاصی با React و Node.js انتخاب بهتری است. در تعرفهٔ آذر ۱۴۰۵ پارسیان آی‌تی، فروشگاه ووکامرس با قالب آماده از ۴۰ میلیون تومان و فروشگاه اختصاصی از ۱۱۰ میلیون تومان شروع می‌شود.",
          "| | ووکامرس | فروشگاه اختصاصی |",
          "| قیمت پایه | از ۴۰ میلیون تومان (قالب آماده)، از ۶۵ میلیون (قالب اختصاصی) | از ۱۱۰ میلیون تومان (رابط آماده)، ۱۷۰ میلیون (طراحی اختصاصی) |",
          "| زمان اجرا | ۱۵ تا ۲۵ روز کاری (قالب آماده)، ۴۰ تا ۶۰ روز (قالب اختصاصی) | ۴۰ تا ۸۰ روز کاری |",
          "| مدیریت روزانه | پنل وردپرس، ساده برای تیم شما | پنل اختصاصی |",
          "| مناسب برای | فروشگاه کوچک و متوسط با مسیر خرید استاندارد | کاتالوگ پیچیده، مسیر خرید خاص، ترافیک بالا، اتصال به حسابداری و انبار |",
          "## ۷. بعد از راه‌اندازی",
          "فروشگاه بعد از انتشار هم کار دارد: به‌روزرسانی افزونه‌ها، بکاپ، ورود محصولات جدید و رفع مشکل. از اول مشخص کنید چه کسی این کارها را انجام می‌دهد و هزینهٔ پشتیبانی ماهانه را در بودجه بگذارید. ابزار آمار سایت و Google Search Console را هم از روز اول وصل کنید تا بدانید خریداران از کجا می‌آیند.",
          "## خلاصهٔ چک‌لیست",
          "- فایل محصولات با قیمت، موجودی و حالت‌های هر محصول.",
          "- عکس یکدست برای همهٔ محصولات.",
          "- دامنه و شروع ثبت اینماد، هم‌زمان با طراحی.",
          "- انتخاب درگاه پرداخت.",
          "- روش و هزینهٔ ارسال و شرایط بازگشت کالا.",
          "- متن صفحه‌های اصلی و قوانین.",
          "- برنامهٔ پشتیبانی بعد از راه‌اندازی.",
          "اگر این موارد را آماده دارید، یا می‌خواهید در آماده کردنشان کمک بگیرید، نیازتان را برای ما بفرستید تا زمان و هزینهٔ دقیق فروشگاهتان را بگوییم."
        ],
        "links": [
          {
            "href": "/fa/services/ecommerce-website-development/",
            "label": "طراحی سایت فروشگاهی"
          },
          {
            "href": "/fa/packages/",
            "label": "جدول کامل قیمت طراحی سایت"
          },
          {
            "href": "/fa/blog/website-design-cost/",
            "label": "هزینهٔ طراحی سایت از چه چیزهایی تشکیل می‌شود؟"
          },
          {
            "href": "/fa/blog/wordpress-or-custom-website/",
            "label": "وردپرس یا سایت اختصاصی؟"
          }
        ],
        "faqs": [
          {
            "q": "قبل از طراحی سایت فروشگاهی چه چیزهایی را آماده کنیم؟",
            "a": "فایل محصولات با قیمت، موجودی و حالت‌های هر محصول، عکس یکدست محصولات، دامنه و شروع ثبت اینماد، انتخاب درگاه پرداخت، روش و هزینهٔ ارسال و شرایط بازگشت کالا، متن صفحه‌های اصلی و برنامهٔ پشتیبانی بعد از راه‌اندازی."
          },
          {
            "q": "برای درگاه پرداخت اینماد لازم است؟",
            "a": "بیشتر درگاه‌های پرداخت پیش از فعال‌سازی، نماد اعتماد الکترونیکی (اینماد) سایت را می‌خواهند. چون گرفتن اینماد ممکن است چند هفته طول بکشد، آن را هم‌زمان با شروع طراحی آغاز کنید."
          },
          {
            "q": "فروشگاه اینترنتی با ووکامرس بسازیم یا اختصاصی؟",
            "a": "برای بیشتر فروشگاه‌های کوچک و متوسط، ووکامرس با قالب آماده شروع سریع و کم‌هزینه‌ای است. برای کاتالوگ پیچیده، مسیر خرید خاص، ترافیک بالا یا اتصال به حسابداری و انبار، فروشگاه اختصاصی بهتر است. در تعرفهٔ آذر ۱۴۰۵ پارسیان آی‌تی، ووکامرس با قالب آماده از ۴۰ و فروشگاه اختصاصی از ۱۱۰ میلیون تومان شروع می‌شود."
          }
        ]
      }
    }
  },
  {
    "slug": "website-design-cost",
    "cover": "/blog/website-design-cost.svg",
    "date": "2026-12-17",
    "faDate": "۱۴۰۵/۰۹/۲۶",
    "copy": {
      "en": {
        "title": "How much does a website cost, and what are you paying for?",
        "metaTitle": "How Much Does a Website Cost? What Drives the Price",
        "excerpt": "Website cost depends on the type of site, WordPress or custom, ready theme or custom design, and the features you add. This guide explains what drives the price, using Parsian IT's published fixed-price packages.",
        "body": [
          "When you ask several companies for a website quote, the numbers can be far apart. Usually that's not because one is cheap and another expensive; they are quoting different things. This guide explains what drives the price of a website and what you are paying for, using Parsian IT's published fixed-price packages.",
          "## Four decisions that affect the price most",
          "- The type of site: a company or product site, an online store, or a web application with user accounts.",
          "- WordPress or a custom build with Next.js and Node.js.",
          "- A ready theme or a custom UI design.",
          "- The features you add: online booking, integrations, multiple languages, AI.",
          "## Real numbers from our packages",
          "| Package | Price | Timeline | What it is |",
          "| Launch Site | $2,500 | 3 weeks | A 5 to 8 page website that explains your product and turns visitors into leads |",
          "| MVP Sprint | $9,500 | 8 weeks | The first working version of a web product, with sign-up, a user dashboard and an admin panel |",
          "| AI Add-on | $3,500 | 3 to 4 weeks | An AI chat assistant or sales agent added to a product you already have |",
          "Payment is by milestone: for the Launch Site, 50% to start and 50% on delivery. You see the work before each payment.",
          "## What the base price includes",
          "The Launch Site package includes 5 to 8 pages, UI design in Figma, a Next.js or WordPress build, a CMS so your team can edit content, basic SEO, analytics and a lead form. Full source code and accounts are handed over on final payment.",
          "## Costs that are often left out of a quote",
          "- Domain and hosting, which you usually pay for directly.",
          "- Content: page text, product data, photos. If you don't have it, writing it is extra work.",
          "- Paid themes, plugins or third-party services such as email, maps or payment providers.",
          "- Translation and a second language, if you need English and Arabic.",
          "Ask every company what their quote includes and excludes, so you compare like with like.",
          "## How extra features raise the price",
          "Anything outside a package, such as online booking with special rules, a customer portal, or integration with accounting, a CRM or inventory, is quoted separately as a fixed-price add-on before we build it. Integrations vary the most, because the effort depends on the other system.",
          "## Costs after launch",
          "A website needs updates, security patches, backups and small changes. Our monthly Care Plans start at $490 (updates, security patches, uptime monitoring and 5 hours of development); Growth is $1,200 and Scale is $2,400 a month. Budget for this from the start.",
          "## How to set the right budget",
          "Write down the goal of the site, the pages and features you need now, and what can wait for a second phase. Start with what brings customers, launch it, and add the rest once you see real data. If you send us that list, we'll give you a fixed quote within 48 hours."
        ],
        "links": [
          {
            "href": "/en/packages/",
            "label": "Fixed-price packages"
          },
          {
            "href": "/en/services/web-development/",
            "label": "Web development"
          },
          {
            "href": "/en/blog/wordpress-or-custom-website/",
            "label": "WordPress or a custom website?"
          },
          {
            "href": "/en/blog/mvp-before-the-full-system/",
            "label": "Build an MVP before the full system"
          }
        ],
        "faqs": [
          {
            "q": "How much does a website cost?",
            "a": "At Parsian IT, the Launch Site package, a 5 to 8 page website with UI design, CMS, basic SEO and a lead form, is $2,500 and takes 3 weeks. A first working version of a web product (MVP Sprint) is $9,500 over 8 weeks."
          },
          {
            "q": "Why are website quotes so different?",
            "a": "Because companies quote different things: WordPress or custom, a ready theme or custom design, and different features. Ask what each quote includes and excludes."
          },
          {
            "q": "How much does website maintenance cost?",
            "a": "Our monthly Care Plans are $490 (Basic), $1,200 (Growth) and $2,400 (Scale), covering updates, security patches, monitoring and development hours."
          }
        ]
      },
      "ar": {
        "title": "كم تكلفة بناء موقع إلكتروني، وعلى ماذا تدفع؟",
        "metaTitle": "كم تكلفة الموقع الإلكتروني؟ ما الذي يحدد السعر",
        "excerpt": "تعتمد تكلفة الموقع على نوعه، وهل هو ووردبريس أم مخصص، وقالب جاهز أم تصميم مخصص، والميزات التي تضيفها. يشرح هذا الدليل ما يحدد السعر من خلال باقات بارسيان آي تي المنشورة بأسعار ثابتة.",
        "body": [
          "عندما تطلب عروض أسعار لموقع من عدة شركات، قد تتباعد الأرقام كثيراً. والسبب عادة ليس أن إحداها رخيصة والأخرى غالية، بل أنها تسعّر أشياء مختلفة. يشرح هذا الدليل ما يحدد سعر الموقع وعلى ماذا تدفع، من خلال باقات بارسيان آي تي المنشورة بأسعار ثابتة.",
          "## أربعة قرارات تؤثر في السعر أكثر من غيرها",
          "- نوع الموقع: موقع شركة أو منتج، أو متجر إلكتروني، أو تطبيق ويب بحسابات مستخدمين.",
          "- ووردبريس أم بناء مخصص بـ Next.js وNode.js.",
          "- قالب جاهز أم تصميم واجهات مخصص.",
          "- الميزات التي تضيفها: الحجز الإلكتروني، والربط بأنظمة أخرى، وتعدد اللغات، والذكاء الاصطناعي.",
          "## أرقام حقيقية من باقاتنا",
          "| الباقة | السعر | المدة | ما هي |",
          "| موقع الإطلاق | $2,500 | 3 أسابيع | موقع من 5 إلى 8 صفحات يعرّف بمنتجك ويحوّل الزوار إلى عملاء محتملين |",
          "| النسخة الأولية MVP | $9,500 | 8 أسابيع | النسخة العاملة الأولى من منتج ويب، بتسجيل ولوحة مستخدم ولوحة إدارة |",
          "| إضافة الذكاء الاصطناعي | $3,500 | من 3 إلى 4 أسابيع | مساعد محادثة أو وكيل مبيعات ذكي يضاف إلى منتج تملكه |",
          "الدفع على مراحل: في باقة موقع الإطلاق، 50% عند البدء و50% عند التسليم. وترى العمل قبل كل دفعة.",
          "## ما الذي يشمله السعر الأساسي",
          "تشمل باقة موقع الإطلاق من 5 إلى 8 صفحات، وتصميم الواجهات في Figma، والتطوير بـ Next.js أو WordPress، ونظام إدارة محتوى يتيح لفريقك التعديل، وتهيئة أساسية لمحركات البحث، وأدوات تحليل الزيارات، ونموذجاً لاستقبال العملاء المحتملين. ويُسلَّم الكود المصدري والحسابات كاملة عند الدفعة الأخيرة.",
          "## تكاليف تُغفل غالباً في عروض الأسعار",
          "- النطاق والاستضافة، وتدفعها عادة مباشرة.",
          "- المحتوى: نصوص الصفحات وبيانات المنتجات والصور. وإذا لم تكن جاهزة، فكتابتها عمل إضافي.",
          "- القوالب والإضافات المدفوعة أو الخدمات الخارجية مثل البريد والخرائط ومزودي الدفع.",
          "- الترجمة واللغة الثانية، إذا كنت تحتاج العربية والإنجليزية.",
          "اسأل كل شركة عما يشمله عرضها وما لا يشمله، لتقارن بين أمور متماثلة.",
          "## كيف ترفع الميزات الإضافية السعر",
          "أي شيء خارج الباقة، مثل الحجز بقواعد خاصة أو بوابة للعملاء أو الربط بالمحاسبة أو نظام CRM أو المخزون، نسعّره بشكل منفصل كإضافة بسعر ثابت قبل تنفيذه. والربط بالأنظمة هو الأكثر تفاوتاً، لأن الجهد يعتمد على النظام الآخر.",
          "## تكاليف ما بعد الإطلاق",
          "يحتاج الموقع إلى تحديثات وإصلاحات أمنية ونسخ احتياطي وتعديلات صغيرة. تبدأ خطط الرعاية الشهرية لدينا من $490 (تحديثات وإصلاحات أمنية ومراقبة التشغيل و5 ساعات تطوير)، وخطة Growth بـ $1,200 وخطة Scale بـ $2,400 شهرياً. ضع هذا في الميزانية من البداية.",
          "## كيف تحدد الميزانية المناسبة",
          "اكتب هدف الموقع والصفحات والميزات التي تحتاجها الآن وما يمكن تأجيله لمرحلة ثانية. ابدأ بما يجلب العملاء، وأطلقه، ثم أضف الباقي بعد أن ترى بيانات حقيقية. وإذا أرسلت لنا هذه القائمة، نقدّم لك عرض سعر ثابتاً خلال 48 ساعة."
        ],
        "links": [
          {
            "href": "/ar/packages/",
            "label": "باقات بأسعار ثابتة"
          },
          {
            "href": "/ar/services/web-development/",
            "label": "تطوير المواقع"
          },
          {
            "href": "/ar/blog/wordpress-or-custom-website/",
            "label": "ووردبريس أم موقع مخصص؟"
          },
          {
            "href": "/ar/blog/mvp-before-the-full-system/",
            "label": "ابدأ بنسخة أولية قبل النظام الكامل"
          }
        ],
        "faqs": [
          {
            "q": "كم تكلفة بناء موقع إلكتروني؟",
            "a": "في بارسيان آي تي، باقة موقع الإطلاق، وهي موقع من 5 إلى 8 صفحات بتصميم واجهات ونظام إدارة محتوى وتهيئة أساسية لمحركات البحث ونموذج للعملاء المحتملين، سعرها $2,500 وتستغرق 3 أسابيع. والنسخة العاملة الأولى من منتج ويب (MVP) سعرها $9,500 خلال 8 أسابيع."
          },
          {
            "q": "لماذا تختلف عروض أسعار المواقع كثيراً؟",
            "a": "لأن الشركات تسعّر أشياء مختلفة: ووردبريس أم مخصص، وقالب جاهز أم تصميم مخصص، وميزات مختلفة. اسأل عما يشمله كل عرض وما لا يشمله."
          },
          {
            "q": "كم تكلفة صيانة الموقع؟",
            "a": "خطط الرعاية الشهرية لدينا بـ $490 (Basic) و$1,200 (Growth) و$2,400 (Scale)، وتشمل التحديثات والإصلاحات الأمنية والمراقبة وساعات التطوير."
          }
        ]
      },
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
        ],
        "faqs": [
          {
            "q": "قیمت طراحی سایت در ۱۴۰۵ از چند شروع می‌شود؟",
            "a": "در تعرفهٔ آذر ۱۴۰۵ پارسیان آی‌تی، سایت وردپرسی با قالب آماده از ۱۵ میلیون تومان (سایت شخصی) و سایت شرکتی از ۲۵ میلیون تومان شروع می‌شود. فروشگاه وردپرسی از ۴۰ و سایت اختصاصی با React و Node.js برای سایت شرکتی از ۵۵ میلیون تومان است."
          },
          {
            "q": "چه چیزهایی بیشترین اثر را روی هزینهٔ طراحی سایت دارند؟",
            "a": "نوع سایت (شخصی، شرکتی، فروشگاهی یا پزشکی)، فناوری (وردپرس یا اختصاصی)، قالب آماده یا طراحی اختصاصی، و امکانات اضافه مثل صفحه‌های بیشتر، زبان دوم و اتصال به CRM."
          },
          {
            "q": "چه هزینه‌هایی معمولاً در قیمت طراحی سایت نیست؟",
            "a": "هاست و دامنه، قالب و افزونه‌های پولی، پیامک و درگاه پرداخت، عکاسی و تولید محتوا، و پشتیبانی بعد از دورهٔ رفع اشکال."
          },
          {
            "q": "هزینهٔ پشتیبانی سایت بعد از تحویل چقدر است؟",
            "a": "پلن پشتیبانی ماهانهٔ پارسیان آی‌تی برای سایت وردپرسی از ۲ میلیون و برای سایت اختصاصی از ۴ میلیون تومان در ماه شروع می‌شود."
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
    "updated": "2026-12-21",
    "copy": {
      "en": {
        "title": "WordPress or a custom website? A practical guide for businesses",
        "metaTitle": "WordPress or Custom Website: Which Is Right for Your Business?",
        "excerpt": "WordPress is faster and cheaper to launch; a custom site gives you more flexibility and speed. This guide helps you choose based on your business, budget and plans for the next few years.",
        "body": [
          "One of the first questions anyone asks when planning a website is whether it should be built on WordPress or custom-built. The right answer depends on your business, your budget and your plans for the next few years, not on which technology is newer. This guide explains the differences in plain terms.",
          "## What is WordPress, and what is a custom website?",
          "WordPress is a ready-made content management system that is extended with themes and plugins. Much of the work already exists, and we configure and customize it for your business. A custom website is coded from scratch; at Parsian IT we usually use React and Next.js for the front end and Node.js for the back end and admin panel.",
          "## When is WordPress the better choice?",
          "- A corporate, personal or clinic website that is mostly about presenting your work and publishing content.",
          "- An online store with standard products and a standard checkout.",
          "- Your team wants to add articles and products themselves.",
          "- Budget and time are limited and you want to launch soon.",
          "For example, a corporate site on WordPress with a ready theme usually takes 2 to 3 weeks; with a custom design or a custom build it takes 5 to 10 weeks, from the day content and access are ready.",
          "## When is a custom website worth it?",
          "- The site needs features no plugin offers well, such as a customer portal, complex price calculation or booking with special rules.",
          "- It has to connect to other systems: accounting, inventory, a CRM or your internal software.",
          "- You have high traffic or speed is critical.",
          "- The site will grow into a software product developed over several years.",
          "## Side-by-side comparison",
          "| Criterion | WordPress | Custom website (Next.js and Node.js) |",
          "| Upfront cost | Lower, because much of the work already exists | Higher, because it is built from scratch |",
          "| Time to launch | Corporate site: 2 to 3 weeks with a ready theme | 5 to 10 weeks |",
          "| Speed | Good, with a light theme and the right setup | Usually faster |",
          "| Security and maintenance | Needs regular theme and plugin updates | Fewer third-party plugins; changes need a developer |",
          "| SEO | Can rank well | Can rank well |",
          "| Content editing | The familiar WordPress dashboard | A custom content admin panel |",
          "| Best for | Content sites and standard stores | Special features, integrations, high traffic |",
          "Either way, what decides rankings is content, structure and speed, not the name of the technology.",
          "## Common mistakes",
          "The first mistake is choosing a custom build for a site that only presents the company; budget that could go into content and marketing goes into code. The second is the opposite: building a complex system out of dozens of WordPress plugins, which becomes slow and fragile and eventually has to be rebuilt.",
          "## A middle path",
          "If you are still unsure, start with WordPress and build the special features alongside it, or build the front end with Next.js and read content from WordPress. We explain the second approach in our article on classic versus headless WordPress.",
          "If you like, send us what your site needs and we will tell you which path makes more sense and quote both."
        ],
        "links": [
          {
            "href": "/en/packages/",
            "label": "Fixed-price packages"
          },
          {
            "href": "/en/services/web-development/",
            "label": "Web development"
          },
          {
            "href": "/en/services/corporate-website-design/",
            "label": "Corporate website design"
          },
          {
            "href": "/en/blog/headless-cms-or-classic-wordpress/",
            "label": "Classic WordPress or headless?"
          }
        ],
        "faqs": [
          {
            "q": "Is WordPress or a custom website better?",
            "a": "For a corporate, personal or clinic site, or a store with a standard checkout and a limited budget, WordPress is usually the better choice. If the site needs special features, integrations with accounting or a CRM, high traffic or years of development, a custom site is worth it."
          },
          {
            "q": "How long does each take?",
            "a": "A corporate site on WordPress with a ready theme usually takes 2 to 3 weeks; with a custom design or a custom build, 5 to 10 weeks, from the day content and access are ready."
          },
          {
            "q": "Does a WordPress site rank worse on Google?",
            "a": "No. Both can rank well. Content, structure and speed decide rankings, not the technology."
          }
        ]
      },
      "ar": {
        "title": "ووردبريس أم موقع مخصص؟ دليل عملي للشركات",
        "metaTitle": "ووردبريس أم موقع مخصص: أيهما يناسب شركتك؟",
        "excerpt": "ووردبريس أسرع وأقل تكلفة في الإطلاق، والموقع المخصص يمنحك مرونة وسرعة أكبر. يساعدك هذا الدليل على الاختيار حسب نشاطك وميزانيتك وخططك للسنوات القادمة.",
        "body": [
          "من أول الأسئلة عند التخطيط لموقع: هل يُبنى على ووردبريس أم يُبنى خصيصاً؟ الإجابة الصحيحة تعتمد على نشاطك وميزانيتك وخططك للسنوات القادمة، لا على أي تقنية أحدث. يشرح هذا الدليل الفروق بلغة بسيطة.",
          "## ما هو ووردبريس، وما هو الموقع المخصص؟",
          "ووردبريس نظام جاهز لإدارة المحتوى يُكمَّل بالقوالب والإضافات. جزء كبير من العمل موجود مسبقاً، ونحن نضبطه ونخصصه لنشاطك. أما الموقع المخصص فيُبرمج من الصفر؛ وفي بارسيان آي تي نستخدم عادة React وNext.js للواجهة وNode.js للخادم ولوحة الإدارة.",
          "## متى يكون ووردبريس الخيار الأفضل؟",
          "- موقع شركة أو موقع شخصي أو موقع عيادة يركز على التعريف ونشر المحتوى.",
          "- متجر إلكتروني بمنتجات ومسار شراء قياسي.",
          "- فريقك يريد إضافة المقالات والمنتجات بنفسه.",
          "- الميزانية والوقت محدودان وتريد الإطلاق قريباً.",
          "مثلاً، موقع الشركة على ووردبريس بقالب جاهز يستغرق عادة من أسبوعين إلى ثلاثة، وبتصميم مخصص أو موقع مبني خصيصاً من 5 إلى 10 أسابيع، من يوم جاهزية المحتوى والصلاحيات.",
          "## متى يستحق الموقع المخصص؟",
          "- يحتاج الموقع إلى ميزات لا توفرها الإضافات جيداً، مثل بوابة للعملاء أو حساب أسعار معقد أو حجز بقواعد خاصة.",
          "- يجب ربطه بأنظمة أخرى: المحاسبة أو المخزون أو نظام CRM أو برامجك الداخلية.",
          "- لديك زيارات عالية أو السرعة حاسمة.",
          "- سيتحول الموقع إلى منتج برمجي يتطور لسنوات.",
          "## مقارنة جنباً إلى جنب",
          "| المعيار | ووردبريس | موقع مخصص (Next.js وNode.js) |",
          "| التكلفة الأولية | أقل، لأن جزءاً كبيراً من العمل جاهز | أعلى، لأنه يُبنى من الصفر |",
          "| مدة الإطلاق | موقع الشركة: من أسبوعين إلى ثلاثة بقالب جاهز | من 5 إلى 10 أسابيع |",
          "| السرعة | جيدة مع قالب خفيف وإعداد صحيح | أسرع عادة |",
          "| الأمان والصيانة | يحتاج تحديثاً منتظماً للقالب والإضافات | إضافات خارجية أقل؛ التعديلات تحتاج مطوراً |",
          "| محركات البحث | يمكن أن يتصدر النتائج | يمكن أن يتصدر النتائج |",
          "| تحرير المحتوى | لوحة ووردبريس المألوفة | لوحة إدارة محتوى مخصصة |",
          "| الأنسب لـ | مواقع المحتوى والمتاجر القياسية | الميزات الخاصة والربط والزيارات العالية |",
          "في الحالتين، ما يحدد الترتيب هو المحتوى والبنية والسرعة، لا اسم التقنية.",
          "## أخطاء شائعة",
          "الخطأ الأول اختيار موقع مخصص لموقع يعرّف بالشركة فقط؛ فتذهب ميزانية كان يمكن صرفها على المحتوى والتسويق إلى البرمجة. والخطأ الثاني عكسه: بناء نظام معقد من عشرات إضافات ووردبريس، فيصبح بطيئاً وهشاً ويضطر صاحبه في النهاية لإعادة بنائه.",
          "## طريق وسط",
          "إذا لم تكن متأكداً بعد، ابدأ بووردبريس وابنِ الميزات الخاصة إلى جانبه، أو ابنِ الواجهة بـ Next.js واقرأ المحتوى من ووردبريس. نشرح الطريقة الثانية في مقالنا عن ووردبريس التقليدي والبنية المنفصلة.",
          "إذا رغبت، أرسل لنا احتياجات موقعك وسنخبرك أي الطريقين أنسب ونقدّم عرض سعر لكليهما."
        ],
        "links": [
          {
            "href": "/ar/packages/",
            "label": "باقات بأسعار ثابتة"
          },
          {
            "href": "/ar/services/web-development/",
            "label": "تطوير المواقع"
          },
          {
            "href": "/ar/services/corporate-website-design/",
            "label": "تصميم مواقع الشركات"
          },
          {
            "href": "/ar/blog/headless-cms-or-classic-wordpress/",
            "label": "ووردبريس التقليدي أم البنية المنفصلة؟"
          }
        ],
        "faqs": [
          {
            "q": "أيهما أفضل: ووردبريس أم موقع مخصص؟",
            "a": "لموقع شركة أو موقع شخصي أو عيادة، أو متجر بمسار شراء قياسي وميزانية محدودة، يكون ووردبريس عادة الخيار الأفضل. وإذا احتاج الموقع ميزات خاصة أو ربطاً بالمحاسبة أو CRM أو زيارات عالية أو تطويراً لسنوات، فالموقع المخصص يستحق."
          },
          {
            "q": "كم يستغرق كل منهما؟",
            "a": "موقع الشركة على ووردبريس بقالب جاهز يستغرق عادة من أسبوعين إلى ثلاثة، وبتصميم مخصص أو موقع مبني خصيصاً من 5 إلى 10 أسابيع، من يوم جاهزية المحتوى والصلاحيات."
          },
          {
            "q": "هل يظهر موقع ووردبريس أضعف في Google؟",
            "a": "لا. كلاهما يمكن أن يتصدر النتائج. المحتوى والبنية والسرعة هي ما يحدد الترتيب، لا التقنية."
          }
        ]
      },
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
          "| محور | وردپرس | سایت اختصاصی (Next.js و Node.js) |",
          "| هزینهٔ اولیه (سایت شرکتی) | از ۲۵ میلیون تومان، با قالب آماده | از ۵۵ میلیون تومان |",
          "| زمان راه‌اندازی | ۱۰ تا ۱۵ روز کاری، با قالب آماده | ۲۰ تا ۳۰ روز کاری، با رابط آماده |",
          "| سرعت سایت | خوب، با قالب سبک و تنظیمات درست | معمولاً سریع‌تر |",
          "| امنیت و نگهداری | به‌روزرسانی منظم قالب و افزونه‌ها لازم است | افزونهٔ شخص ثالث کمتر؛ تغییرات با برنامه‌نویس |",
          "| سئو | می‌تواند خوب دیده شود | می‌تواند خوب دیده شود |",
          "| ویرایش محتوا | پنل آشنای وردپرس | پنل مدیریت محتوای اختصاصی |",
          "| مناسب برای | سایت معرفی، محتوایی و فروشگاه استاندارد | امکانات خاص، اتصال به سیستم‌های دیگر، ترافیک بالا |",
          "در هر دو حالت، چیزی که رتبه را تعیین می‌کند محتوا، ساختار و سرعت است، نه نام فناوری.",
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
        ],
        "faqs": [
          {
            "q": "وردپرس بهتر است یا سایت اختصاصی؟",
            "a": "برای سایت شرکتی، شخصی یا فروشگاه با مسیر خرید استاندارد و بودجهٔ محدود، وردپرس انتخاب بهتری است. اگر سایت امکانات خاص، اتصال به حسابداری یا CRM، ترافیک بالا یا برنامهٔ توسعهٔ چندساله دارد، سایت اختصاصی می‌ارزد."
          },
          {
            "q": "تفاوت قیمت سایت وردپرسی و اختصاصی چقدر است؟",
            "a": "در تعرفهٔ فعلی پارسیان آی‌تی، سایت شرکتی وردپرسی با قالب آماده از ۲۵ میلیون تومان و در ۱۰ تا ۱۵ روز کاری آماده می‌شود؛ همین سایت به‌صورت اختصاصی از ۵۵ میلیون تومان و ۲۰ تا ۳۰ روز کاری است."
          },
          {
            "q": "سایت وردپرسی در گوگل ضعیف‌تر دیده می‌شود؟",
            "a": "نه. هر دو می‌توانند در گوگل خوب دیده شوند. رتبه را محتوا، ساختار و سرعت تعیین می‌کند، نه نام فناوری."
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
        "metaTitle": "Logistics CRM: What a Logistics Company Should Build First",
        "excerpt": "A logistics CRM should put quotes, inventory, deliveries and calls in one place, not copy a generic sales pipeline. Here is what a logistics company should build first.",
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
          "Phone is still the main sales channel in logistics. Click-to-call, automatic call logging and SMS from the customer record save reps time and give managers real data. If you use RingCentral, its APIs make this integration straightforward. Our [RingCentral CRM integration guide](/en/blog/ringcentral-crm-integration/) covers the details.",
          "## 6. Roles that match how the company works",
          "Sales reps, dispatchers, managers and partners need different views and permissions. Design roles early: retrofitting them into a live system is slow and risky.",
          "## What to leave for later",
          "Advanced forecasting, complex commission rules and custom report builders are valuable, but they depend on clean data from the steps above. Ship the core flow first, put it in front of the team, and let real use decide what comes next.",
          "## Build or buy?",
          "If your process fits a standard pipeline, a configured off-the-shelf CRM is cheaper. If your quotes, inventory and deliveries are your competitive edge, a custom CRM, or a custom layer on top of an existing one, usually pays for itself. See how we approach [custom CRM development for B2B distributors](/en/services/crm-development/), including a worked quote-to-follow-up example. We are happy to look at your process and tell you honestly which side you are on."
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
        "metaTitle": "RingCentral Integrations for Custom CRMs: Calls, SMS and Logs",
        "excerpt": "RingCentral integrations for a custom CRM: click-to-call, automatic call logging, SMS and call recordings through the RingCentral APIs, and the pitfalls to plan for.",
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
          "Once calls and messages live on the customer record, managers see real activity instead of self-reported numbers, and reps stop switching between tools. It also gives an AI sales agent or a scoring model the history it needs. In a logistics or sales-heavy business, this is often the integration with the fastest payback. If calls are only one part of the problem, and pricing, stock and quote approvals also live in separate tools, read about our [custom CRM development for B2B distributors](/en/services/crm-development/)."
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
        "metaTitle": "How to Specify a Product: Goals, Non-Goals and Acceptance Criteria",
        "excerpt": "How to specify a product so your team builds the right thing: a short spec that records the goal, what you will not build, and the acceptance criteria that say when the work is done.",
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
