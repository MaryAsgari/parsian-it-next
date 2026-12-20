'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { SITE } from '@/config/site';
import SectionTitle from '@/components/ui/SectionTitle';
import ContactForm from './ContactForm';

const ContactSphere = dynamic(() => import('@/components/three/ContactSphere'), { ssr: false });

/**
 * Performance: the sphere is decoration, and three.js is the largest script on the page.
 * Load it only on larger screens with a fine pointer, and only when the section comes near the viewport,
 * so phones (most of the PageSpeed score) never download or run it.
 */
function LazySphere() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia('(max-width: 820px), (pointer: coarse), (prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="contact-section__sphere-slot">{show ? <ContactSphere /> : null}</div>;
}

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  serviceOptions: string[];
  /** no longer asked: the booking form is kept short */
  companyOptions?: string[];
  /** h1 on the standalone /contact/ page; h2 (default) inside the home page */
  headingAs?: 'h1' | 'h2';
}

const FORM_LABEL: Record<Locale, string> = {
  fa: 'رزرو مشاورهٔ رایگان، در کمتر از یک دقیقه',
  en: 'Book a free consultation in under a minute',
  ar: 'احجز استشارة مجانية في أقل من دقيقة',
};

export default function ContactSection({ locale, messages, serviceOptions, headingAs }: Props) {
  return (
    <section id="contact" className="section section--proto contact-section">
      <div className="contact-section__bg" aria-hidden>
        <LazySphere />
      </div>

      <div className="container-proto contact-section__inner">
        <div className="contact-grid">
          <div className="contact-intro gsap-reveal">
            <span className="sec-eyebrow-proto">{messages['contact.label']}</span>
            <SectionTitle
              title={messages['contact.title'] ?? "Let's Talk|Your Next Project"}
              className="contact-title"
              {...(headingAs ? { as: headingAs } : {})}
            />
            <p className="contact-sub">{messages['contact.sub']}</p>

            <div className="contact-info-cards">
              <a href={`mailto:${SITE.email}`} className="contact-info-card">
                <Mail size={16} />
                <span className="ltr-value font-en">{SITE.email}</span>
              </a>
              <a href="tel:+989122518754" className="contact-info-card">
                <Phone size={16} />
                <span className="ltr-value font-en">{SITE.phone1}</span>
              </a>
              <div className="contact-info-card contact-info-card--static">
                <MapPin size={16} />
                <span>{messages['contact.location'] ?? 'Tehran, Iran'}</span>
              </div>
            </div>
          </div>

          <div className="contact-form-card gsap-reveal">
            <p className="contact-form-card__label">{FORM_LABEL[locale] ?? FORM_LABEL.fa}</p>
            <ContactForm locale={locale} messages={messages} serviceOptions={serviceOptions} />
          </div>
        </div>
      </div>
    </section>
  );
}
