import type { Metadata } from 'next';
import Link from 'next/link';
import { docHref, getDocs } from '@/lib/content';

export const metadata: Metadata = { title: 'Documentos' };

export default function DocsIndex() {
  const bySection = new Map<string, ReturnType<typeof getDocs>>();
  for (const d of getDocs()) bySection.set(d.section, [...(bySection.get(d.section) ?? []), d]);

  return (
    <>
      <h1 className="mb-1 text-3xl font-bold">Documentos</h1>
      <p className="text-muted mb-6 max-w-2xl">Wiki completa del repo del juego, por sección.</p>
      <div className="grid gap-6 md:grid-cols-2">
        {[...bySection.entries()].map(([section, docs]) => (
          <section key={section} className="panel p-4">
            <h2 className="mb-2 font-mono text-sm font-bold tracking-widest uppercase">
              {section}
            </h2>
            <ul className="grid gap-1 text-sm">
              {docs.map((d) => (
                <li key={d.relPath}>
                  <Link href={docHref(d)} className="text-accent hover:underline">
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
