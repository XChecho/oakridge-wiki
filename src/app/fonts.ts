import { Anton } from 'next/font/google';

/** Tipografía de titulares de la landing (se descarga en build y se sirve desde el propio sitio). */
export const display = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
