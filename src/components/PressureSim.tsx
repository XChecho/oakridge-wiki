'use client';

import clsx from 'clsx';
import { useState } from 'react';
import { FACTION_CLASS } from '@/lib/faction';
import {
  applyPressure,
  PRESSURE,
  pressureState,
  STATE_EFFECT,
  STATE_LABEL,
  type PressureAction,
  type PressureMap,
} from '@/lib/pressure';
import type { FactionKey } from '@/lib/types';

export interface PressureSimProps {
  gangs: { k: FactionKey; n: string }[];
}

const START = 20;

export function PressureSim({ gangs }: PressureSimProps) {
  const initial = (): PressureMap => Object.fromEntries(gangs.map((g) => [g.k, START]));
  const [state, setState] = useState<PressureMap>(initial);
  const [weeks, setWeeks] = useState(0);
  const [log, setLog] = useState<string[]>([]);

  const run = (a: PressureAction, text: string) => {
    setState((s) => applyPressure(s, a));
    if (a.type === 'weeks') setWeeks((w) => w + a.n);
    setLog((l) => [text, ...l].slice(0, 6));
  };
  const reset = () => {
    setState(initial());
    setWeeks(0);
    setLog([]);
  };

  const btn =
    'border-line bg-surface-2 hover:bg-surface hover:text-accent border-2 px-2 py-1 font-mono text-xs uppercase';

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className={btn}
          onClick={() => run({ type: 'weeks', n: 1 }, '+1 semana sin atender')}
        >
          +1 semana
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => run({ type: 'weeks', n: 4 }, '+4 semanas sin atender')}
        >
          +4 semanas
        </button>
        <button type="button" className={btn} onClick={reset}>
          Reiniciar
        </button>
        <p className="text-muted ml-auto font-mono text-xs">
          Tiempo simulado: {weeks} semanas ({(weeks / 16).toFixed(1)} años)
        </p>
      </div>

      <ul className="grid gap-3">
        {gangs.map((g) => {
          const v = state[g.k] ?? 0;
          const st = pressureState(v);
          const cls = FACTION_CLASS[g.k];
          return (
            <li key={g.k} className="panel p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className={clsx('font-bold', cls.text)}>{g.n}</h3>
                <p className="font-mono text-xs uppercase">
                  {STATE_LABEL[st]} · {v}/100
                </p>
              </div>
              <div
                role="meter"
                aria-label={`Presión de ${g.n}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={v}
                aria-valuetext={`${v} de 100, ${STATE_LABEL[st]}`}
                className="border-line bg-surface-2 relative my-2 h-4 border-2"
              >
                <div
                  className={clsx('h-full transition-[width] duration-300', cls.bg)}
                  style={{ width: `${v}%` }}
                />
                {[25, 50, 75].map((t) => (
                  <span
                    key={t}
                    className="bg-line absolute top-0 h-full w-0.5"
                    style={{ left: `${t}%` }}
                    aria-hidden
                  />
                ))}
              </div>
              <p className="text-muted text-xs">{STATE_EFFECT[st]}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  className={btn}
                  onClick={() =>
                    run({ type: 'arrest', gang: g.k }, `Arresto limpio: ${g.n} ${PRESSURE.arrest}`)
                  }
                >
                  Arresto ({PRESSURE.arrest})
                </button>
                <button
                  type="button"
                  className={btn}
                  onClick={() =>
                    run(
                      { type: 'boss', gang: g.k },
                      `Operativo contra el jefe: ${g.n} ${PRESSURE.bossOperation}`,
                    )
                  }
                >
                  Operativo al jefe ({PRESSURE.bossOperation})
                </button>
                <button
                  type="button"
                  className={btn}
                  onClick={() =>
                    run(
                      { type: 'ignored', gang: g.k },
                      `Evento ignorado: ${g.n} +${PRESSURE.ignoredEvent}`,
                    )
                  }
                >
                  Evento ignorado (+{PRESSURE.ignoredEvent})
                </button>
                <button
                  type="button"
                  className={btn}
                  onClick={() =>
                    run(
                      { type: 'dismantle', gang: g.k },
                      `${g.n} desarticulada: las demás +${PRESSURE.vacuumOnDismantle}`,
                    )
                  }
                >
                  Desarticular
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <section aria-live="polite" aria-label="Últimas acciones">
        <h3 className="mb-1 font-mono text-xs font-bold tracking-widest uppercase">
          Últimas acciones
        </h3>
        {log.length === 0 ? (
          <p className="text-muted text-sm">Aún no hay acciones.</p>
        ) : (
          <ol className="text-muted list-inside list-decimal text-sm">
            {log.map((l, i) => (
              <li key={`${i}-${l}`}>{l}</li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
