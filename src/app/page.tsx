import clsx from 'clsx';
import Link from 'next/link';
import { Portrait } from '@/components/Portrait';
import { Section } from '@/components/landing/Section';
import { SiteHeader } from '@/components/landing/SiteHeader';
import { site } from '@/config/site';
import { asset } from '@/lib/assets';
import { getCharacters, lore } from '@/lib/content';
import { FACTION_CLASS } from '@/lib/faction';
import { WIKI_ENABLED } from '@/lib/flags';

const PILLARS = [
  {
    title: 'Dos vidas en paralelo',
    text: 'Turno policial de día; al quitarte el uniforme administras sueldo, entrenas, haces amigos y construyes tu casa.',
  },
  {
    title: 'Procedimiento con propósito',
    text: 'Atrapar no basta: leer los derechos Miranda y llenar bien el papeleo decide si el sospechoso queda preso o sale por un tecnicismo.',
  },
  {
    title: 'Una ciudad que respira',
    text: 'Cuatro estaciones por año, cinco años de carrera. Cambian el clima, los crímenes y quién manda en las calles.',
  },
  {
    title: 'Doble reputación',
    text: 'La comisaría valora protocolo y cero quejas; el barrio, cercanía y criterio justo. No siempre piden lo mismo.',
  },
];

const DAY = [
  ['06:00', 'Mañana en casa', 'Café, noticias, uniforme.'],
  ['08:00', 'Turno policial', 'Briefing, patrulla, radio, arrestos.'],
  ['16:00', 'Cierre en comisaría', 'Papeleo, evidencia, charla con compañeros.'],
  ['17:00', 'Vida personal', 'Gimnasio, campo de tiro, amistades, tu pizarra de pistas.'],
  ['00:00', 'Descanso', 'Guardado automático y resumen del día.'],
];

const CAREER = [
  ['Prólogo', 'Academia', 'Tutorial jugable completo.'],
  ['Año 1', 'Novato', 'Patrullas con un oficial instructor.'],
  ['Años 2–3', 'Oficial de patrulla', 'Autonomía, convoyes, zonas calientes.'],
  ['Años 4–5', 'Oficial senior', 'Casos complejos y examen de detective.'],
];

const DISTRICTS = [
  ['Distrito Central', 'Comisaría, ayuntamiento, banco y el Diner 24 h.'],
  ['Oakwood', 'Suburbios, escuela, parque y gimnasio municipal.'],
  ['Zona Industrial y Muelles', 'Bodegas, puerto, talleres y carreras nocturnas.'],
  ['Carretera y Bosque', 'Persecuciones largas, retenes y cabañas aisladas.'],
  ['Campus de la Academia', 'Pistas, polígono y entrenamiento avanzado.'],
];

/** Subconjunto de la paleta oficial (Biblia de Arte 32×32). */
const PALETTE = [
  '#181c24',
  '#2b303c',
  '#656e7e',
  '#b8c0cc',
  '#e3b341',
  '#13233f',
  '#1f3b6e',
  '#3860a8',
  '#e8eef5',
  '#4a2521',
  '#7a3b32',
  '#8c6242',
  '#4d85a8',
  '#f2c6a0',
  '#c6865c',
  '#73442e',
  '#234a2d',
  '#62a358',
  '#d9383a',
  '#2d7ff9',
  '#f29f3d',
  '#b86b2b',
  '#dce8f2',
  '#b2c7db',
];

