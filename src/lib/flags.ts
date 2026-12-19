/** `NEXT_PUBLIC_WIKI=off` genera un build público solo con la landing. */
export const WIKI_ENABLED = process.env.NEXT_PUBLIC_WIKI !== 'off';
