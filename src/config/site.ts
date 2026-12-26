/** تأسیس پارسیان آی‌تی — سال ۱۳۹۷ */
export const FOUNDED_JALALI_YEAR = 1397;

/** سال جاری شمسی برای محاسبهٔ سابقه (به‌روزرسانی سالانه) */
export const CURRENT_JALALI_YEAR = 1405;

export const SITE = {
  name: 'Parsian IT',
  slogan: 'Quality is our business plan',
  url: 'https://parsianitco.com',
  email: 'info@parsianitco.com',
  phone1: '+98 912 251 8754',
  phone2: '+98 253 291 9269',
  linkedin: 'https://www.linkedin.com/in/parsian-it-software-development-co-075387264/',
  instagram: 'https://www.instagram.com/masgari.parsianit/',
  /** Maryam Askari's channel (CEO) */
  youtube: 'https://www.youtube.com/@MaryamAskariIT',
  /** invite link to the company's Telegram channel; not a public profile, so it stays out of JSON-LD sameAs */
  telegram: 'https://t.me/+OGH_gjS4dNw1ZDI0',
  /** Neshan map listing of the Qom office (owner, 2026-12-16) */
  neshan: 'https://nshn.ir/c6_bsVpFOxQGZ0',
  /** Balad map listing «دفتر پارسیان آی تی» (owner, approved 2026-12-24) */
  balad: 'https://balad.ir/p/7dEqreIOAdqR1l',
  /** Office addresses (owner, 2026-12-26). Qom has the street only until the building number is confirmed. */
  offices: [
    {
      city: { fa: 'تهران', en: 'Tehran', ar: 'طهران' },
      line: {
        fa: 'تهران، خیابان شریعتی، پایین‌تر از بهار شیراز، پلاک ۳۵۰، واحد ۲۰',
        en: 'No. 350, Unit 20, Shariati St., south of Bahar-e Shiraz St., Tehran, Iran',
        ar: 'طهران، شارع شريعتي، جنوب تقاطع بهار شيراز، رقم 350، الوحدة 20',
      },
      streetAddress: 'خیابان شریعتی، پایین‌تر از بهار شیراز، پلاک ۳۵۰، واحد ۲۰',
      locality: 'Tehran',
      region: 'Tehran',
    },
    {
      city: { fa: 'قم', en: 'Qom', ar: 'قم' },
      line: { fa: 'قم، خیابان حافظ', en: 'Hafez St., Qom, Iran', ar: 'قم، شارع حافظ' },
      streetAddress: 'خیابان حافظ',
      locality: 'Qom',
      region: 'Qom',
    },
  ],
  /** company profiles on B2B directories, confirmed as ours by the owner (2026-12-16) */
  directories: [
    'https://www.goodfirms.co/company/parsian-it-group',
    'https://www.designrush.com/agency/profile/parsian-it-group',
    'https://www.sortlist.com/agency/parsian-it-group',
  ],
};

