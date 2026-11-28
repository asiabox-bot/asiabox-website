import React from 'react';
import SectionTitle from '../components/SectionTitle';
import './HowItWorks.css';

const STEPS = [
  {
    number: '01',
    stepLabel: 'Шаг 1',
    title: 'Зарегистрируйтесь в приложении',
    text: 'Зарегистрируйтесь в приложении AsiaBox и добавьте адрес нашего склада в Китае в приложение китайского маркетплейса.'
  },
  {
    number: '02',
    stepLabel: 'Шаг 2',
    title: 'Заказывайте товары',
    text: 'Оформляйте покупки на китайских маркетплейсах, используя адрес нашего склада.'
  },
  {
    number: '03',
    stepLabel: 'Шаг 3',
    title: 'Мы доставим посылку',
    text: 'Получаем вашу посылку на складе в Китае, обрабатываем и отправляем её в Кыргызстан.'
  },
  {
    number: '04',
    stepLabel: 'Шаг 4',
    title: 'Получите заказ',
    text: 'Заберите посылку в удобном филиале AsiaBox в Бишкеке.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--sand" aria-labelledby="how-it-works-heading">
      <div className="container">
        <SectionTitle
          eyebrow="Пошаговый процесс"
          title="4 простых шага"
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
