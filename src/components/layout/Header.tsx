import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { getMediaQuery } from '../../lib/media-query';
import {
  enrollmentLink,
  getNavigationCurrent,
  type NavigationProps
} from '../../app/site-navigation';

type HeaderState = 'default' | 'compact';

const compactActivationOffset = 80;
const compactRestoreOffset = 24;

export function Header({ links, pathname }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [headerState, setHeaderState] = useState<HeaderState>('default');
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);
  const compactSentinel = useRef<HTMLSpanElement>(null);
  const restoreSentinel = useRef<HTMLSpanElement>(null);
  const menuOpen = useRef(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const focusFirstLink = requestAnimationFrame(() => {
      mobilePanel.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = getMediaQuery('(min-width: 1280px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };
    desktop?.addEventListener?.('change', closeOnDesktop);

    return () => {
      cancelAnimationFrame(focusFirstLink);
      document.body.style.overflow = previousOverflow;
      desktop?.removeEventListener?.('change', closeOnDesktop);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    menuOpen.current = isMobileMenuOpen;
    if (isMobileMenuOpen) return;
    if (window.scrollY >= compactActivationOffset) {
      setHeaderState('compact');
    } else if (window.scrollY <= compactRestoreOffset) {
      setHeaderState('default');
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const compact = compactSentinel.current;
    const restore = restoreSentinel.current;
    if (!compact || !restore || typeof IntersectionObserver !== 'function') {
      return;
    }

    let observer: IntersectionObserver | undefined;
    try {
      observer = new IntersectionObserver((entries) => {
        if (menuOpen.current) return;
        for (const entry of entries) {
          if (entry.target === compact && !entry.isIntersecting) {
            setHeaderState('compact');
          } else if (entry.target === restore && entry.isIntersecting) {
            setHeaderState('default');
          }
        }
      });
      observer.observe(compact);
      observer.observe(restore);
    } catch {
      observer?.disconnect();
      return;
    }

    return () => observer?.disconnect();
  }, []);

  const currentPage = (path: string) => getNavigationCurrent(pathname, path);

  return (
    <>
      <span
        ref={compactSentinel}
        className="site-header-sentinel site-header-sentinel--compact"
        aria-hidden="true"
      />
      <span
        ref={restoreSentinel}
        className="site-header-sentinel site-header-sentinel--restore"
        aria-hidden="true"
      />
      <header
        className="site-header"
        data-state={headerState}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsMobileMenuOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !isMobileMenuOpen) return;
          event.preventDefault();
          setIsMobileMenuOpen(false);
          menuButton.current?.focus();
        }}
      >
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
            {links.map(({ path, label }) => (
              <a
                key={path}
                className="site-nav__link"
                href={path}
                aria-current={currentPage(path)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              className="site-header__cta"
              href={enrollmentLink.path}
              aria-current={currentPage(enrollmentLink.path)}
            >
              {enrollmentLink.label}
            </a>
            <button
              ref={menuButton}
              type="button"
              className="site-header__menu-button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-controls="mobile-menu"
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

        <div
          id="mobile-menu"
          className="site-mobile"
          ref={mobilePanel}
          hidden={!isMobileMenuOpen}
        >
          <nav className="site-mobile__nav" aria-label="Navegação Mobile">
            {links.map(({ path, label }) => (
              <a
                key={path}
                className="site-mobile__link"
                href={path}
                aria-current={currentPage(path)}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              className="site-mobile__cta action-primary"
              href={enrollmentLink.path}
              aria-current={currentPage(enrollmentLink.path)}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {enrollmentLink.label}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