export const TEAM = [
  { img: '/team/maryam.webp',       fa: 'مریم عسکری',          en: 'Maryam Askari',       role_fa: 'مدیر عامل و بنیان‌گذار',             role_en: 'CEO & Founder',              tags: ['Leadership', 'Product', 'Strategy'] },
  { img: '/team/maryam-ahsan.webp', fa: 'مریم احسن',            en: 'Maryam Ahsan',        role_fa: 'دستیار مدیر پروژه | WordPress Dev',  role_en: 'PM Assistant | WordPress Dev',tags: ['Project Mgmt', 'WordPress'] },
  { img: '/team/reza.webp',         fa: 'رضا هاشمی',            en: 'Reza Hashemi',        role_fa: 'توسعه‌دهنده ارشد Full Stack',         role_en: 'Senior Full Stack Dev',      tags: ['Node.js', 'React', 'AWS'] },
  { img: '/team/saman.webp',        fa: 'سامان درامامی',        en: 'Saman Daramami',      role_fa: 'توسعه‌دهنده Frontend',               role_en: 'Frontend Developer',         tags: ['React', 'TypeScript', 'CSS'] },
  { img: '/team/javad.webp',        fa: 'جواد سرگزی',           en: 'Javad Sargazi',       role_fa: 'توسعه‌دهنده Full Stack',             role_en: 'Full Stack Developer',       tags: ['Node.js', 'React', 'Python'] },
  { img: '/team/erfan.webp',        fa: 'عرفان مومنی‌نسب',     en: 'Erfan Momeni',        role_fa: 'توسعه‌دهنده سیستم AI',              role_en: 'AI System Developer',        tags: ['Python', 'ML', 'NLP'] },
  { img: '/team/morteza.webp',      fa: 'مرتضی مردانی',         en: 'Morteza Mardani',     role_fa: 'توسعه‌دهنده سیستم AI',              role_en: 'AI System Developer',        tags: ['AI', 'LLM', 'PyTorch'] },
  { img: '/team/mahdi.webp',        fa: 'محمدمهدی امینی',       en: 'MM Amini',            role_fa: 'توسعه‌دهنده Python',                role_en: 'Python Developer',           tags: ['Python', 'Django', 'FastAPI'] },
  { img: '/team/sarkeshik.webp',    fa: 'محمدرضا سرکشیک',      en: 'MR Sarkeshik',        role_fa: 'توسعه‌دهنده WordPress',             role_en: 'WordPress Developer',        tags: ['WordPress', 'PHP', 'MySQL'] },
  { img: '/team/mj-delavari.webp',  fa: 'محمدجواد دلاوری',     en: 'MJ Delavari',         role_fa: 'توسعه‌دهنده Frontend',              role_en: 'Frontend Developer',         tags: ['Vue.js', 'React', 'UX'] },
  { img: '/team/kamalzadeh.webp',   fa: 'محمد کمال‌زاده',      en: 'M Kamalzadeh',        role_fa: 'توسعه‌دهنده ارشد Frontend',         role_en: 'Senior Frontend Dev',        tags: ['React', 'Next.js', 'TS'] },
  { img: '/team/aghajanian.webp',   fa: 'محمدجواد آقاجانیان',  en: 'MJ Aghajanian',       role_fa: 'توسعه‌دهنده ارشد Backend',          role_en: 'Senior Backend Dev',         tags: ['Node.js', 'MongoDB', 'Docker'] },
  { img: '/team/mostafa.webp',      fa: 'مصطفی قانع',           en: 'Mostafa Ghane',       role_fa: 'توسعه‌دهنده Backend',               role_en: 'Backend Developer',          tags: ['Python', 'Django', 'FastAPI'] },
  { img: '/team/sohrabi.webp',      fa: 'محمد سهرابی',          en: 'M Sohrabi',           role_fa: 'توسعه‌دهنده ارشد Android',          role_en: 'Android Senior Dev',         tags: ['Kotlin', 'Android'] },
  { img: '/team/azadeh.webp',       fa: 'آزاده پدرام',           en: 'Azadeh Pedram',       role_fa: 'پیاده‌سازی UI',                     role_en: 'UI Implementation',          tags: ['HTML', 'CSS', 'Figma'] },
  { img: '/team/ayeh.webp',         fa: 'آیه پدرام',             en: 'Ayeh Pedram',         role_fa: 'پیاده‌سازی UI',                     role_en: 'UI Implementation',          tags: ['HTML', 'CSS', 'React'] },
  { img: '/team/motahareh.webp',    fa: 'زهرا خدابخشی',          en: 'Z Khodabakhshi',      role_fa: 'وب و سئو',                           role_en: 'Web & SEO',                  tags: ['WordPress', 'SEO', 'HTML'] },
  { img: '/team/mahgol.webp',       fa: 'ماهگل محمدی',           en: 'Mahgol Mohammadi',    role_fa: 'توسعه‌دهنده Android',               role_en: 'Android Developer',          tags: ['Android', 'Java', 'Kotlin'] },
  { img: '/team/emad.webp',         fa: 'عماد رضوی',             en: 'Emad Razavi',         role_fa: 'توسعه‌دهنده Android Kotlin',        role_en: 'Android Kotlin Dev',         tags: ['Kotlin', 'Jetpack'] },
  { img: '/team/vahid.webp',        fa: 'وحید مروجی',            en: 'Vahid Morovati',      role_fa: 'توسعه‌دهنده Android',               role_en: 'Android Developer',          tags: ['Android', 'Kotlin'] },
  { img: '/team/hedieh.webp',       fa: 'هدیه تجویدی',           en: 'Hedieh Tajvidi',      role_fa: 'دستیار اجرایی',                     role_en: 'Executive Assistant',        tags: ['Admin', 'Support'] },
];

