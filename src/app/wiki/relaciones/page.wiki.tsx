import type { Metadata } from 'next';
import { RelationsExplorer } from '@/components/RelationsExplorer';
import { getCharacters, lore } from '@/lib/content';
import { FACTION_ORDER } from '@/lib/faction';
import { buildCharacterGraph } from '@/lib/graph';

export const metadata: Metadata = { title: 'Relaciones' };

export default function RelacionesPage() {
  const chars = getCharacters();
  const slugById = new Map(chars.map(({ entry }) => [entry.id, entry.slug]));
  const { nodes, edges } = buildCharacterGraph(
    chars.map((c) => c.lore),
    (id) => slugById.get(id),
  );
  const factions = FACTION_ORDER.map((key) => ({ key, name: lore.factionMeta[key].n }));

  return (
    <>
      <h1 className="mb-1 text-3xl font-bold">Relaciones</h1>
      <p className="text-muted mb-6 max-w-2xl">
        Mapa de vínculos entre los {nodes.length} personajes y de alianzas y conflictos entre
        facciones. Los datos salen de la sección «Relaciones» de cada ficha.
      </p>
      <RelationsExplorer nodes={nodes} edges={edges} factions={factions} macro={lore.graph} />
    </>
  );
}
