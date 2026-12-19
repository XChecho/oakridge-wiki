'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/config/site';
import { WIKI_ENABLED } from '@/lib/flags';

const NAV = [
  { id: 'juego', label: 'El juego' },
  { id: 'ciudad', label: 'Ciudad' },
  { id: 'facciones', label: 'Facciones' },
  { id: 'personajes', label: 'Personajes' },
  { id: 'arte', label: 'Arte' },
];

export function SiteHeader() {
  const [active, setActive] = useState('');
  const barRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        barRef.current?.style.setProperty('transform', `scaleX(${p.toFixed(4)})`);
        headRef.current?.toggleAttribute('data-scrolled', window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    for (const n of NAV) {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <header ref={headRef} className="site-header">
      <div ref={barRef} className="site-progress" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl items-center gap-x-6 px-4 py-3">
        <a href="#inicio" className="brand display">
          <span className="brand-star" aria-hidden="true">
            ★
          </span>
          {site.name}
        </a>
        <nav aria-label="Principal" className="nav-scroll ml-auto flex gap-1 text-sm">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? 'true' : undefined}
              className={clsx('nav-link', active === n.id && 'is-active')}
            >
              {n.label}
            </a>
          ))}
        </nav>
        {WIKI_ENABLED && (
          <Link href="/wiki/" className="btn btn-mini btn-ghost shrink-0">
            Wiki
          </Link>
        )}
      </div>
    </header>
  );
}
