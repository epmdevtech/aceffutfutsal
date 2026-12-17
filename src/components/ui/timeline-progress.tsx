import { type RefObject, useRef } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';

export function TimelineProgress({
  target
}: {
  target: RefObject<HTMLDivElement | null>;
}) {
  const fill = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target,
    offset: ['start 65%', 'end 60%'],
    trackContentSize: true
  });

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (fill.current) fill.current.style.transform = `scaleY(${progress})`;
  });

  return <div className="timeline-progress" ref={fill} />;
}
