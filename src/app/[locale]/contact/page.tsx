import { setContentLocale } from '@/lib/content-i18n/server';
import { type Locale } from '@/lib/i18n';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ContactSection from '@/components/sections/home/ContactSection';
import { getMessages } from '@/lib/messages';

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
  const contactRaw = raw.contact as Record<string, unknown> | undefined;
  const serviceOptions = (contactRaw?.services as string[]) ?? [];
  const companyOptions = (contactRaw?.companyTypes as string[]) ?? [];

  return (
    <>
      <Navbar locale={locale} messages={messages} />
      <main className="contact-page">
        <ContactSection locale={locale} messages={messages} serviceOptions={serviceOptions} companyOptions={companyOptions} />
      </main>
      <Footer locale={locale} messages={messages} />
    </>
  );
}
