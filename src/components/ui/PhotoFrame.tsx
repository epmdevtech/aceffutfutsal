import type { CSSProperties, ReactNode } from 'react';

export function PhotoFrame({
  children,
  className = '',
  style
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`photo-frame block ${className}`} style={style}>
      {children}
    </span>
  );
}
