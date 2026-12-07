import { SERVICES } from '@/content/services';
import { CASE_STUDIES } from '@/content/case-studies';
import { BLOG_POSTS } from '@/content/blog-posts';

/** /llms.txt: a plain summary of the site for AI assistants, built from the same content as the pages. */
export const dynamic = 'force-static';

const B = 'https://parsianitco.com';

export function GET() {
  const lines = [
    '# Parsian IT',
    '',
    '> Parsian IT (Parsian IT Group, پارسیان آی‌تی) is a product-led software development company founded in 2019. It builds custom CRMs, AI sales agents, websites and mobile apps for companies in the United States, Europe and the Gulf (UAE, Oman, Qatar), and works in English, Arabic and Persian. Founder and CEO: Maryam Askari.',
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
    `- [Contact](${B}/en/contact/)`,
    `- Arabic site: ${B}/ar/`,
    `- Persian site: ${B}/fa/`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
