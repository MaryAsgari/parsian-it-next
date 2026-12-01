'use client';

import dynamic from 'next/dynamic';
import { Mail, Phone, MapPin } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { SITE } from '@/config/site';
import SectionTitle from '@/components/ui/SectionTitle';
import ContactForm from './ContactForm';

const ContactSphere = dynamic(() => import('@/components/three/ContactSphere'), { ssr: false });

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  serviceOptions: string[];
  companyOptions: string[];
}

export default function ContactSection({ messages, serviceOptions, companyOptions }: Props) {
  return (
    <section id="contact" className="section section--proto contact-section">
      <div className="contact-section__bg" aria-hidden>
        <ContactSphere />
      </div>

      <div className="container-proto contact-section__inner">
        <div className="contact-grid">
          <div className="contact-intro gsap-reveal">
            <span className="sec-eyebrow-proto">{messages['contact.label']}</span>
            <SectionTitle
              title={messages['contact.title'] ?? "Let's Talk|Your Next Project"}
              className="contact-title"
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
            <p className="contact-form-card__label">{messages['contact.formLabel'] ?? 'Fill This Form Below'}</p>
            <ContactForm messages={messages} serviceOptions={serviceOptions} companyOptions={companyOptions} />
          </div>
        </div>
      </div>
    </section>
  );
}
