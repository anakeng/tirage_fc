import { DEFAULT_PROMO_ID, PROMOS } from './promos.js';

const PROMO_PARAMETERS = ['promo', 'code', 'id', 'ref'];

export function getPromoFromUrl(href) {
  const defaultPromo = { id: DEFAULT_PROMO_ID, ...PROMOS[DEFAULT_PROMO_ID] };
  if (!href) return defaultPromo;

  let url;
  try {
    url = new URL(href, 'http://localhost/');
  } catch {
    return defaultPromo;
  }

  const hash = url.hash.slice(1);
  const hashParameters = new URLSearchParams(hash.replace(/^\?/, ''));
  const candidates = [
    ...PROMO_PARAMETERS.map((name) => url.searchParams.get(name)),
    ...PROMO_PARAMETERS.map((name) => hashParameters.get(name)),
    ...url.pathname.split('/').filter(Boolean),
    hash,
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;
    const normalized = candidate.trim().toLowerCase();
    const id = Object.keys(PROMOS).find((key) =>
      key.toLowerCase() === normalized || PROMOS[key].code.toLowerCase() === normalized,
    );
    if (id) return { id, ...PROMOS[id] };
  }

  return defaultPromo;
}
