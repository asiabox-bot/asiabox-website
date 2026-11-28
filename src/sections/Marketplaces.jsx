import React from 'react';
import SectionTitle from '../components/SectionTitle';
import WhatsAppButton from '../components/WhatsAppButton';
import { company } from '../data/company';
import './Marketplaces.css';

const PLATFORMS = [
  { name: 'Pinduoduo', note: 'Китайский маркетплейс' },
  { name: 'Taobao', note: 'Китайский маркетплейс' },
  { name: 'Tmall', note: 'Китайский маркетплейс' },
  { name: 'Poizon', note: 'Китайская торговая площадка' },
  { name: '1688', note: 'Оптовая площадка Китая' },
  {
    name: 'Другие площадки и продавцы',
    note: 'Другие китайские маркетплейсы, магазины, частные продавцы, производители и поставщики'
  }
];

export default function Marketplaces() {
  return (
    <section id="marketplaces" className="section" aria-labelledby="marketplaces-heading">
      <div className="container">
        <div className="marketplaces__box">
          <SectionTitle
            eyebrow="Площадки и продавцы"
            title="Покупайте в Китае — мы поможем с доставкой"
            subtitle="Заказывайте товары с популярных китайских площадок или напрямую у продавцов. Если вам нужна помощь с оформлением заказа, мы поможем разобраться с покупкой."
          />

          <div className="marketplaces__grid" role="list">
            {PLATFORMS.map((platform) => (
              <div key={platform.name} className="marketplace-card" role="listitem">
                <div className="marketplace-card__name">{platform.name}</div>
                <div className="marketplace-card__note">{platform.note}</div>
              </div>
            ))}
          </div>

          <div className="marketplaces__cta">
            <p className="marketplaces__cta-text">
              Нужна консультация по оформлению заказа или реквизитам склада в Китае? Напишите нам в WhatsApp.
            </p>
            <WhatsAppButton
              href={company.whatsappUrl}
              label="Помочь с покупкой"
              variant="primary"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
