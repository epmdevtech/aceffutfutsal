import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties
} from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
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
  const [isClosing, setIsClosing] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDialogElement>(null);
  const desktopNav = useRef<HTMLElement>(null);
  const compactSentinel = useRef<HTMLSpanElement>(null);
  const restoreSentinel = useRef<HTMLSpanElement>(null);
  const menuOpen = useRef(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const navigating = useRef(false);

  const closeMenu = useCallback((animate = true, navigation = false) => {
    if (!menuOpen.current) return;
    navigating.current = navigation;
    window.clearTimeout(closeTimer.current);
    if (
      animate &&
      !getMediaQuery('(prefers-reduced-motion: reduce)')?.matches
    ) {
      setIsClosing(true);
      closeTimer.current = window.setTimeout(
        () => setIsMobileMenuOpen(false),
        240
      );
    } else {
      setIsMobileMenuOpen(false);
    }
  }, []);

  useLayoutEffect(() => {
    if (!isMobileMenuOpen) return;
    const panel = mobilePanel.current;
    if (!panel) return;
    menuOpen.current = true;
    navigating.current = false;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    const scrollPosition = window.scrollY;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    panel.showModal();
    panel
      .querySelector<HTMLAnchorElement>('.site-mobile__link')
      ?.focus({ preventScroll: true });
    const desktop = getMediaQuery('(min-width: 1280px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu(false);
    };
    desktop?.addEventListener?.('change', closeOnDesktop);
    const closeOnResize = () => {
      if (window.innerWidth >= 1280) closeMenu(false);
    };
    if (!desktop) window.addEventListener('resize', closeOnResize);

    return () => {
      window.clearTimeout(closeTimer.current);
      panel.close();
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      desktop?.removeEventListener?.('change', closeOnDesktop);
      if (!desktop) window.removeEventListener('resize', closeOnResize);
      if (!navigating.current) {
        if (window.scrollY !== scrollPosition)
          window.scrollTo({ top: scrollPosition, behavior: 'instant' });
        if (window.innerWidth < 1280)
          menuButton.current?.focus({ preventScroll: true });
        else {
          const nav = desktopNav.current;
          const target =
            nav?.querySelector<HTMLAnchorElement>('a[aria-current]') ??
            nav?.querySelector<HTMLAnchorElement>('a');
          target?.focus({ preventScroll: true });
        }
      }
      menuOpen.current = false;
    };
  }, [isMobileMenuOpen, closeMenu]);

  useEffect(() => {
    closeMenu(false, true);
  }, [pathname, closeMenu]);

  useLayoutEffect(() => {
    const nav = desktopNav.current;
    if (!nav) return;
    let hovered: HTMLAnchorElement | null = null;
    let frame = 0;
    const active = () =>
      nav.querySelector<HTMLAnchorElement>('a[aria-current]');
    const focused = () =>
      nav.querySelector<HTMLAnchorElement>('a:focus-visible');
    const position = (link: HTMLAnchorElement | null) => {
      if (!link || !nav.clientWidth) {
        nav.style.setProperty('--limelight-opacity', '0');
        return;
      }
      nav.style.setProperty('--limelight-x', `${link.offsetLeft}px`);
      nav.style.setProperty(
        '--limelight-width',
        `${link.getBoundingClientRect().width}px`
      );
      nav.style.setProperty('--limelight-opacity', '1');
    };
    let alive = true;
    const refresh = () => position(hovered ?? focused() ?? active());
    const schedule = () => {
      if (!alive) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(refresh);
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a');
      if (link) {
        hovered = link;
        position(link);
      }
    };
    const onLeave = () => {
      hovered = null;
      refresh();
    };
    const onFocus = (event: FocusEvent) => {
      const link = event.target as HTMLAnchorElement;
      if (link.matches('a:focus-visible')) {
        hovered = null;
        position(link);
      }
    };
    refresh();
    nav.dataset.limelight = 'ready';
    nav.addEventListener('pointerover', onPointer);
    nav.addEventListener('pointerleave', onLeave);
    nav.addEventListener('focusin', onFocus);
    nav.addEventListener('focusout', schedule);
    window.addEventListener('resize', schedule);
    let observer: ResizeObserver | undefined;
    try {
      observer =
        typeof ResizeObserver === 'function'
          ? new ResizeObserver(schedule)
          : undefined;
      observer?.observe(nav);
      nav.querySelectorAll('a').forEach((link) => observer?.observe(link));
    } catch {
      observer?.disconnect();
      observer = undefined;
    }
    const header = nav.closest('header');
    header?.addEventListener('transitionend', schedule);
    document.fonts?.addEventListener('loadingdone', schedule);
    document.fonts?.ready.then(schedule);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      nav.removeEventListener('pointerover', onPointer);
      nav.removeEventListener('pointerleave', onLeave);
      nav.removeEventListener('focusin', onFocus);
      nav.removeEventListener('focusout', schedule);
      window.removeEventListener('resize', schedule);
      header?.removeEventListener('transitionend', schedule);
      document.fonts?.removeEventListener('loadingdone', schedule);
    };
  }, [links, pathname]);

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
      <header className="site-header" data-state={headerState}>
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

          <nav
            ref={desktopNav}
            className="site-nav"
            aria-label="Navegação Principal"
          >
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
            <span className="site-nav__limelight" aria-hidden="true" />
          </nav>

          <div className="site-header__actions">
            <a
              className="site-header__cta"
              href={enrollmentLink.path}
              aria-current={currentPage(enrollmentLink.path)}
            >
              {enrollmentLink.label} <ArrowRight aria-hidden="true" />
            </a>
            <button
              ref={menuButton}
              type="button"
              className="site-header__menu-button"
              onClick={() => {
                setIsClosing(false);
                setIsMobileMenuOpen(true);
              }}
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              aria-label="Abrir menu de navegação"
            >
              <span className="site-menu-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="mobile-menu"
        className="site-mobile"
        ref={mobilePanel}
        aria-label="Menu de navegação"
        data-closing={isClosing ? '' : undefined}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const controls =
            event.currentTarget.querySelectorAll<HTMLElement>(
              'button, a[href]'
            );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
      >
        <div className="site-mobile__inner">
          <div className="site-mobile__brand-row">
            <div className="site-mobile__brand">
              <img
                src="/images/brand/aceff-crest-v2.webp"
                alt=""
                width="136"
                height="136"
              />
              <span>Aceffut</span>
            </div>
            <button
              type="button"
              className="site-mobile__close"
              aria-label="Fechar menu de navegação"
              onClick={() => closeMenu()}
            >
              <span className="site-menu-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
          <svg
            className="site-mobile__geometry"
            viewBox="0 0 180 400"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M180 20 A180 180 0 0 0 180 380"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeDasharray="7 7"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M180 105 A95 95 0 0 0 180 295 M85 200H180"
              stroke="currentColor"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="165" cy="200" r="4" fill="currentColor" />
          </svg>
          <nav className="site-mobile__nav" aria-label="Navegação Mobile">
            {links.map(({ path, label }, index) => (
              <a
                key={path}
                className="site-mobile__link"
                href={path}
                aria-current={currentPage(path)}
                onClick={(event) =>
                  closeMenu(
                    false,
                    !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      !event.altKey
                  )
                }
                style={{ '--menu-index': index } as CSSProperties}
              >
                {label}
              </a>
            ))}
            <div className="site-mobile__actions">
              <a
                className="site-mobile__cta"
                href={enrollmentLink.path}
                aria-current={currentPage(enrollmentLink.path)}
                onClick={(event) =>
                  closeMenu(
                    false,
                    !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      !event.altKey
                  )
                }
              >
                {enrollmentLink.label} <ArrowRight aria-hidden="true" />
              </a>
              <a
                className="site-mobile__social"
                href="https://www.instagram.com/aceffutfutsal/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @aceffutfutsal (abre em nova aba)"
              >
                <Instagram aria-hidden="true" /> @aceffutfutsal
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
