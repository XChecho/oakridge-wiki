import type { Metadata } from 'next';
import Link from 'next/link';
import clsx from 'clsx';
import { FACTION_CLASS } from '@/lib/faction';
import { lore } from '@/lib/content';

export const metadata: Metadata = { title: 'Pandillas' };

export default function GangsPage() {
  return (
    <>
      <h1 className="mb-1 text-3xl font-bold">Pandillas y facciones</h1>
      <p className="text-muted mb-6 max-w-2xl">
        Cinco organizaciones. En la campaña base se suceden por vacío de poder a lo largo de cinco
        años; en el juego continuo cada una gana presión si se la descuida, así que hay que rotar la
        atención.
      </p>
      <ul className="grid gap-4 md:grid-cols-2">
        {lore.factions.map((f) => (
          <li key={f.k}>
            <Link
              href={`/wiki/pandillas/${f.k}/`}
              className={clsx('panel lift block h-full border-l-8 p-5', FACTION_CLASS[f.k].border)}
            >
              <p className="text-muted font-mono text-xs tracking-widest uppercase">
                {f.act[0] === f.act[1] ? `Año ${f.act[0]}` : `Años ${f.act[0]}–${f.act[1]}`}
                {f.en ? ` · ${f.en}` : ''}
              </p>
              <h2 className={clsx('text-xl font-bold', FACTION_CLASS[f.k].text)}>{f.n}</h2>
              <p className="mt-1 italic">«{f.lema}»</p>
              <p className="text-muted mt-2 text-sm">{f.sintesis}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
