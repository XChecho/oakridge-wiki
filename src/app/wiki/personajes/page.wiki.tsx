import type { Metadata } from 'next';
import { CharacterExplorer, type ExplorerItem } from '@/components/CharacterExplorer';
import { getCharacters, lore } from '@/lib/content';
import type { FactionKey } from '@/lib/types';

export const metadata: Metadata = { title: 'Personajes' };

export default function PersonajesPage() {
  const items: ExplorerItem[] = getCharacters().map(({ lore: c, entry }) => ({
    id: c.id,
    slug: entry.slug,
    n: c.n,
    al: c.al,
    rol: c.rol,
    bio: c.bio,
    f: c.f,
    b: c.b,
    mvp: Boolean(c.mvp),
    folder: entry.folder,
    portrait: entry.portraits[0]?.file,
  }));
  const factionNames = Object.fromEntries(
    Object.entries(lore.factionMeta).map(([k, v]) => [k, v.n]),
  ) as Record<FactionKey, string>;

  return (
    <>
      <h1 className="mb-1 text-3xl font-bold">Personajes</h1>
      <p className="text-muted mb-6 max-w-2xl">
        Directorio de {items.length} personajes. Los retratos aparecen cuando existe arte en
        <code className="mx-1">assets/personajes/&lt;carpeta&gt;/</code>del repo del juego.
      </p>
      <CharacterExplorer items={items} factionNames={factionNames} blocks={lore.blocks} />
    </>
  );
}
