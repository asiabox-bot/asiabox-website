import React from 'react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import WhatsAppButton from '../components/WhatsAppButton';
import { company } from '../data/company';
import './Contacts.css';

export default function Contacts() {
  const socialEntries = Object.entries(company.socials || {}).filter(([, url]) =>
    Boolean(url && url.trim())
  );

  return (
    <section id="contacts" className="section" aria-labelledby="contacts-heading">
      <div className="container">
        <SectionTitle
          eyebrow="Контакты"
          title="Свяжитесь с нами"
          subtitle="Ответим на вопросы по доставке из Китая, реквизитам склада и работе филиалов."
        />

        <div className="contacts__grid">
          <div className="contact-card">
            <div>
              <div className="contact-card__label">Телефон</div>
              <a href={company.phoneHref} className="contact-card__value">
                {company.phoneDisplay}
              </a>
            </div>
            <Button href={company.phoneHref} variant="secondary" fullWidth>
              Позвонить
            </Button>
          </div>

          <div className="contact-card">
            <div>
              <div className="contact-card__label">WhatsApp</div>
              <a
                href={company.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card__value"
              >
                {company.phoneDisplay}
              </a>
            </div>
            <WhatsAppButton
              href={company.whatsappUrl}
              label="Написать в WhatsApp"
              variant="primary"
              fullWidth
            />
          </div>

          <div className="contact-card">
            <div>
              <div className="contact-card__label">Email</div>
              <a href={company.emailHref} className="contact-card__value">
                {company.email}
              </a>
            </div>
            <Button href={company.emailHref} variant="secondary" fullWidth>
              Написать на Email
            </Button>
          </div>
        </div>

        {socialEntries.length > 0 && (
          <div className="contacts__socials" aria-label="Социальные сети">
            {socialEntries.map(([network, url]) => (
              <Button key={network} href={url} variant="ghost" size="sm" external>
                {network}
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
