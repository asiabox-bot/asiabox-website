import React, { useState } from 'react';
import Button from '../components/Button';
import WhatsAppButton from '../components/WhatsAppButton';
import { company } from '../data/company';
import './Hero.css';

const HERO_HIGHLIGHTS = [
  'Доставка 6–14 дней.',
  'Более 1 500 клиентов.',
  '4 филиала в Бишкеке.'
];

export default function Hero() {
  const [imageError, setImageError] = useState(false);

  const handleScrollToBranches = (e) => {
    e.preventDefault();
    const branchesEl = document.getElementById('branches');
    if (branchesEl) {
      branchesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{company.brandName} • {company.city}</span>
          </div>

          <h1 id="hero-title" className="hero__title">
            Доставка товаров из <span className="hero__title-accent">Китая</span> в Кыргызстан
          </h1>

          <p className="hero__subtitle">
            Заказывайте товары с китайских маркетплейсов и напрямую у продавцов. Мы доставим ваши покупки в Кыргызстан.
          </p>

          <div className="hero__highlights" role="list" aria-label="Ключевые показатели">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item} className="hero__highlight-item" role="listitem">
                <p className="hero__highlight-text">{item}</p>
              </div>
            ))}
          </div>

          <div className="hero__actions">
            <WhatsAppButton
              href={company.whatsappUrl}
              label="Заказать доставку"
              variant="primary"
            />
            <Button
              href="#branches"
              variant="secondary"
              onClick={handleScrollToBranches}
            >
              Наши филиалы
            </Button>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            {!imageError ? (
              <img
                src="/images/hero-image.png"
                alt="Доставка товаров из Китая в Кыргызстан с AsiaBox"
                className="hero__img"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="hero__placeholder" role="img" aria-label="Композиция главного экрана AsiaBox">
                <span className="hero__seal">ASIABOX • КИТАЙ → БИШКЕК</span>
                <div className="hero__placeholder-center">
                  <div className="hero__placeholder-brand">{company.brandName}</div>
                  <div className="hero__placeholder-route">Китай → Кыргызстан • {company.deliveryTerm}</div>
                </div>
                <div className="hero__stamp-bar">
                  <span>{company.clientsCount} клиентов</span>
                  <span>{company.branchesCount} в Бишкеке</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
