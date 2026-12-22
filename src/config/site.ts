/**
 * Configuración de la landing. Todo lo que se publica de cara al exterior se decide aquí.
 * Regla: nada de spoilers ni de contenido marcado como «propuesta».
 */
export interface ExternalLink {
  label: string;
  href: string;
  /** Texto para lectores de pantalla; por defecto `label`. */
  description?: string;
}

export const site = {
  name: 'Copper Hill',
  /** Título del juego (definido 2026-12-22; «Proyecto A» es el nombre de código). */
  tagline: 'Patrulla de día. Vive de noche. Una ciudad que respira y no se detiene.',
  description:
    'RPG policial 2D en pixel art con el ritmo de un simulador de vida: patrullas, radio, papeleo real y una vida fuera de servicio en la ciudad de Oakridge. En desarrollo con Godot 4.',
  status: 'En desarrollo',
  engine: 'Godot 4',
  /** URL pública del sitio (para Open Graph). Opcional: `NEXT_PUBLIC_SITE_URL`. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? '',
  /**
   * Canales externos (itch.io, Steam, Discord, X, YouTube…). Vacío = la sección no se muestra.
   * Añadir aquí cuando existan; no se recolectan datos en este sitio.
   */
  links: [] as ExternalLink[],
  /** N.º del directorio maestro de los personajes que se muestran en la landing (con arte, sin spoilers). */
  featuredCharacters: ['01', '02', '03', '04', '13'],
  /** Facciones visibles en la landing. Las demás aparecen como «expediente restringido». */
  publicFactions: ['pis', 'sin', 'ter', 'cue'],
} as const;
