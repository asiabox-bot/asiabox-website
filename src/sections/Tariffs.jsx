import React from 'react';
import SectionTitle from '../components/SectionTitle';
import WhatsAppButton from '../components/WhatsAppButton';
import { tariffs, tariffsFallbackMessage } from '../data/tariffs';
import { company } from '../data/company';
import './Tariffs.css';

export default function Tariffs() {
  const hasTariffs = Array.isArray(tariffs) && tariffs.length > 0;

  return (
    <section id="tariffs" className="section section--sand" aria-labelledby="tariffs-heading">
      <div className="container">
        <SectionTitle
          eyebrow="Условия доставки"
          title="Тарифы на доставку"
        />

        {!hasTariffs ? (
          <div className="tariffs__empty-card">
            <p className="tariffs__empty-text">{tariffsFallbackMessage}</p>
            <WhatsAppButton
              href={company.whatsappUrl}
              label="Узнать стоимость доставки"
              variant="primary"
            />
          </div>
        ) : (
          <>
            <div className="tariffs__grid">
              {tariffs.map((tariff) => (
                <article key={tariff.id || tariff.name} className="tariff-card">
                  <h3 className="tariff-card__name">{tariff.name}</h3>
                  {tariff.pricePerKg && (
                    <div className="tariff-card__price">{tariff.pricePerKg}</div>
                  )}
                  {tariff.minWeight && (
                    <div className="tariff-card__meta">Минимальный вес: {tariff.minWeight}</div>
                  )}
                  {tariff.conditions && (
                    <div className="tariff-card__meta">{tariff.conditions}</div>
                  )}
                  {tariff.description && (
                    <p className="tariff-card__desc">{tariff.description}</p>
                  )}
                </article>
              ))}
            </div>

            <div className="tariffs__footer-cta">
              <WhatsAppButton
                href={company.whatsappUrl}
                label="Узнать стоимость доставки"
                variant="primary"
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
