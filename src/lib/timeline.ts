export interface YearSpan {
  from: number;
  to: number;
}

/**
 * Interpreta las etiquetas de año de los arcos de personaje: «A1», «A2–3», «A1 Otoño», «A2+».
 * Devuelve `null` si no hay año (p. ej. «Prólogo»).
 */
export function parseArcYears(label: string): YearSpan | null {
  const m = label.match(/A(\d)(?:\s*[–-]\s*(\d))?(\+)?/);
  if (!m?.[1]) return null;
  const from = Number(m[1]);
  const to = m[2] ? Number(m[2]) : m[3] ? 5 : from;
  return { from, to: Math.max(from, Math.min(5, to)) };
}

/** Año de inicio de una historia a partir de «Primavera A1». */
export function storyYear(ini: string): number | null {
  const m = ini.match(/A(\d)/);
  return m?.[1] ? Number(m[1]) : null;
}

/** Posición (0–100 %) de un valor del eje 1…6 (inicio del año 1 → fin del año 5). */
export function axisPercent(v: number): number {
  return Math.max(0, Math.min(100, ((v - 1) / 5) * 100));
}
