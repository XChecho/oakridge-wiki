import { asset } from '@/lib/assets';
import { FACTION_CLASS } from '@/lib/faction';
import type { FactionKey } from '@/lib/types';
import clsx from 'clsx';

interface Props {
  name: string;
  faction: FactionKey;
  folder: string;
  file?: string;
  className?: string;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/** Retrato desde `public/personajes/<carpeta>/`; si no existe arte, muestra un marcador por facción. */
export function Portrait({ name, faction, folder, file, className }: Props) {
  if (file) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- pixel art estático, sin optimizador
      <img
        src={asset(`/personajes/${folder}/${file}`)}
        alt={`Retrato de ${name}`}
        className={clsx('pixel h-full w-full object-cover', className)}
        loading="lazy"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${name}: retrato pendiente`}
      className={clsx(
        'bg-surface-2 flex h-full w-full flex-col items-center justify-center gap-1 font-mono',
        FACTION_CLASS[faction].text,
        className,
      )}
    >
      <span className="text-3xl font-bold tracking-widest">{initials(name)}</span>
      <span className="text-muted text-[10px] tracking-wider uppercase">sin retrato</span>
    </div>
  );
}
