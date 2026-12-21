import clsx from 'clsx';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Portrait } from '@/components/Portrait';
import { Counter, HeroStage, Reveal, Tilt } from '@/components/landing/fx';
import { Cut, Section } from '@/components/landing/Section';
import { SiteHeader } from '@/components/landing/SiteHeader';
import { site } from '@/config/site';
import { asset } from '@/lib/assets';
import { getCharacters, lore } from '@/lib/content';
import { FACTION_CLASS } from '@/lib/faction';
import { WIKI_ENABLED } from '@/lib/flags';
import { display } from './fonts';
import './landing.css';

const MARQUEE = [
  'Patrulla',
  'Radio',
  'Papeleo real',
  'Derechos Miranda',
  'Persecuciones',
  'Historia sin final',
  'Pixel art 32×32',
  'Doble reputación',
  'Oakridge nunca duerme',
];

const STATS = [
  { to: 5, label: 'Años de campaña base' },
  { to: 4, label: 'Estaciones por año' },
  { to: 5, label: 'Distritos que patrullar' },
  { to: 60, label: 'Personajes en el elenco' },
];

const PILLARS = [
  {
    title: 'Dos vidas en paralelo',
    text: 'Turno policial de día; al quitarte el uniforme administras sueldo, entrenas, haces amigos y construyes tu casa.',
    shape: 'shape-diamond',
  },
  {
    title: 'Procedimiento con propósito',
    text: 'Atrapar no basta: leer los derechos Miranda y llenar bien el papeleo decide si el sospechoso queda preso o sale por un tecnicismo.',
    shape: 'shape-tri',
  },
  {
    title: 'Una ciudad que respira',
    text: 'Cuatro estaciones que se repiten sin final. Cambian el clima, los crímenes y quién manda en las calles; lo que no atiendes vuelve, y más fuerte.',
    shape: 'shape-ring',
  },
  {
    title: 'Doble reputación',
    text: 'La comisaría valora protocolo y cero quejas; el barrio, cercanía y criterio justo. No siempre piden lo mismo.',
    shape: 'shape-cross',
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
  [
    'Después',
    'La ciudad continúa',
    'Sin final: las bandas que descuidas se fortalecen. Rota tu atención.',
  ],
];

const DISTRICTS = [
  ['Distrito Central', 'Comisaría, ayuntamiento, banco y el Diner 24 h.', 'C'],
  ['Oakwood', 'Suburbios, escuela, parque y gimnasio municipal.', 'O'],
  ['Zona Industrial y Muelles', 'Bodegas, puerto, talleres y carreras nocturnas.', 'Z'],
  ['Carretera y Bosque', 'Persecuciones largas, retenes y cabañas aisladas.', 'R'],
  ['Campus de la Academia', 'Pistas, polígono y entrenamiento avanzado.', 'A'],
] as const;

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

const SPRITE_POS: CSSProperties[] = [
  { left: '-12%', bottom: '2%' },
  { right: '-10%', top: '12%' },
  { right: '-2%', bottom: '-8%' },
];

function Letters({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} className="ch" style={{ '--i': i + offset } as CSSProperties}>
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </>
  );
}

function Arrow() {
  return (
    <span className="arr" aria-hidden="true">
      →
    </span>
  );
}

const css = (v: Record<string, string | number>) => v as CSSProperties;

