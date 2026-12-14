import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { getScrollBehavior } from '../../lib/media-query';
import './back-to-top.css';

export function BackToTop() {
  const firstViewport = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = firstViewport.current;
    if (!target || typeof IntersectionObserver !== 'function') return;
    let observer: IntersectionObserver | undefined;
    try {
      observer = new IntersectionObserver(([entry]) => {
        setVisible(
          !entry.isIntersecting && entry.boundingClientRect.bottom <= 0
        );
      });
      observer.observe(target);
    } catch {
      observer?.disconnect();
      return;
    }
    return () => observer?.disconnect();
  }, []);

  function returnToTop() {
    document.querySelector<HTMLElement>('.site-brand')?.focus({
      preventScroll: true
    });
    window.scrollTo({
      top: 0,
      behavior: getScrollBehavior()
    });
  }

  return (
    <>
      <span
        ref={firstViewport}
        className="back-to-top-sentinel"
        aria-hidden="true"
      />
      <button
        className="back-to-top"
        type="button"
        aria-label="Voltar ao topo"
        disabled={!visible}
        onClick={returnToTop}
      >
        <ArrowUp size={23} aria-hidden="true" />
        <span aria-hidden="true">Voltar ao topo</span>
      </button>
    </>
  );
}
