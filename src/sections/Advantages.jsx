import React from 'react';
import SectionTitle from '../components/SectionTitle';
import './Advantages.css';

const ADVANTAGES_LIST = [
  {
    title: 'Доставка 6–14 дней',
    text: 'Получайте товары из Китая в Бишкеке.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    )
  },
  {
    title: 'Любые китайские маркетплейсы',
    text: 'Доставляем с Pinduoduo, Taobao, Tmall, Poizon, 1688 и других площадок.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 7h12l-1 12H7L6 7Z" />
        <path d="M9 7V5a3 3 0 0 1 6 0v2" />
      </svg>
    )
  },
  {
    title: 'Помощь с покупками',
    text: 'Помогаем разобраться с заказами на китайских маркетплейсах.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
      </svg>
    )
  },
  {
    title: '4 филиала в Бишкеке',
    text: 'Выбирайте удобный пункт выдачи.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    )
  },
  {
    title: 'Отслеживание посылок',
    text: 'Контролируйте информацию о своих отправлениях через наше мобильное приложение.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    )
  },
  {
    title: 'Работа напрямую с продавцами',
    text: 'Можно заказывать не только с маркетплейсов, но и напрямую у производителей, поставщиков и частных продавцов.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 7l9-4 9 4v10l-9 4-9-4V7Z" />
        <path d="M3 7l9 4 9-4M12 11v10" />
      </svg>
    )
  }
];

export default function Advantages() {
  return (
    <section id="advantages" className="section" aria-labelledby="advantages-heading">
      <div className="container">
        <SectionTitle
          eyebrow="Преимущества"
          title="Почему клиенты выбирают AsiaBox"
          subtitle="Понятный сервис доставки из Китая в Кыргызстан для личных и коммерческих заказов."
        />

        <div className="advantages__grid">
          {ADVANTAGES_LIST.map((item) => (
            <article key={item.title} className="advantage-card">
              <div className="advantage-card__icon">{item.icon}</div>
              <h3 className="advantage-card__title">{item.title}</h3>
              <p className="advantage-card__text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