export default function Landing() {
  const featured = getCharacters().filter(({ entry }) =>
    site.featuredCharacters.includes(entry.id as never),
  );
  const gangs = lore.factions.filter((f) => site.publicFactions.includes(f.k as never));
  const hidden = lore.factions.length - gangs.length;
  const lead = featured[0];
  const sprites = featured.filter(({ entry }) => entry.sprite);
  const [first, ...others] = site.name.split(' ');
  const tape = [...MARQUEE, ...MARQUEE];

  return (
    <div className={clsx('landing', display.variable)}>
      <SiteHeader />
      <main id="contenido">
        {/* ───────── Hero ───────── */}
        <section id="inicio" className="hero -mt-[3.4rem]">
          <div className="hero-siren hero-siren--r" aria-hidden="true" />
          <div className="hero-siren hero-siren--b" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="sec-shapes" aria-hidden="true">
            <span className="shape shape-diamond text-amber top-[18%] left-[6%] size-5" />
            <span
              className="shape shape-ring top-[62%] left-[3%] size-14 [animation-delay:-3s]"
              style={{ color: 'var(--siren-r)' }}
            />
            <span
              className="shape shape-cross top-[14%] left-[46%] size-6 [animation-delay:-5s]"
              style={{ color: 'var(--siren-b)' }}
            />
            <span className="shape shape-tri text-amber top-[20%] right-[5%] size-8 [animation-delay:-2s]" />
            <span
              className="shape shape-dots right-[8%] bottom-[24%] h-24 w-24 [animation-delay:-6s]"
              style={{ color: 'var(--muted)' }}
            />
          </div>

          <HeroStage className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 md:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="hero-tag flex flex-wrap items-center gap-2">
                <span className="chip">
                  <span className="live-dot" aria-hidden="true" />
                  {site.status}
                </span>
                <span className="chip">{site.engine}</span>
                <span className="chip">Pixel art 2D</span>
              </p>
              <h1 className="hero-title display mt-5">
                <span className="word">
                  <Letters text={first ?? site.name} />
                </span>
                {others.length > 0 && (
                  <span className="word outline">
                    <Letters text={others.join(' ')} offset={(first ?? '').length} />
                  </span>
                )}
              </h1>
              <p className="hero-tag mt-6 max-w-xl text-xl leading-snug font-semibold sm:text-2xl">
                {site.tagline}
              </p>
              <p className="hero-tag text-muted mt-3 max-w-xl">{site.description}</p>
              <div className="hero-cta mt-8 flex flex-wrap gap-4">
                {site.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    {l.label} <Arrow />
                  </a>
                ))}
                <a
                  href="#juego"
                  className={clsx('btn', site.links.length ? 'btn-ghost' : 'btn-primary')}
                >
                  Conocer el juego <Arrow />
                </a>
                {WIKI_ENABLED && (
                  <Link href="/wiki/" className="btn btn-ghost">
                    Explorar la wiki <Arrow />
                  </Link>
                )}
              </div>
            </div>

            {lead && (
              <div className="stage">
                <span className="px stage-ring" style={css({ '--k': 6 })} />
                <span className="px stage-ring stage-ring--2" style={css({ '--k': 3 })} />
                <div className="px oct" style={css({ '--k': 14 })}>
                  <span className="oct-spin" />
                  <div className="oct-in">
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
                </div>
                {sprites
                  .filter(({ entry }) => entry.id !== lead.entry.id)
                  .slice(0, 3)
                  .map(({ lore: c, entry }, i) => (
                    <div
                      key={c.id}
                      className="px stage-chip"
                      style={{ ...css({ '--k': 26 + i * 8 }), ...SPRITE_POS[i] }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- sprite pixel art estático */}
                      <img
                        src={asset(`/personajes/${entry.folder}/${entry.sprite}`)}
                        alt=""
                        className="pixel float-sprite relative"
                        style={{ height: '5.2rem', animationDelay: `${-i * 1.1}s` }}
                      />
                    </div>
                  ))}
                <span
                  className="px stage-chip chip"
                  style={{ ...css({ '--k': 20 }), left: '-6%', top: '4%' }}
                >
                  Año 1 · Día 1
                </span>
                <span
                  className="px stage-chip chip"
                  style={{
                    ...css({ '--k': 30 }),
                    right: '-4%',
                    bottom: '28%',
                    color: 'var(--amber)',
                  }}
                >
                  <span className="live-dot" aria-hidden="true" /> 06:00 · turno
                </span>
              </div>
            )}
          </HeroStage>
          <span className="scroll-cue" aria-hidden="true" />
        </section>

        {/* ───────── Cintas ───────── */}
        <div className="tape-wrap" aria-hidden="true">
          <div className="tape-band tape-band--2">
            <div className="tape display">
              {tape.map((t, i) => (
                <span key={i}>
                  {t} <i>/</i>
                </span>
              ))}
            </div>
          </div>
          <div className="tape-band">
            <div className="tape display">
              {tape.map((t, i) => (
                <span key={i}>
                  {t} <i>★</i>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ───────── Cifras ───────── */}
        <section aria-label="Cifras del juego" className="relative mx-auto max-w-6xl px-4 pb-10">
          <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <li key={s.label}>
                <Reveal delay={i * 100} variant="zoom">
                  <div className="stat">
                    <p className="stat-num display">
                      <Counter to={s.to} />
                    </p>
                    <p className="text-muted font-mono text-xs tracking-widest uppercase">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── El juego ───────── */}
        <Section
          id="juego"
          num="01"
          eyebrow="El juego"
          title={
            <>
              Un simulador de vida policial con <mark>alma de RPG</mark>
            </>
          }
          tone="panel"
          slope="down"
          shapes={
            <>
              <span
                className="shape shape-ring top-[14%] right-[6%] size-28 [animation-delay:-2s]"
                style={{ color: 'var(--siren-b)' }}
              />
              <span
                className="shape shape-slab bottom-[10%] left-[-4%] h-40 w-72"
                style={{ color: 'var(--siren-r)', opacity: 0.18 }}
              />
              <span className="shape shape-diamond text-amber top-[40%] left-[2%] size-6" />
            </>
          }
        >
          <Reveal>
            <p className="text-muted mb-10 max-w-3xl text-lg">
              Eres un recluta nuevo en el departamento de policía de una ciudad estadounidense de
              tamaño medio. Entre la estructura diaria y estacional de un simulador de vida, el
              patrullaje por radio y la investigación ligera, cada decisión define qué tipo de
              policía eres.
            </p>
          </Reveal>
          <ul className="grid gap-5 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 90} className="h-full">
                  <Tilt>
                    <Cut>
                      <div className="relative overflow-hidden p-7">
                        <span className="pillar-num display" aria-hidden="true">
                          0{i + 1}
                        </span>
                        <span className={clsx('pillar-icon block', p.shape)} aria-hidden="true" />
                        <h3 className="display mt-5 text-2xl">{p.title}</h3>
                        <p className="text-muted mt-2">{p.text}</p>
                      </div>
                    </Cut>
                  </Tilt>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-20 grid gap-14 lg:grid-cols-2">
            <Reveal variant="left">
              <h3 className="display mb-6 text-3xl">Un día en Oakridge</h3>
              <ol className="timeline">
                {DAY.map(([t, name, text]) => (
                  <li key={t} className="tl-item">
                    <span className="text-amber font-mono text-sm font-bold">{t}</span>
                    <p className="text-lg font-bold">{name}</p>
                    <p className="text-muted text-sm">{text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal variant="right">
              <h3 className="display mb-6 text-3xl">Campaña base: cinco años</h3>
              <ol className="stairs">
                {CAREER.map(([when, name, text], i) => (
                  <li key={when} className="stair" style={css({ '--h': i })}>
                    <span className="text-amber font-mono text-xs font-bold tracking-widest uppercase">
                      {when}
                    </span>
                    <p className="display mt-1 text-xl">{name}</p>
                    <p className="text-muted mt-1 text-sm">{text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Section>

        {/* ───────── Ciudad ───────── */}
        <Section
          id="ciudad"
          num="02"
          eyebrow="Oakridge"
          title={
            <>
              Un mundo abierto <mark>compacto</mark>
            </>
          }
          shapes={
            <>
              <span className="shape shape-cross text-amber top-[8%] right-[10%] size-10 [animation-delay:-4s]" />
              <span
                className="shape shape-dots bottom-[8%] left-[3%] h-28 w-28"
                style={{ color: 'var(--line)' }}
              />
            </>
          }
        >
          <ul className="bento">
            {DISTRICTS.map(([name, text, letter], i) => (
              <li key={name} className={`tile tile-${i + 1}`}>
                <Reveal delay={i * 80} variant="zoom" className="h-full">
                  <span className="tile-letter display" aria-hidden="true">
                    {letter}
                  </span>
                  <p
                    className="font-mono text-xs tracking-widest uppercase"
                    style={{ color: 'var(--tc)' }}
                  >
                    Distrito 0{i + 1}
                  </p>
                  <h3 className="display mt-2 text-3xl">{name}</h3>
                  <p className="text-muted mt-2 max-w-[24ch] text-sm">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        {/* ───────── Facciones ───────── */}
        <Section
          id="facciones"
          num="03"
          eyebrow="El crimen no descansa"
          title={
            <>
              Si cae una banda, <mark>otra ocupa su lugar</mark>
            </>
          }
          tone="siren"
          slope="up"
          shapes={
            <>
              <span
                className="shape shape-tri top-[12%] left-[4%] size-14 [animation-delay:-1s]"
                style={{ color: 'var(--siren-r)', opacity: 0.4 }}
              />
              <span
                className="shape shape-ring right-[3%] bottom-[18%] size-40 [animation-delay:-5s]"
                style={{ color: 'var(--siren-b)', opacity: 0.5 }}
              />
              <span className="shape shape-diamond text-amber top-[48%] right-[7%] size-6" />
            </>
          }
        >
          <Reveal>
            <p className="text-muted mb-10 max-w-3xl text-lg">
              Ningún capo cae de la noche a la mañana: hay que atar hilos con arrestos,
              interrogatorios y visitas a la cárcel. Y cuando por fin cae, el vacío de poder levanta
              a la siguiente organización.
            </p>
          </Reveal>
          <ul className="grid gap-5 md:grid-cols-2">
            {gangs.map((f, i) => (
              <li key={f.k}>
                <Reveal delay={i * 100} variant={i % 2 ? 'right' : 'left'} className="h-full">
                  <Cut
                    className="gang"
                    style={
                      {
                        '--fc': `var(--c-${f.k})`,
                        '--hover-edge': `var(--c-${f.k})`,
                      } as CSSProperties
                    }
                  >
                    <div className="relative overflow-hidden p-7">
                      <span className="gang-mark display" aria-hidden="true">
                        {f.n.replace(/^(el|la|los|las)\s/i, '').charAt(0)}
                      </span>
                      <span className="pill">
                        Años {f.act[0]}–{Math.floor(f.act[1])}
                      </span>
                      <h3 className={clsx('display mt-4 text-3xl', FACTION_CLASS[f.k].text)}>
                        {f.n}
                      </h3>
                      <p className="gang-bar mt-3" />
                      <p className="mt-4 italic">«{f.lema}»</p>
                      <p className="text-muted mt-2 text-sm">{f.sintesis}</p>
                    </div>
                  </Cut>
                </Reveal>
              </li>
            ))}
            {hidden > 0 && (
              <li>
                <Reveal delay={gangs.length * 100} variant="zoom" className="h-full">
                  <div className="classified">
                    <p
                      className="font-mono text-xs tracking-widest uppercase"
                      style={{ color: 'var(--siren-r)' }}
                    >
                      Expediente restringido
                    </p>
                    <span className="redact" style={{ width: '82%' }} />
                    <span className="redact" style={{ width: '56%', animationDelay: '0.3s' }} />
                    <span className="redact" style={{ width: '70%', animationDelay: '0.6s' }} />
                    <p className="text-muted mt-5 pr-24 text-sm">
                      Hay una organización de la que no se habla en la comisaría.
                    </p>
                    <span className="stamp">Clasificado</span>
                  </div>
                </Reveal>
              </li>
            )}
          </ul>
        </Section>

        {/* ───────── Personajes ───────── */}
        <Section
          id="personajes"
          num="04"
          eyebrow="Reparto"
          title={
            <>
              Rostros de <mark>Oakridge</mark>
            </>
          }
          shapes={
            <>
              <span
                className="shape shape-slab top-[12%] right-[-3%] h-36 w-64"
                style={{ color: 'var(--siren-b)', opacity: 0.16 }}
              />
              <span className="shape shape-ring text-amber bottom-[6%] left-[5%] size-20 [animation-delay:-3s]" />
            </>
          }
        >
          <ul className="char-grid">
            {featured.map(({ lore: c, entry }, i) => (
              <li key={c.id}>
                <Reveal delay={i * 90} className="h-full">
                  <Tilt>
                    <Cut style={{ '--hover-edge': `var(--c-${c.f})` } as CSSProperties}>
                      <div className="char-photo">
                        <Portrait
                          name={c.n}
                          faction={c.f}
                          folder={entry.folder}
                          file={entry.portraits[0]?.file}
                        />
                      </div>
                      <div className="relative p-5 pt-2">
                        <h3 className="display text-2xl">{c.n}</h3>
                        <p
                          className={clsx(
                            'font-mono text-xs tracking-wide uppercase',
                            FACTION_CLASS[c.f].text,
                          )}
                        >
                          {c.rol}
                        </p>
                        {c.q && <p className="text-muted mt-3 text-sm italic">«{c.q}»</p>}
                      </div>
                    </Cut>
                  </Tilt>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal>
            <p className="text-muted mt-10 font-mono text-sm tracking-wide">
              + Más de cincuenta personajes entre policías, vecinos, instituciones y pandillas.
            </p>
          </Reveal>
        </Section>

        {/* ───────── Arte ───────── */}
        <Section
          id="arte"
          num="05"
          eyebrow="Dirección de arte"
          title={
            <>
              Pixel art de <mark>32 × 32</mark> con paleta propia
            </>
          }
          tone="panel"
          slope="up"
          shapes={
            <>
              <div className="checker absolute inset-0" />
              <span className="big-32 display absolute top-[8%] right-[2%]">32</span>
            </>
          }
        >
          <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Reveal>
                <p className="text-muted mb-8 max-w-2xl text-lg">
                  Vista top-down 3/4, luz desde arriba a la izquierda, contornos tintados (nunca
                  negro puro) y una paleta de 32 colores que mantiene el fondo apagado para que
                  personajes, patrullas y luces de sirena destaquen.
                </p>
              </Reveal>
              <ul className="flex flex-wrap gap-4">
                {sprites.map(({ lore: c, entry }, i) => (
                  <li key={c.id}>
                    <Reveal delay={i * 100} variant="zoom">
                      <Cut>
                        <div className="pedestal" style={css({ '--bd': `${-i * 0.7}s` })}>
                          {/* eslint-disable-next-line @next/next/no-img-element -- sprite pixel art estático */}
                          <img
                            src={asset(`/personajes/${entry.folder}/${entry.sprite}`)}
                            alt={`Sprite de ${c.n}`}
                            className="pixel"
                            loading="lazy"
                          />
                          <span className="text-muted font-mono text-[10px] tracking-widest uppercase">
                            {c.n}
                          </span>
                        </div>
                      </Cut>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
            <Reveal variant="right">
              <h3 className="display mb-5 text-3xl">Paleta oficial</h3>
              <ul
                className="grid grid-cols-6 gap-2 sm:grid-cols-8"
                aria-label="Muestras de la paleta oficial"
              >
                {PALETTE.map((c) => (
                  <li key={c} className="swatch" data-hex={c} style={{ background: c }} title={c} />
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* ───────── Cierre ───────── */}
        <section id="seguir" aria-labelledby="seguir-t" className="cta scroll-mt-16">
          <div className="sec-shapes" aria-hidden="true">
            <span className="shape shape-diamond text-amber top-[18%] left-[10%] size-6" />
            <span
              className="shape shape-ring top-[30%] right-[8%] size-20 [animation-delay:-4s]"
              style={{ color: 'var(--siren-b)' }}
            />
            <span
              className="shape shape-cross bottom-[22%] left-[18%] size-8 [animation-delay:-2s]"
              style={{ color: 'var(--siren-r)' }}
            />
          </div>
          <div className="relative mx-auto max-w-4xl px-4">
            <Reveal variant="zoom">
              <p className="eyebrow justify-center">
                <span className="eyebrow-num">06</span>
                <span className="eyebrow-line" />
                Estado
              </p>
              <h2 id="seguir-t" className="cta-title display mt-4">
                Sigue el <span className="text-amber">desarrollo</span>
              </h2>
              <p className="text-muted mx-auto mt-5 max-w-xl text-lg">
                Proyecto en desarrollo activo con Godot 4. El título es provisional y el contenido
                puede cambiar.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                {site.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={l.description ?? l.label}
                    className="btn btn-primary"
                  >
                    {l.label} <Arrow />
                  </a>
                ))}
                {WIKI_ENABLED && (
                  <Link
                    href="/wiki/"
                    className={clsx('btn', site.links.length ? 'btn-ghost' : 'btn-primary')}
                  >
                    Wiki del proyecto <Arrow />
                  </Link>
                )}
                <a href="#inicio" className="btn btn-ghost">
                  Volver arriba <span aria-hidden="true">↑</span>
                </a>
              </div>
              {site.links.length === 0 && (
                <p className="text-muted mt-6 font-mono text-xs tracking-wide uppercase">
                  Canales de seguimiento (página del juego, comunidad y novedades): próximamente
                </p>
              )}
            </Reveal>
          </div>
        </section>
      </main>
      <div className="hazard" aria-hidden="true" />
      <footer className="text-muted mx-auto max-w-6xl px-4 py-10 font-mono text-xs">
        {site.name} · título provisional · {site.status.toLowerCase()}.
      </footer>
    </div>
  );
}
