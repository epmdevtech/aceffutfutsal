import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

interface HeaderProps {
  isSubpage?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isSubpage = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);
  const moreMenu = useRef<HTMLDivElement>(null);

  const anchor = (id: string) => (isSubpage ? `/#${id}` : `#${id}`);

  const primaryLinks = [
    { label: 'Início', href: isSubpage ? '/#hero' : '#hero' },
    { label: 'A Aceffut', href: anchor('sobre') },
    { label: 'Formação', href: anchor('formacao') },
    { label: 'Categorias', href: anchor('categorias') },
    { label: 'Notícias', href: '/noticias' },
    { label: 'Galeria', href: anchor('galeria') }
  ];

  const moreLinks = [
    ...(__TEAM_PRESENTATION__.profiles.length > 0
      ? [{ label: 'Equipe', href: anchor('equipe') }]
      : []),
    { label: 'Apoiadores', href: anchor('patrocinadores') },
    { label: 'Localização', href: anchor('localizacao') },
    { label: 'Contato', href: anchor('matricula') },
    { label: 'Perguntas frequentes', href: anchor('faq') }
  ];

  const enrollmentHref = anchor('matricula');

  useEffect(() => {
    if (!isMoreOpen) return;

    const closeOnOutside = (event: PointerEvent) => {
      if (!moreMenu.current?.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    document.addEventListener('pointerdown', closeOnOutside);
    return () => document.removeEventListener('pointerdown', closeOnOutside);
  }, [isMoreOpen]);

  useEffect(() => {
    if (!isMoreOpen && !isMobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      if (isMoreOpen) {
        setIsMoreOpen(false);
        return;
      }

      setIsMobileMenuOpen(false);
      menuButton.current?.focus();
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isMoreOpen, isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const focusFirstLink = window.requestAnimationFrame(() => {
      mobilePanel.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.cancelAnimationFrame(focusFirstLink);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.matchMedia('(min-width: 1280px)').matches) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', closeOnDesktop);
    return () => window.removeEventListener('resize', closeOnDesktop);
  }, []);

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsMoreOpen(false);
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Ir para o conteúdo
      </a>

      <div className="site-header__inner">
        <a className="site-brand" href="/">
          <img
            className="site-brand__crest"
            src="/images/brand/aceff-crest-v2.webp"
            alt=""
            width="136"
            height="136"
          />
          <span className="site-brand__text">
            <span className="site-brand__name">Aceffut</span>
            <span className="site-brand__place">Toledo · Paraná</span>
          </span>
          <span className="sr-only">Página inicial</span>
        </a>

        <nav className="site-nav" aria-label="Navegação Principal">
          {primaryLinks.map((link) => (
            <a key={link.label} className="site-nav__link" href={link.href}>
              {link.label}
            </a>
          ))}

          <div className="site-nav__more" ref={moreMenu}>
            <button
              type="button"
              className="site-nav__link site-nav__more-button"
              aria-expanded={isMoreOpen}
              aria-controls={isMoreOpen ? 'menu-mais' : undefined}
              onClick={() => setIsMoreOpen((open) => !open)}
            >
              Mais
              <ChevronDown
                className={`site-nav__chevron${isMoreOpen ? ' is-open' : ''}`}
                aria-hidden="true"
              />
            </button>

            {isMoreOpen && (
              <div id="menu-mais" className="site-nav__panel">
                {moreLinks.map((link) => (
                  <a
                    key={link.label}
                    className="site-nav__panel-link"
                    href={link.href}
                    onClick={() => setIsMoreOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="site-header__actions">
          <a className="site-header__cta" href={enrollmentHref}>
            Matrículas
          </a>
          <button
            ref={menuButton}
            type="button"
            className="site-header__menu-button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-controls={isMobileMenuOpen ? 'mobile-menu' : undefined}
            aria-expanded={isMobileMenuOpen}
            aria-label={
              isMobileMenuOpen
                ? 'Fechar menu de navegação'
                : 'Abrir menu de navegação'
            }
          >
            {isMobileMenuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className="site-mobile" ref={mobilePanel}>
          <nav className="site-mobile__nav" aria-label="Navegação Mobile">
            {[...primaryLinks, ...moreLinks].map((link) => (
              <a
                key={link.label}
                className="site-mobile__link"
                href={link.href}
                onClick={closeMenus}
              >
                {link.label}
              </a>
            ))}
            <a
              className="site-mobile__cta action-primary"
              href={enrollmentHref}
              onClick={closeMenus}
            >
              Informações sobre matrículas
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