export default function Landing() {
  const featured = getCharacters().filter(({ entry }) =>
    site.featuredCharacters.includes(entry.id as never),
  );
  const gangs = lore.factions.filter((f) => site.publicFactions.includes(f.k as never));
  const hidden = lore.factions.length - gangs.length;
  const lead = featured[0];

  return (
    <>
      <SiteHeader />
      <main id="contenido" className="mx-auto max-w-6xl px-4">
        <section id="inicio" className="grid items-center gap-8 py-16 md:grid-cols-[1fr_20rem]">
          <div>
            <p className="text-amber font-mono text-xs tracking-widest uppercase">
              {site.status} · {site.engine} · pixel art 2D
            </p>
            <h1 className="mt-2 text-5xl font-bold sm:text-6xl">{site.name}</h1>
            <p className="mt-4 max-w-xl text-xl">{site.tagline}</p>
            <p className="text-muted mt-3 max-w-xl">{site.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {site.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-accent bg-accent text-accent-ink border-2 px-4 py-2 font-mono text-sm tracking-wide uppercase"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#juego"
                className="border-line hover:bg-surface-2 border-2 px-4 py-2 font-mono text-sm tracking-wide uppercase"
              >
                Conocer el juego
              </a>
            </div>
          </div>
          {lead && (
            <div className="panel mx-auto aspect-square w-full max-w-xs overflow-hidden">
              <Portrait
                name={lead.lore.n}
                faction={lead.lore.f}
                folder={lead.entry.folder}
                file={
                  lead.entry.portraits.find((p) => p.label === 'serio')?.file ??
                  lead.entry.portraits[0]?.file
                }
              />
            </div>
          )}
        </section>

        <Section
          id="juego"
          eyebrow="El juego"
          title="Un simulador de vida policial con alma de RPG"
        >
          <p className="text-muted mb-6 max-w-3xl">
            Eres un recluta nuevo en el departamento de policía de una ciudad estadounidense de
            tamaño medio. Entre la estructura diaria y estacional de un simulador de vida, el
            patrullaje por radio y la investigación ligera, cada decisión define qué tipo de policía
            eres.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p) => (
              <li key={p.title} className="panel p-5">
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-muted mt-1 text-sm">{p.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-3 font-mono text-sm font-bold tracking-widest uppercase">
                Un día en Oakridge
              </h3>
              <ol className="grid gap-2">
                {DAY.map(([t, name, text]) => (
                  <li key={t} className="panel grid grid-cols-[4rem_1fr] gap-3 p-3">
                    <span className="text-amber font-mono">{t}</span>
                    <span>
                      <strong>{name}</strong>
                      <span className="text-muted block text-sm">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="mb-3 font-mono text-sm font-bold tracking-widest uppercase">
                Cinco años de carrera
              </h3>
              <ol className="grid gap-2">
                {CAREER.map(([when, name, text]) => (
                  <li key={when} className="panel grid grid-cols-[5.5rem_1fr] gap-3 p-3">
                    <span className="text-amber font-mono">{when}</span>
                    <span>
                      <strong>{name}</strong>
                      <span className="text-muted block text-sm">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        <Section id="ciudad" eyebrow="Oakridge" title="Un mundo abierto compacto">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DISTRICTS.map(([name, text]) => (
              <li key={name} className="panel p-4">
                <h3 className="font-bold">{name}</h3>
                <p className="text-muted mt-1 text-sm">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="facciones"
          eyebrow="El crimen no descansa"
          title="Si cae una banda, otra ocupa su lugar"
        >
          <p className="text-muted mb-6 max-w-3xl">
            Ningún capo cae de la noche a la mañana: hay que atar hilos con arrestos,
            interrogatorios y visitas a la cárcel. Y cuando por fin cae, el vacío de poder levanta a
            la siguiente organización.
          </p>
          <ul className="grid gap-4 md:grid-cols-2">
            {gangs.map((f) => (
              <li key={f.k} className={clsx('panel border-l-8 p-5', FACTION_CLASS[f.k].border)}>
                <p className="text-muted font-mono text-xs tracking-widest uppercase">
                  Años {f.act[0]}–{Math.floor(f.act[1])}
                </p>
                <h3 className={clsx('text-lg font-bold', FACTION_CLASS[f.k].text)}>{f.n}</h3>
                <p className="mt-1 italic">«{f.lema}»</p>
                <p className="text-muted mt-2 text-sm">{f.sintesis}</p>
              </li>
            ))}
            {hidden > 0 && (
              <li className="panel text-muted border-l-8 border-dashed p-5">
                <p className="font-mono text-xs tracking-widest uppercase">
                  Expediente restringido
                </p>
                <h3 className="text-lg font-bold">████████ ██ ███ ██████</h3>
                <p className="mt-2 text-sm">
                  Hay una organización de la que no se habla en la comisaría.
                </p>
              </li>
            )}
          </ul>
        </Section>

        <Section id="personajes" eyebrow="Reparto" title="Rostros de Oakridge">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(({ lore: c, entry }) => (
              <li key={c.id} className="panel flex gap-4 p-4">
                <div className="border-line size-24 shrink-0 overflow-hidden border-2">
                  <Portrait
                    name={c.n}
                    faction={c.f}
                    folder={entry.folder}
                    file={entry.portraits[0]?.file}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold">{c.n}</h3>
                  <p className="text-muted text-sm">{c.rol}</p>
                  {c.q && <p className="mt-2 text-sm italic">«{c.q}»</p>}
                </div>
              </li>
            ))}
          </ul>
          <p className="text-muted mt-4 text-sm">
            Más de cincuenta personajes entre policías, vecinos, instituciones y pandillas.
          </p>
        </Section>

        <Section
          id="arte"
          eyebrow="Dirección de arte"
          title="Pixel art de 32 × 32 con paleta propia"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
            <div>
              <p className="text-muted mb-4 max-w-2xl">
                Vista top-down 3/4, luz desde arriba a la izquierda, contornos tintados (nunca negro
                puro) y una paleta de 32 colores que mantiene el fondo apagado para que personajes,
                patrullas y luces de sirena destaquen.
              </p>
              <ul className="flex flex-wrap gap-4">
                {featured
                  .filter(({ entry }) => entry.sprite)
                  .map(({ lore: c, entry }) => (
                    <li key={c.id} className="panel flex flex-col items-center gap-2 p-3">
                      {/* eslint-disable-next-line @next/next/no-img-element -- sprite pixel art estático */}
                      <img
                        src={asset(`/personajes/${entry.folder}/${entry.sprite}`)}
                        alt={`Sprite de ${c.n}`}
                        className="pixel h-32 w-auto"
                        loading="lazy"
                      />
                      <span className="text-muted font-mono text-[10px] tracking-wide uppercase">
                        {c.n}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-mono text-sm font-bold tracking-widest uppercase">Paleta</h3>
              <ul className="grid grid-cols-8 gap-1" aria-label="Muestras de la paleta oficial">
                {PALETTE.map((c) => (
                  <li
                    key={c}
                    title={c}
                    className="border-line aspect-square border"
                    style={{ background: c }}
                  />
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="seguir" eyebrow="Estado" title="Sigue el desarrollo">
          <p className="text-muted max-w-3xl">
            Proyecto en desarrollo activo con Godot 4. El título es provisional y el contenido puede
            cambiar.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {site.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.description ?? l.label}
                className="border-line hover:bg-surface-2 border-2 px-4 py-2 font-mono text-sm tracking-wide uppercase"
              >
                {l.label}
              </a>
            ))}
            {WIKI_ENABLED && (
              <Link
                href="/wiki/"
                className="border-line hover:bg-surface-2 border-2 px-4 py-2 font-mono text-sm tracking-wide uppercase"
              >
                Wiki del proyecto
              </Link>
            )}
          </div>
        </Section>
      </main>
      <footer className="text-muted mx-auto max-w-6xl px-4 py-10 font-mono text-xs">
        {site.name} · título provisional · {site.status.toLowerCase()}.
      </footer>
    </>
  );
}
