import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Reveal } from './fx';

export interface SectionProps {
  id: string;
  num: string;
  eyebrow: string;
  /** Usa `<mark>` para resaltar una palabra. */
  title: ReactNode;
  /** `panel` = banda inclinada con fondo propio; `plain` = sobre el fondo base. */
  tone?: 'plain' | 'panel' | 'siren';
  /** Dirección de la inclinación de los bordes de la banda. */
  slope?: 'down' | 'up';
  shapes?: ReactNode;
  children: ReactNode;
}

export function Section({
  id,
  num,
  eyebrow,
  title,
  tone = 'plain',
  slope = 'down',
  shapes,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-t`}
      className={clsx('sec scroll-mt-16', `sec--${tone}`, tone !== 'plain' && `sec--${slope}`)}
    >
      {shapes && (
        <div className="sec-shapes" aria-hidden="true">
          {shapes}
        </div>
      )}
      <div className="relative mx-auto max-w-6xl px-4">
        <Reveal className="sec-head">
          <p className="eyebrow">
            <span className="eyebrow-num">{num}</span>
            <span className="eyebrow-line" />
            {eyebrow}
          </p>
          <h2 id={`${id}-t`} className="sec-title display">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** Tarjeta con esquinas cortadas y borde que se ilumina al pasar el puntero. */
export function Cut({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={clsx('cut', className)} style={style}>
      <div className="cut-in">{children}</div>
    </div>
  );
}
