'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Mail, Phone, MapPin } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { SITE } from '@/config/site';

const ContactSphere = dynamic(() => import('@/components/three/ContactSphere'), { ssr: false });

interface Props {
  locale: Locale;
  messages: Record<string, string>;
  serviceOptions: string[];
  companyOptions: string[];
}

export default function ContactSection({ locale, messages, serviceOptions, companyOptions }: Props) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' });

  const titleParts = (messages['contact.title'] ?? "Let's Talk|Your Next Project").split('|');
  const line1 = titleParts[0] ?? '';
  const line2 = titleParts[1] ?? '';

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.email.trim()) return;
    setSending(true);
    setError('');
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service: [form.company, form.service].filter(Boolean).join(' · ') || form.service,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error('send_failed');
      setSent(true);
      setForm({ name: '', email: '', company: '', service: '', message: '' });
    } catch {
      setError(messages['contact.error']);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section section--proto contact-section">
      <div className="contact-section__bg" aria-hidden>
        <ContactSphere />
      </div>

      <div className="container-proto contact-section__inner">
        <div className="contact-grid">
          <div className="contact-intro gsap-reveal">
            <span className="sec-eyebrow-proto">{messages['contact.label']}</span>
            <h2 className="section-title-proto">
              {line1}
              <br />
              <span className="gradient-text">{line2}</span>
            </h2>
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

          <div className="contact-form-card gsap-reveal" data-cursor="view">
            <p className="contact-form-card__label">{messages['contact.formLabel'] ?? 'Fill This Form Below'}</p>
            {sent ? (
              <div className="contact-success">
                <div className="contact-success__icon">✓</div>
                <p>{messages['contact.sent']}</p>
              </div>
            ) : (
              <div className="contact-form-fields">
                <div className="contact-form-row">
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="input-field-proto"
                    placeholder={messages['contact.name']}
                  />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="input-field-proto"
                    placeholder={messages['contact.email']}
                  />
                </div>
                <select
                  value={form.company}
                  onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                  className="input-field-proto"
                >
                  <option value="">{messages['contact.company'] ?? 'Company type'}</option>
                  {companyOptions.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={form.service}
                  onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                  className="input-field-proto"
                >
                  <option value="">{messages['contact.service']}</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  rows={4}
                  className={cn('input-field-proto', 'input-field-proto--area')}
                  placeholder={messages['contact.message']}
                />
                <button
                  type="button"
                  className={cn('btn-primary contact-submit', sending && 'contact-submit--loading')}
                  onClick={handleSubmit}
                  disabled={sending || !form.name.trim() || !form.email.trim()}
                >
                  {sending ? (
                    <>
                      <span className="contact-submit__spinner" aria-hidden />
                      {messages['contact.sending']}
                    </>
                  ) : (
                    messages['contact.send']
                  )}
                </button>
                {error && <p className="contact-error">{error}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
