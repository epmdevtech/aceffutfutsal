import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import './back-to-top.css';

export function BackToTop() {
  const firstViewport = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = firstViewport.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  function returnToTop() {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    document.querySelector<HTMLElement>('.site-brand')?.focus({
      preventScroll: true
    });
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth'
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
