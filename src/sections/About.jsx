import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { company } from '../data/company';
import './About.css';

export default function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="section section--sand" aria-labelledby="about-heading">
      <div className="container about__grid">
        <div className="about__content">
          <SectionTitle
            eyebrow="О компании"
            title="AsiaBox — ваш надёжный помощник в покупках из Китая"
          />

          <div className="about__text">
            <p>
              AsiaBox — сервис доставки товаров из Китая в Кыргызстан. Мы помогаем получать покупки с популярных китайских маркетплейсов, напрямую от продавцов, производителей и поставщиков.
            </p>
            <p>
              Более полутора лет мы помогаем клиентам приобретать товары в Китае и получать их в Бишкеке.
            </p>
            <p>
              Для удобства клиентов у нас есть собственное мобильное приложение, в котором можно отслеживать свои посылки.
            </p>
          </div>
        </div>

        <div className="about__visual">
          <div className="about__frame">
            {!imageError ? (
              <img
                src="/images/about-image.png"
                alt="Сервис доставки AsiaBox из Китая в Бишкек"
                className="about__img"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="about__placeholder" role="img" aria-label="О компании AsiaBox">
                <span className="about__placeholder-tag">{company.brandName} • {company.city}</span>
                <div>
                  <div className="about__placeholder-title">Покупки из Китая в Бишкек</div>
                  <p className="about__placeholder-sub" style={{ marginTop: '8px' }}>
                    Доставка с китайских маркетплейсов, от производителей, поставщиков и частных продавцов.
                  </p>
                </div>
                <div className="about__placeholder-sub">
                  Опыт работы: {company.experienceYears}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
