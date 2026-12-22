/** Catálogo del armario civil; refleja `armario.gd` y `docs/armario/animado.html` de proyectA. */
export type Slot = 'shirt' | 'jacket' | 'pants' | 'shoes';
export type Outfit = Record<Slot, string>;

export const SLOTS: { key: Slot; label: string; options: [id: string, label: string][] }[] = [
  {
    key: 'shirt',
    label: 'Camiseta',
    options: [
      ['blanca', 'Blanca'],
      ['negra', 'Negra'],
      ['azul', 'Azul'],
      ['roja', 'Roja'],
    ],
  },
  {
    key: 'jacket',
    label: 'Prenda exterior',
    options: [
      ['', 'Sin chaqueta'],
      ['ladrillo', 'Ladrillo'],
      ['marino', 'Marino'],
      ['denim', 'Denim'],
      ['cafe', 'Café'],
      ['oliva', 'Sudadera oliva'],
      ['vino', 'Sudadera vino'],
    ],
  },
  {
    key: 'pants',
    label: 'Pantalón',
    options: [
      ['jeans', 'Jeans'],
      ['gris', 'Jeans grises'],
      ['caqui', 'Chinos caqui'],
      ['tierra', 'Chinos tierra'],
      ['jogger', 'Deportivo gris'],
      ['indigo', 'Deportivo índigo'],
    ],
  },
  {
    key: 'shoes',
    label: 'Tenis',
    options: [
      ['negros', 'Negros'],
      ['blancos', 'Blancos'],
    ],
  },
];

export const PRESETS: { name: string; outfit: Outfit }[] = [
  {
    name: 'Original',
    outfit: { shirt: 'blanca', jacket: 'ladrillo', pants: 'jeans', shoes: 'negros' },
  },
  { name: 'Casual', outfit: { shirt: 'blanca', jacket: '', pants: 'jeans', shoes: 'negros' } },
  { name: 'Urbano', outfit: { shirt: 'negra', jacket: 'denim', pants: 'caqui', shoes: 'blancos' } },
  {
    name: 'Deportivo',
    outfit: { shirt: 'blanca', jacket: 'oliva', pants: 'jogger', shoes: 'blancos' },
  },
];

/** Capas de abajo hacia arriba; sin chaqueta se dibujan los brazos descubiertos. */
export function layersFor(o: Outfit): string[] {
  return [o.pants, o.shoes, o.shirt, o.jacket || 'brazos', 'manos', 'cabeza'];
}
