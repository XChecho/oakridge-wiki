import clsx from 'clsx';
import { FACTION_CLASS } from '@/lib/faction';
import type { FactionKey } from '@/lib/types';

export function FactionBadge({ faction, label }: { faction: FactionKey; label: string }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 border-2 px-2 py-0.5 font-mono text-[11px] tracking-wide uppercase',
        FACTION_CLASS[faction].border,
        FACTION_CLASS[faction].text,
      )}
    >
      <span aria-hidden className={clsx('size-2', FACTION_CLASS[faction].bg)} />
      {label}
    </span>
  );
}
