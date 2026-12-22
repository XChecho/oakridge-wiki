'use client';

import { useState, type CSSProperties } from 'react';
import { layersFor, PRESETS, SLOTS, type Outfit } from '@/lib/wardrobe';
import { usePlayback } from './usePlayback';

const W = 64;
const H = 96;
const COLS = 8;
/** Filas 3–5 de la hoja: caminata de frente, espalda y perfil. El izquierdo es el perfil reflejado. */
const VIEWS = [
  { label: 'Frente', row: 3, flip: false },
  { label: 'Espalda', row: 4, flip: false },
  { label: 'Derecha', row: 5, flip: false },
  { label: 'Izquierda', row: 5, flip: true },
];
const VERSION_LABEL: Record<string, string> = { v2: 'v2, actual', v3: 'v3, en revisión' };

export interface WardrobeProps {
  name: string;
  /** Carpeta pública con una subcarpeta de capas por versión. */
  base: string;
  versions: string[];
}

export function Wardrobe({ name, base, versions }: WardrobeProps) {
  const [version, setVersion] = useState(versions[0] ?? 'v2');
  const [outfit, setOutfit] = useState<Outfit>(PRESETS[0]!.outfit);
  const [playing, togglePlaying] = usePlayback();

  const layers = layersFor(outfit);
  const btn = 'border-line bg-surface-2 hover:text-accent border-2 px-2 py-0.5 uppercase';
  const select = 'border-line bg-surface-2 w-full border-2 px-2 py-1';

  return (
    <section aria-label="Armario civil" className="panel grid gap-3 p-3">
      <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase">
        <h2 className="text-muted tracking-wide">Armario civil</h2>
        <button
          type="button"
          onClick={togglePlaying}
          aria-label={`${playing ? 'Pausar' : 'Reproducir'} armario de ${name}`}
          className={btn}
        >
          {playing ? 'Pausa' : 'Play'}
        </button>
      </div>

      <ul className="grid grid-cols-4 justify-items-center gap-1">
        {VIEWS.map((v) => (
          <li key={v.label} className="grid justify-items-center gap-1">
            <span
              role="img"
              aria-label={`${name} de civil: ${v.label}`}
              className="relative block"
              style={{ width: W, height: H, transform: v.flip ? 'scaleX(-1)' : undefined }}
            >
              {layers.map((layer, i) => (
                <span
                  key={`${i}-${version}-${outfit.shirt}-${outfit.jacket}-${outfit.pants}-${outfit.shoes}`}
                  className="pixel sprite-anim absolute inset-0"
                  style={
                    {
                      backgroundImage: `url("${base}/${version}/${layer}.png")`,
                      backgroundPositionY: -v.row * H,
                      animationPlayState: playing ? 'running' : 'paused',
                      '--sheet-w': `${W * COLS}px`,
                      '--sprite-cols': COLS,
                      '--sprite-duration': `${COLS / 10}s`,
                    } as CSSProperties
                  }
                />
              ))}
            </span>
            <span className="text-muted font-mono text-[0.65rem] uppercase">{v.label}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1 font-mono text-xs">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            className={`${btn} aria-pressed:border-amber aria-pressed:text-amber`}
            aria-pressed={SLOTS.every((s) => outfit[s.key] === p.outfit[s.key])}
            onClick={() => setOutfit(p.outfit)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid gap-2 text-sm">
        {SLOTS.map((s) => (
          <label key={s.key} className="grid gap-0.5">
            <span className="text-muted font-mono text-xs uppercase">{s.label}</span>
            <select
              className={select}
              value={outfit[s.key]}
              onChange={(e) => setOutfit((o) => ({ ...o, [s.key]: e.target.value }))}
            >
              {s.options.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        ))}
        {versions.length > 1 && (
          <label className="grid gap-0.5">
            <span className="text-muted font-mono text-xs uppercase">Proporciones</span>
            <select className={select} value={version} onChange={(e) => setVersion(e.target.value)}>
              {versions.map((v) => (
                <option key={v} value={v}>
                  {VERSION_LABEL[v] ?? v}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
    </section>
  );
}
