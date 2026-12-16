export type Locale = 'en' | 'sn';

export const ROUTES = {
  home: { en: '/', sn: '/sn/' },
  services: { en: '/services', sn: '/sn/services' },
  gallery: { en: '/gallery', sn: '/sn/gallery' },
  howItWorks: { en: '/how-it-works', sn: '/sn/how-it-works' },
  about: { en: '/about', sn: '/sn/about' },
  forBusinesses: { en: '/for-businesses', sn: '/sn/for-businesses' },
  delivery: { en: '/delivery-and-collection', sn: '/sn/delivery-and-collection' },
  faq: { en: '/faq', sn: '/sn/faq' },
  contact: { en: '/contact', sn: '/sn/contact' },
  quote: { en: '/quote', sn: '/sn/quote' },
  privacy: { en: '/privacy', sn: '/sn/privacy' },
  terms: { en: '/terms', sn: '/sn/terms' },
} as const;

export type RouteKey = keyof typeof ROUTES;

export function getRoute(key: RouteKey, locale: Locale): string {
  return ROUTES[key][locale];
}

export function getAlternateRoute(currentPath: string, targetLocale: Locale): string {
  const normalized = currentPath.length > 1 && currentPath.endsWith('/')
    ? currentPath.slice(0, -1)
    : currentPath;

  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    const enPath = ROUTES[key].en === '/' ? '/' : ROUTES[key].en.replace(/\/$/, '');
    const snPath = ROUTES[key].sn === '/sn/' ? '/sn' : ROUTES[key].sn.replace(/\/$/, '');
    if (normalized === enPath || normalized === snPath || currentPath === ROUTES[key].sn) {
      return ROUTES[key][targetLocale];
    }
  }
  return targetLocale === 'sn' ? '/sn/' : '/';
}

export function detectLocaleFromPath(pathname: string): Locale {
  return pathname === '/sn' || pathname.startsWith('/sn/') ? 'sn' : 'en';
}
