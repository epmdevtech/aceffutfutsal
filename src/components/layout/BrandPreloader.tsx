import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties
} from 'react';
import {
  BRAND_INTRO_SAFETY_MS,
  claimBrandIntro,
  markBrandIntroRunning,
  releaseBrandIntro
} from '../../lib/brand-intro';
import './brand-preloader.css';

const wordmark = ['A', 'C', 'E', 'F', 'F', 'U', 'T'];

export function BrandPreloader() {
  const [active, setActive] = useState(() => claimBrandIntro());
  const [dismissing, setDismissing] = useState(false);
  const [crestFailed, setCrestFailed] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLImageElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    document.documentElement.classList.remove('brand-intro-pending');
    if (!active) return;
    markBrandIntroRunning();
    const lockup = lockupRef.current;
    const crest = crestRef.current;
    const word = wordmarkRef.current;
    if (!lockup || !crest || !word) return;

    const measure = () => {
      const gap = parseFloat(getComputedStyle(lockup).columnGap) || 0;
      const shift = Math.max(0, (word.getBoundingClientRect().width + gap) / 2);
      lockup.style.setProperty('--brand-lockup-shift', `${shift}px`);
    };

    measure();
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });
    return () => {
      cancelled = true;
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const curtain = curtainRef.current;
    let finished = false;
    let dismissed = false;
    let closeTimer = 0;
    let safetyTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(closeTimer);
      window.clearTimeout(safetyTimer);
      releaseBrandIntro();
      setActive(false);
    };

    const dismiss = () => {
      if (finished || dismissed) return;
      dismissed = true;
      window.clearTimeout(safetyTimer);
      setDismissing(true);
      closeTimer = window.setTimeout(finish, 240);
    };

    safetyTimer = window.setTimeout(finish, BRAND_INTRO_SAFETY_MS);

    const onAnimationEnd = (event: Event) => {
      if ((event as AnimationEvent).animationName === 'aceff-brand-curtain') {
        finish();
      }
    };
    curtain?.addEventListener('animationend', onAnimationEnd);

    window.addEventListener('keydown', dismiss);
    window.addEventListener('pointerdown', dismiss);
    window.addEventListener('focusin', dismiss);
    window.addEventListener('touchstart', dismiss, { passive: true });
    window.addEventListener('wheel', dismiss, { passive: true });
    window.addEventListener('scroll', dismiss, { passive: true });

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(safetyTimer);
      curtain?.removeEventListener('animationend', onAnimationEnd);
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('pointerdown', dismiss);
      window.removeEventListener('focusin', dismiss);
      window.removeEventListener('touchstart', dismiss);
      window.removeEventListener('wheel', dismiss);
      window.removeEventListener('scroll', dismiss);
      if (!finished) {
        finished = true;
        releaseBrandIntro();
      }
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="brand-preloader"
      data-state={dismissing ? 'dismissing' : 'playing'}
      aria-hidden="true"
      data-crest={crestFailed ? 'failed' : 'loaded'}
    >
      <div className="brand-preloader__curtain" ref={curtainRef}>
        <div className="brand-preloader__stage">
          <svg
            className="brand-preloader__stroke brand-preloader__stroke--a"
            viewBox="0 0 200 200"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M 28 88 C 32 48 62 24 100 24 C 132 24 160 40 174 66 L 156 74"
              pathLength="1"
            />
          </svg>
          <svg
            className="brand-preloader__stroke brand-preloader__stroke--b"
            viewBox="0 0 200 200"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M 172 112 C 168 152 138 176 100 176 C 68 176 40 160 26 134 L 44 126"
              pathLength="1"
            />
          </svg>

          <div className="brand-preloader__lockup" ref={lockupRef}>
            <img
              className="brand-preloader__crest"
              ref={crestRef}
              src="/images/brand/aceff-crest-v2.webp"
              width="136"
              height="136"
              alt=""
              draggable={false}
              decoding="async"
              onError={() => setCrestFailed(true)}
            />
            <div className="brand-preloader__wordmark" ref={wordmarkRef}>
              {wordmark.map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className={
                    index < 3
                      ? 'brand-preloader__letter brand-preloader__letter--ace'
                      : 'brand-preloader__letter brand-preloader__letter--ffut'
                  }
                  style={{ '--letter-index': index } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
