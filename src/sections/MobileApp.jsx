import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import { appLinks } from '../data/appLinks';
import { company } from '../data/company';
import './MobileApp.css';

export default function MobileApp() {
  const [imageError, setImageError] = useState(false);

  const hasAppStore = Boolean(appLinks.appStoreUrl && appLinks.appStoreUrl.trim());
  const hasGooglePlay = Boolean(appLinks.googlePlayUrl && appLinks.googlePlayUrl.trim());
  const hasAnyStore = hasAppStore || hasGooglePlay;

  return (
    <section id="mobile-app" className="section" aria-labelledby="mobile-app-heading">
      <div className="container mobile-app__grid">
        <div className="mobile-app__content">
          <SectionTitle
            eyebrow="Мобильное приложение"
            title="Отслеживайте свои посылки в приложении AsiaBox"
          />

          <p className="mobile-app__text">
            Для удобства наших клиентов мы разработали собственное мобильное приложение. С его помощью вы можете отслеживать информацию о своих посылках.
          </p>

          {hasAnyStore ? (
            <div className="mobile-app__stores">
              {hasAppStore && (
                <Button
                  href={appLinks.appStoreUrl}
                  variant="primary"
                  external
                >
                  Скачать в App Store
                </Button>
              )}
              {hasGooglePlay && (
                <Button
                  href={appLinks.googlePlayUrl}
                  variant="secondary"
                  external
                >
                  Скачать в Google Play
                </Button>
              )}
            </div>
          ) : (
            <p className="mobile-app__pending">
              Ссылки на скачивание в App Store и Google Play будут добавлены в ближайшее время.
            </p>
          )}
        </div>

        <div className="mobile-app__visual">
          <div className="mobile-app__frame">
            {!imageError ? (
              <img
                src="/images/app-image.png"
                alt="Мобильное приложение AsiaBox для отслеживания посылок"
                className="mobile-app__img"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="mobile-app__phone-mockup" role="img" aria-label="Интерфейс мобильного приложения AsiaBox">
                <div className="phone-device">
                  <div className="phone-device__screen">
                    <div className="phone-device__brand">{company.brandName}</div>
                    <div className="phone-device__card">
                      Отслеживание отправлений
                      <span className="phone-device__status">Китай → Бишкек</span>
                    </div>
                    <div className="phone-device__card">
                      Пункты выдачи
                      <span className="phone-device__status">Бишкек</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
