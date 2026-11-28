import { setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getMessages } from '@/lib/messages';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params;
  setContentLocale(loc);
  const locale = loc as Locale;
  const raw = await getMessages(locale) as Record<string, unknown>;
  const messages: Record<string,string> = {};
  const flatten = (o: Record<string,unknown>, p='') => {
    for(const [k,v] of Object.entries(o)){
      const key=p?p+'.'+k:k;
      if(typeof v==='string') messages[key]=v;
      else if(v&&typeof v==='object') flatten(v as Record<string,unknown>,key);
    }
  };
  flatten(raw);
  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="pt-24 container section min-h-screen">
        <p className="text-[var(--text2)]">Coming soon...</p>
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