export const PORTFOLIO = [
  { id: 'usedconex',   img: '/portfoliop/usedconex/uc0.png',        title: 'UsedConex.com',   url: 'https://www.usedconex.com',      cat: 'Website + App',        color: '#22D3EE', tags: ['CRM','WordPress','React Native'], desc_fa: 'پلتفرم خرید و فروش کانتینر در آمریکا با قیمت‌گذاری آنی', desc_en: 'Used shipping container marketplace in USA with instant pricing', hasCRM: true,  hasApp: true },
  { id: 'ai-agent',    img: '/portfoliop/ai-agent/ai-agent.png',    title: 'AI Sales Agent',  url: 'https://smartsales.parsianitco.com', cat: 'AI Solution',          color: '#802392', tags: ['Python','Vertex AI','React'],             desc_fa: 'عامل فروش هوشمند با کنسول مدیریت real-time',             desc_en: 'AI sales agent with real-time management console',           hasCRM: false, hasApp: false },
  { id: 'italfit',     img: '/portfoliop/italfit/italfit1.jpg',     title: 'ItalFit',         url: 'https://italfitems.com',         cat: 'App + Web App',        color: '#F59E0B', tags: ['Kotlin','Bluetooth','Web App'],            desc_fa: 'سیستم مدیریت باشگاه EMS با کنترل دستگاه بلوتوث',        desc_en: 'EMS fitness management with Bluetooth device control',        hasCRM: false, hasApp: true  },
  { id: 'haramnama', img: '/portfoliop/haramnama/dashboard.webp', title: 'Haram-Nama', cat: 'CRM', color: '#1F6B57', tags: ['CRM','Sales','Accounting','Customer Portal'], desc_fa: 'سامانه CRM و مدیریت فروش با پنل مشتری و دفتر حساب', desc_en: 'CRM and sales management with customer portal and ledger', hasCRM: true, hasApp: false },
  { id: 'pullback',    img: '/portfoliop/pullback/pullback.webp',   title: 'Pullback',        url: 'https://www.pullback.com',       cat: 'Super App',            color: '#22D3EE', tags: ['React Native','FinTech','Cashback'],       desc_fa: 'پول‌بک — پاداش نقدی از هر خرید و تراکنش',               desc_en: 'Pullback — cashback rewards on every purchase and transaction', hasCRM: false, hasApp: true  },
  { id: 'hel3y',       img: '/portfoliop/hel3y/hel3y.png',        title: 'Hel3y',           url: 'https://www.hel3y.com',          cat: 'Health Platform',      color: '#10B981', tags: ['React.js','React Native','Healthcare'],    desc_fa: 'پلتفرم خدمات پزشکی در منزل',                           desc_en: 'Home medical services platform',                             hasCRM: false, hasApp: true  },
  { id: 'ava',         img: '/portfoliop/ava/ava1.png',         title: 'AvaEduGroup',     cat: 'EdTech Platform',      color: '#802392', tags: ['React.js','React Native','E-Learning'],    desc_fa: 'پلتفرم آموزش آنلاین با پادکست و دوره‌های روانشناسی',    desc_en: 'Online learning with podcasts and psychology courses',        hasCRM: false, hasApp: true  },
  { id: 'prum',        img: '/portfoliop/piyarum/piyarum.png',     title: 'Prum',            url: 'https://pipcom.ir',              cat: 'News Mobile App',      color: '#F59E0B', tags: ['Next.js','Media','LIVE'],                  desc_fa: 'اپ خبری با پایش رسانه و پخش زنده',                     desc_en: 'News app with media monitoring and LIVE broadcasting',        hasCRM: false, hasApp: true  },
  { id: 'jibjib',      img: '/portfoliop/jibjib/jibjib.png',      title: 'JibJib',          url: 'https://jibjib.app',             cat: 'Super App',            color: '#F59E0B', tags: ['React Native','FinTech','Cashback'],       desc_fa: 'جیب‌جیب — پاداش نقدی از هر خرید و تراکنش',              desc_en: 'JibJib — cashback rewards on every purchase and transaction', hasCRM: false, hasApp: true  },
  { id: 'taskytalk',   img: '/portfoliop/taskytalk/taskytalk.png',   title: 'TaskyTalk',       url: 'https://www.taskytalk.com',      cat: 'CRM Mobile App',       color: '#22D3EE', tags: ['React Native','CRM','Team'],               desc_fa: 'اپ CRM با مدیریت وظایف و چت تیمی',                    desc_en: 'Mobile CRM with task management and team chat',              hasCRM: true,  hasApp: true  },
  { id: 'taxiboard',   img: '/portfoliop/taxiboard/taxiboard1.png', title: 'TaxiBoard',       url: 'https://taxiboard.net',          cat: 'Digital Signage',      color: '#802392', tags: ['Digital Signage','Yasense','MQTT'],        desc_fa: 'نمایشگر دیجیتال هوشمند در تاکسی با کنترل از راه دور',  desc_en: 'Smart in-taxi digital display with remote control',           hasCRM: true,  hasApp: false },
  { id: 'mska',        img: '/portfoliop/mska/mska1.png',        title: 'MSKA',            url: 'https://www.iranmska.com',       cat: 'WordPress',            color: '#F59E0B', tags: ['React','WooCommerce','Sports'],            desc_fa: 'وبسایت انجمن شوتوکان ایران با فروشگاه ورزشی',           desc_en: 'Iran Shotokan Association website with sports store',         hasCRM: false, hasApp: false },
  { id: 'rezvanglass', img: '/portfoliop/rezvanglass/rezvanglass1.png', title: 'RezvanGlass',     url: 'https://www.rezvanglass.com',    cat: 'WordPress',            color: '#22D3EE', tags: ['WordPress','WooCommerce','E-Commerce'],    desc_fa: 'فروشگاه وردپرسی مخصوص فروش آینه و شیشه',               desc_en: 'WordPress store dedicated to mirror and glass sales',         hasCRM: false, hasApp: false },
  { id: 'hamihop',     img: '/portfoliop/hamihop/hamihop1.png',     title: 'HamiHop',         url: 'https://hamihop.com',            cat: 'E-Commerce',           color: '#10B981', tags: ['React','Next.js','E-Commerce'],            desc_fa: 'فروشگاه آنلاین لوازم حیوانات با اپ موبایل',            desc_en: 'Pet supplies store with mobile app',                          hasCRM: false, hasApp: true  },
  { id: 'psyiran',     img: '/portfoliop/psyiran/iran1.png',     title: 'PsyIran',         url: 'https://www.psyiran.com',        cat: 'Educational Website',  color: '#802392', tags: ['WordPress','WooCommerce','LMS'],           desc_fa: 'پلتفرم آموزش روانشناسی و زوج‌درمانی',                  desc_en: 'Psychology and couples therapy education platform',           hasCRM: false, hasApp: false },
  { id: 'shiindokht',  img: '/portfoliop/shiindokht/shindokht1.png', title: 'Shindokht',       url: 'https://www.shiindokht.com',     cat: 'Fashion Store',        color: '#F59E0B', tags: ['WordPress','WooCommerce','RTL'],           desc_fa: 'فروشگاه آنلاین پوشاک زنانه',                           desc_en: "Women's fashion online store",                                hasCRM: false, hasApp: false },
  { id: 'mehr',        img: '/portfoliop/mehr/meh1.png',        title: 'Mehr App',        cat: 'Subscription App',     color: '#22D3EE', tags: ['React Native','Subscription'],             desc_fa: 'اپ اشتراک با پلن‌های طلایی، نقره‌ای و برنزی',         desc_en: 'Subscription app with gold, silver and bronze plans',        hasCRM: true,  hasApp: true  },
  { id: 'yektashimi',  img: '/portfoliop/yektashimi/yektashimi1.png',  title: 'YektaShimi',      url: 'https://www.yektashimi.com',     cat: 'Industrial Website',   color: '#802392', tags: ['React.js','Charts','WordPress'],           desc_fa: 'وبسایت شرکت پتروشیمی با نمودار قیمت real-time',        desc_en: 'Petrochemical company website with real-time price charts',   hasCRM: false, hasApp: false },
  { id: 'sadattoys',   img: '/portfoliop/sadattoys/sadattoys.jpeg', title: 'SadaTToys', url: 'https://sadattoys.com', cat: 'WordPress', color: '#F472B6', tags: ['WordPress','WooCommerce','E-Commerce'], desc_fa: 'فروشگاه آنلاین اسباب‌بازی با وردپرس', desc_en: 'Toy e-commerce store built with WordPress', hasCRM: false, hasApp: false },
] ;

