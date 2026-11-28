import React, { useState, useEffect, useRef } from 'react';
import WhatsAppButton from './WhatsAppButton';
import { company } from '../data/company';
import './Header.css';

const NAV_ITEMS = [
  { id: 'hero', label: 'Главная' },
  { id: 'about', label: 'О компании' },
  { id: 'how-it-works', label: 'Как это работает' },
  { id: 'tariffs', label: 'Тарифы' },
  { id: 'mobile-app', label: 'Приложение' },
  { id: 'branches', label: 'Филиалы' },
  { id: 'contacts', label: 'Контакты' }
];

const MOBILE_BREAKPOINT = 880;
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter((el) => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') {
      return false;
    }
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= MOBILE_BREAKPOINT : true
  );
  const [logoError, setLogoError] = useState(false);

  const burgerRef = useRef(null);
  const drawerRef = useRef(null);
  const desktopFirstLinkRef = useRef(null);
  const previousOverflowRef = useRef(null);
  const closeReasonRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const syncViewport = () => {
      const mobile = window.innerWidth <= MOBILE_BREAKPOINT;
      setIsMobileViewport(mobile);
      if (!mobile && menuOpen) {
        closeReasonRef.current = 'resize';
        setMenuOpen(false);
      }
    };

    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, [menuOpen]);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const allInteractive = Array.from(drawer.querySelectorAll(FOCUSABLE_SELECTOR));
    allInteractive.forEach((el) => {
      if (menuOpen) {
        el.removeAttribute('tabindex');
      } else {
        el.setAttribute('tabindex', '-1');
      }
    });

    if ('inert' in drawer) {
      drawer.inert = !menuOpen;
    }
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      if (previousOverflowRef.current === null) {
        previousOverflowRef.current = document.body.style.overflow;
      }
      document.body.style.overflow = 'hidden';
      wasOpenRef.current = true;
      closeReasonRef.current = null;

      const drawer = drawerRef.current;
      const focusable = getFocusableElements(drawer);
      if (focusable.length > 0) {
        focusable[0].focus();
      }

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeReasonRef.current = 'user';
          setMenuOpen(false);
          return;
        }

        if (e.key === 'Tab') {
          const currentFocusable = getFocusableElements(drawer);
          if (currentFocusable.length === 0) return;

          const first = currentFocusable[0];
          const last = currentFocusable[currentFocusable.length - 1];
          const active = document.activeElement;

          if (e.shiftKey) {
            if (active === first || !drawer?.contains(active)) {
              e.preventDefault();
              last.focus();
            }
          } else if (active === last || !drawer?.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (previousOverflowRef.current !== null) {
      document.body.style.overflow = previousOverflowRef.current;
      previousOverflowRef.current = null;
    }

    if (wasOpenRef.current) {
      const reason = closeReasonRef.current;
      wasOpenRef.current = false;
      closeReasonRef.current = null;

      if (reason === 'resize' || window.innerWidth > MOBILE_BREAKPOINT) {
        desktopFirstLinkRef.current?.focus();
      } else {
        burgerRef.current?.focus();
      }
    }
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (previousOverflowRef.current !== null) {
        document.body.style.overflow = previousOverflowRef.current;
        previousOverflowRef.current = null;
      }
    };
  }, []);

  const handleToggleMenu = () => {
    if (menuOpen) {
      closeReasonRef.current = 'user';
      setMenuOpen(false);
    } else {
      closeReasonRef.current = null;
      setMenuOpen(true);
    }
  };

  const handleCloseFromBackdrop = (e) => {
    if (e.target === e.currentTarget) {
      closeReasonRef.current = 'user';
      setMenuOpen(false);
    }
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    closeReasonRef.current = 'user';
    setMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showDrawer = menuOpen && isMobileViewport;

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          href="#hero"
          className="brand-logo"
          onClick={(e) => handleNavClick(e, 'hero')}
          aria-label={`${company.brandName} — на главную`}
        >
          {!logoError ? (
            <img
              src="/images/logo.png"
              alt={company.brandName}
              className="brand-logo__img"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="brand-logo__fallback">{company.brandName}</span>
          )}
        </a>

        <nav className="nav-desktop" aria-label="Основная навигация">
          <ul className="nav-desktop__list">
            {NAV_ITEMS.map((item, idx) => (
              <li key={item.id}>
                <a
                  ref={idx === 0 ? desktopFirstLinkRef : undefined}
                  href={`#${item.id}`}
                  className="nav-desktop__link"
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-controls">
          <WhatsAppButton
            href={company.whatsappUrl}
            label="WhatsApp"
            variant="primary"
            size="sm"
          />

          <button
            ref={burgerRef}
            type="button"
            className="burger-btn"
            aria-label={showDrawer ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={showDrawer}
            aria-controls="mobile-nav-drawer"
            onClick={handleToggleMenu}
          >
            {showDrawer ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        className={`mobile-drawer ${showDrawer ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!showDrawer}
        onClick={handleCloseFromBackdrop}
      >
        <nav className="mobile-drawer__panel" aria-label="Мобильная навигация">
          <ul className="mobile-drawer__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="mobile-drawer__link"
                  tabIndex={showDrawer ? 0 : -1}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <WhatsAppButton
            href={company.whatsappUrl}
            label="Написать в WhatsApp"
            variant="primary"
            fullWidth
          />
        </nav>
      </div>
    </header>
  );
}
