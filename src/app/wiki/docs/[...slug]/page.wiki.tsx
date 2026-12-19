import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Markdown } from '@/components/Markdown';
import { getDocs, linkContext, readDoc, stripTitle } from '@/lib/content';

interface Params {
  slug: string[];
}

export function generateStaticParams(): Params[] {
  return getDocs().map((d) => ({ slug: d.segments }));
}

function find(slug: string[]) {
  const key = slug.join('/');
  return getDocs().find((d) => d.segments.join('/') === key);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: find(slug)?.title ?? 'Documento' };
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = find(slug);
  if (!doc) notFound();

  return (
    <article>
      <nav className="text-muted mb-4 font-mono text-xs tracking-wide uppercase">
        <Link href="/wiki/docs/" className="hover:text-accent">
          Documentos
        </Link>{' '}
        / {doc.section}
      </nav>
      <h1 className="mb-6 text-3xl font-bold">{doc.title}</h1>
      <Markdown source={stripTitle(readDoc(doc.relPath))} ctx={linkContext(doc.relPath)} />
    </article>
  );
}
