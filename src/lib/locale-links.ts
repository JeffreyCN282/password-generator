/**
 * The English home is served at `/en` (the proxy redirects the legacy root `/` to it).
 */
export function homeHref(locale: string): string {
  return locale === 'en' ? '/en' : `/${locale}`;
}

/** URL for the same page in another locale, used by the language switcher. */
export function localizedPath(pathname: string, nextLocale: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return homeHref(nextLocale);
  if (segments.length === 1 && nextLocale === 'en') return '/en';
  segments[0] = nextLocale;
  return `/${segments.join('/')}`;
}
