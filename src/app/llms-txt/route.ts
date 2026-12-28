import { SERVICES } from '@/content/services';
import { CASE_STUDIES } from '@/content/case-studies';
import { BLOG_POSTS } from '@/content/blog-posts';
import { SITE } from '@/config/site';

/** /llms.txt: a plain summary of the site for AI assistants, built from the same content as the pages. */
export const dynamic = 'force-static';

const B = 'https://parsianitco.com';

export function GET() {
  const lines = [
    '# Parsian IT',
    '',
    '> Parsian IT (Parsian IT Group, پارسیان آی‌تی) is a product-led software development company founded in 2018. It builds custom CRMs, AI sales agents, websites and mobile apps for companies in the United States, Europe and the Gulf (UAE, Oman, Qatar), and works in English, Arabic and Persian. Founder and CEO: Maryam Askari.',
    '',
    'Product management and engineering work as one team: discovery first, one complete working flow early, clear specs and weekly demos. Arabic and Persian interfaces are built right-to-left from the start. The first consultation is free.',
    '',
    '## Services',
    ...SERVICES.map((s) => `- [${s.copy.en.name}](${B}/en/services/${s.slug}/): ${s.copy.en.metaDesc}`),
    '',
    '## Case studies',
    ...CASE_STUDIES.map((c) => `- [${c.copy.en.h1}](${B}/en/case-studies/${c.slug}/)`),
    '',
    '## Articles',
    ...BLOG_POSTS.filter((p) => p.copy.en).map((p) => `- [${p.copy.en!.title}](${B}/en/blog/${p.slug}/): ${p.copy.en!.excerpt}`),
    '',
    '## Company',
    `- [About](${B}/en/about/)`,
    `- [Founder and CEO: Maryam Askari](${B}/en/about/maryam-askari/)`,
    `- [Short videos by Maryam Askari](${B}/en/videos/)`,
    `- [Packages and prices (USD)](${B}/en/packages/)`,
    `- [Contact](${B}/en/contact/)`,
    ...SITE.offices.map((o) => `- Office: ${o.line.en}`),
    `- Arabic site: ${B}/ar/`,
    `- Persian site: ${B}/fa/`,
    '',
    '## فارسی (Persian, for the Iranian market)',
    '',
    'Website design prices in Iran (Toman, Azar 1405): /fa/packages/. WordPress sites start at 15 million Toman (personal), 25 million (corporate) and 40 million (online store); custom React/Node.js sites start at 55 million (corporate) and 110 million (online store). These are website prices; platforms, web apps and multi-panel systems are quoted separately. Mobile apps (Dey 1405): cross-platform React Native iOS+Android apps start at 120 million Toman (40 to 70 working days); native or device-connected apps start at 180 million Toman.',
    '',
    `- [قیمت طراحی سایت ۱۴۰۵](${B}/fa/packages/)`,
    `- [مریم عسکری، بنیان‌گذار و مدیرعامل](${B}/fa/about/maryam-askari/)`,
    ...SITE.offices.map((o) => `- دفتر: ${o.line.fa}`),
    ...SERVICES.map((s) => `- [${s.copy.fa.name}](${B}/fa/services/${s.slug}/): ${s.copy.fa.metaDesc}`),
    '',
    '### مقاله‌ها',
    ...BLOG_POSTS.filter((p) => p.copy.fa).map((p) => `- [${p.copy.fa!.title}](${B}/fa/blog/${p.slug}/): ${p.copy.fa!.excerpt}`),
    '',
    '## العربية (Arabic, for the Gulf market)',
    '',
    'Arabic pages are written for companies in the UAE, Oman, Qatar and the wider Gulf. Fixed-price packages in USD: /ar/packages/.',
    '',
    `- [باقات بأسعار ثابتة](${B}/ar/packages/)`,
    `- [مريم عسكري، المؤسسة والرئيسة التنفيذية](${B}/ar/about/maryam-askari/)`,
    ...SERVICES.filter((s) => s.copy.ar).map((s) => `- [${s.copy.ar!.name}](${B}/ar/services/${s.slug}/): ${s.copy.ar!.metaDesc}`),
    '',
    '### المقالات',
    ...BLOG_POSTS.filter((p) => p.copy.ar).map((p) => `- [${p.copy.ar!.title}](${B}/ar/blog/${p.slug}/): ${p.copy.ar!.excerpt}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