const normBrand = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Match trust-brand label to portfolio URL */
export function getPortfolioUrlByTitle(name: string): string | undefined {
  const key = normBrand(name);
  const item = PORTFOLIO.find((p) => {
    if (!('url' in p) || !p.url) return false;
    const title = normBrand(p.title);
    return title === key || title.includes(key) || key.includes(title);
  });
  return item?.url;
}

export const TECHS = [
  '⚛ React', '▲ Next.js', '⬡ Node.js', '🐍 Python', '💙 Flutter', 'TS TypeScript',
  '☁ AWS', '🐳 Docker', '🐘 PostgreSQL', '◆ GraphQL', '🧠 AI/LLM', '⚙ Kubernetes',
  '📱 React Native', '🍃 MongoDB', '🔴 Redis', '🔷 WordPress',
];

export const TRUST_BRANDS = PORTFOLIO.map((p) => p.title);

/** آمار واقعی — از داده‌های تیم، نمونه‌کار و مشتریان سایت */
export const COMPANY_STATS = {
  projects: PORTFOLIO.length,
  mobileApps: PORTFOLIO.filter((p) => p.hasApp).length,
  crmSystems: PORTFOLIO.filter((p) => p.hasCRM).length,
  years: CURRENT_JALALI_YEAR - FOUNDED_JALALI_YEAR,
  team: TEAM.length,
  clients: TRUST_BRANDS.length,
} as const;
