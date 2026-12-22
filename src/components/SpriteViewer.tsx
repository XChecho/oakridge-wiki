'use client';

import type { CSSProperties } from 'react';
import { usePlayback } from './usePlayback';
import type { SpriteSheet } from '@/lib/types';

const FPS = 10;
export interface SpriteViewerProps {
  name: string;
  src: string;
  sheet: SpriteSheet;
}

export function SpriteViewer({ name, src, sheet }: SpriteViewerProps) {
  const [playing, togglePlaying] = usePlayback();

  const w = sheet.frameW;
  const h = sheet.frameH;
  const sheetW = w * sheet.cols;

  return (
    <figure className="panel grid gap-2 p-3">
      <figcaption className="flex items-center justify-between gap-2 font-mono text-xs uppercase">
        <span className="text-muted tracking-wide">{sheet.label}</span>
        <button
          type="button"
          onClick={togglePlaying}
          aria-label={`${playing ? 'Pausar' : 'Reproducir'} ${sheet.label} de ${name}`}
          className="border-line bg-surface-2 hover:text-accent border-2 px-2 py-0.5 uppercase"
        >
          {playing ? 'Pausa' : 'Play'}
        </button>
      </figcaption>
      <ul className={`grid justify-items-center gap-1 ${w > 64 ? 'grid-cols-2' : 'grid-cols-4'}`}>
        {sheet.rows.map((row, i) => (
          <li key={row} className="grid justify-items-center gap-1">
            <span
              role="img"
              aria-label={`${name}: ${row}`}
              className="pixel sprite-anim block"
              style={
                {
                  width: w,
                  height: h,
                  backgroundImage: `url("${src}")`,
                  backgroundSize: `${sheetW}px ${h * sheet.rows.length}px`,
                  backgroundPositionY: -i * h,
                  animationPlayState: playing ? 'running' : 'paused',
                  '--sheet-w': `${sheetW}px`,
                  '--sprite-cols': sheet.cols,
                  '--sprite-duration': `${sheet.cols / FPS}s`,
                } as CSSProperties
              }
            />
            <span className="text-muted font-mono text-[0.65rem] uppercase">{row}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
