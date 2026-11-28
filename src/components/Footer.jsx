import React, { useState } from 'react';
import { company } from '../data/company';
import { branches } from '../data/branches';
import './Footer.css';

const FOOTER_NAV = [
  { id: 'hero', label: 'Главная' },
  { id: 'about', label: 'О компании' },
  { id: 'how-it-works', label: 'Как это работает' },
  { id: 'tariffs', label: 'Тарифы' },
  { id: 'mobile-app', label: 'Приложение' },
  { id: 'branches', label: 'Филиалы' },
  { id: 'contacts', label: 'Контакты' }
];

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            {!logoError ? (
              <img
                src="/images/logo.png"
                alt={company.brandName}
                className="site-footer__logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="site-footer__logo-fallback">{company.brandName}</span>
            )}
            <p className="site-footer__desc">{company.shortDescription}</p>
          </div>

          <div>
            <h2 className="site-footer__col-title">Навигация</h2>
            <ul className="site-footer__list">
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="site-footer__link"
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="site-footer__col-title">Контакты</h2>
            <ul className="site-footer__list">
              <li>
                <a href={company.phoneHref} className="site-footer__link">
                  Телефон: {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={company.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  WhatsApp: {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={company.emailHref} className="site-footer__link">
                  Email: {company.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__col-title">Филиалы в Бишкеке</h2>
            <ul className="site-footer__list">
              {branches.map((branch) => (
                <li key={branch.id}>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__link"
                  >
                    {branch.name} — {branch.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__legal" aria-label="Юридическая информация">
          <p>
            {company.legal.roleNote} Оператор деятельности: {company.legal.operator}.
          </p>
          <p>
            Дата регистрации: {company.legal.registrationDate} • ИНН: {company.legal.inn} • Регистрационный номер: {company.legal.regNumber} • ОКПО: {company.legal.okpo}
          </p>
          <p>Орган регистрации: {company.legal.authority}.</p>
        </div>

        <div className="site-footer__bottom">
          <span>
            © {company.legal.copyrightYear} {company.brandName} ({company.domain})
          </span>
          <span>{company.city}</span>
        </div>
      </div>
    </footer>
  );
}
