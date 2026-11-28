import React from 'react';
import SectionTitle from '../components/SectionTitle';
import './HowItWorks.css';

const STEPS = [
  {
    number: '01',
    stepLabel: 'Этап 1',
    title: 'Выберите товар',
    text: 'Найдите нужный товар на китайском маркетплейсе или у продавца.'
  },
  {
    number: '02',
    stepLabel: 'Этап 2',
    title: 'Укажите адрес нашего склада в Китае',
    text: 'При оформлении заказа используйте предоставленные AsiaBox данные склада.'
  },
  {
    number: '03',
    stepLabel: 'Этап 3',
    title: 'Мы получаем и отправляем посылку',
    text: 'После поступления товара на склад выполняется обработка и подготовка к отправке в Кыргызстан.'
  },
  {
    number: '04',
    stepLabel: 'Этап 4',
    title: 'Получите заказ в Бишкеке',
    text: 'После прибытия посылки вы сможете получить её в выбранном филиале AsiaBox.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--sand" aria-labelledby="how-it-works-heading">
      <div className="container">
        <SectionTitle
          eyebrow="Пошаговый процесс"
          title="Как заказать доставку из Китая?"
          subtitle="Четыре последовательных шага от выбора товара до получения посылки в Бишкеке."
        />

        <div className="steps__grid">
          {STEPS.map((step) => (
            <article key={step.number} className="step-card">
              <div className="step-card__head">
                <span className="step-card__num">{step.number}</span>
                <span className="step-card__tag">{step.stepLabel}</span>
              </div>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__text">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
