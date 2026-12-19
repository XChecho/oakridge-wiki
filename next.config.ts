import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const wikiEnabled = process.env.NEXT_PUBLIC_WIKI !== 'off';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Las rutas de la wiki usan la extensión `.wiki.tsx`: con NEXT_PUBLIC_WIKI=off no se compilan ni se emiten.
  pageExtensions: wikiEnabled ? ['tsx', 'ts', 'wiki.tsx'] : ['tsx', 'ts'],
};

export default config;
