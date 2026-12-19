import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { resolveWikiHref, type LinkContext } from '@/lib/paths';

export function Markdown({ source, ctx }: { source: string; ctx: LinkContext }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a({ href = '', children }) {
            const internal = resolveWikiHref(href, ctx);
            if (internal) return <Link href={internal}>{children}</Link>;
            if (href.startsWith('#')) return <a href={href}>{children}</a>;
            if (/^https?:/i.test(href)) {
              return (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              );
            }
            // Enlace relativo a un recurso fuera del alcance de la wiki (PDF, assets): se muestra como texto.
            return <span title={href}>{children}</span>;
          },
          table({ children }) {
            return (
              <div className="table-wrap">
                <table>{children}</table>
              </div>
            );
          },
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
