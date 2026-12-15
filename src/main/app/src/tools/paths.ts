// Opintopolun etusivu on kielipolun juuressa (esim. /fi) ja Konfon sivut konfo-polun alla
// (esim. /konfo/fi/haku).
export const KONFO_BASE_PATH = '/konfo';

const withStartingSlash = (str: string) => (str.startsWith('/') ? str : '/' + str);

export const etusivuPath = (lng: string) => `/${lng}`;

// konfoPath('fi', '/haku?a=b') => '/konfo/fi/haku?a=b'
export const konfoPath = (lng: string, path = '') =>
  `${KONFO_BASE_PATH}/${lng}${path ? withStartingSlash(path) : ''}`;

// Kieli polussa joko juuressa (/fi) tai konfo-polun jälkeen (/konfo/fi/haku)
const LANGUAGE_IN_PATH_RE = /^(\/konfo)?\/(fi|sv|en)(?=\/|$)/;

export const getLanguageFromPathname = (pathname: string) =>
  LANGUAGE_IN_PATH_RE.exec(pathname)?.[2];

// replaceLanguageInPathname('/konfo/fi/haku', 'sv') => '/konfo/sv/haku'
export const replaceLanguageInPathname = (pathname: string, lng: string) =>
  pathname.replace(LANGUAGE_IN_PATH_RE, `$1/${lng}`);

// removeLanguageFromPathname('/konfo/fi/haku') => '/konfo/haku'
export const removeLanguageFromPathname = (pathname: string) =>
  pathname.replace(LANGUAGE_IN_PATH_RE, '$1');

// Opintopolun etusivu: /, /fi, /sv tai /en (valinnaisella loppukauttaviivalla)
const ETUSIVU_PATH_RE = /^\/((fi|sv|en)\/?)?$/;

export const isEtusivuPathname = (pathname: string) => ETUSIVU_PATH_RE.test(pathname);

// Konfon sivu kielen jälkeen, esim. '/konfo/fi/haku/abc' => 'haku'. Etusivuilla ''.
// Muille poluille (esim. NotFound-sivu /fi/abc) undefined.
export const getPageFromPathname = (pathname: string): string | undefined => {
  if (isEtusivuPathname(pathname)) {
    return '';
  }
  const [, maybeKonfo, , page] = pathname.split('/');
  return `/${maybeKonfo}` === KONFO_BASE_PATH ? (page ?? '') : undefined;
};
