const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Prefija el `basePath` para recursos de `public/` usados en `<img>`. */
export function asset(p: string): string {
  return `${BASE}${p}`;
}
