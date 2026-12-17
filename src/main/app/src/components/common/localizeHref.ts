import { etusivuPath, KONFO_BASE_PATH } from '#/src/tools/paths';

const withStartingSlash = (str: string) => (str.startsWith('/') ? str : '/' + str);

// Opintopolun kieliversioiden domainit ja niiden kielet
const KONFO_HOSTNAME_LANGUAGES: Record<string, string> = {
  'opintopolku.fi': 'fi',
  'studieinfo.fi': 'sv',
  'studyinfo.fi': 'en',
};

const parseAbsoluteUrl = (href: string) => {
  try {
    return new URL(href);
  } catch {
    return undefined;
  }
};

const KONFO_PREFIX_RE = /^\/konfo(?=[/?#]|$)/;
const LANGUAGE_PREFIX_RE = /^\/(fi|sv|en)(?=[/?#]|$)/;

// Domainin juuri, valinnaisesti kielellä (esim. https://studieinfo.fi/ tai https://opintopolku.fi/sv/)
const ROOT_PATH_REGEX = /^\/(?:(fi|sv|en)\/?)?$/;

// Muuttaa sovelluksen sisäisen polun lokalisoiduksi:
// - etusivu: '/' tai '/fi' => '/fi'
// - konfon sivut: 'haku', '/fi/haku', '/konfo/haku' => '/konfo/fi/haku'
const localizePath = (href: string, lng: string) => {
  const path = withStartingSlash(href);
  const isKonfoPath = KONFO_PREFIX_RE.test(path);
  const pathWithoutKonfo = withStartingSlash(path.replace(KONFO_PREFIX_RE, ''));
  const languageMatch = LANGUAGE_PREFIX_RE.exec(pathWithoutKonfo);
  const pathLng = languageMatch?.[1] ?? lng;
  const rest = pathWithoutKonfo.slice(languageMatch?.[0].length ?? 0);

  // Etusivulla polkua ei ole kielen jälkeen (vain mahdollinen kauttaviiva, query ja hash)
  if (!isKonfoPath && /^\/?([?#].*)?$/.test(rest)) {
    return `${etusivuPath(pathLng)}${rest.replace(/^\//, '')}`;
  }
  return `${KONFO_BASE_PATH}/${pathLng}${rest}`;
};

// Palauttaa absoluuttista Konfo-osoitetta vastaavan sovelluksen sisäisen polun tai undefined,
// jos osoite ei ole Konfoon.
const toKonfoPath = (href: string) => {
  const url = parseAbsoluteUrl(href);
  if (!url) {
    return undefined;
  }
  const hostname = url.hostname.toLowerCase().replace(/^www\./, '');
  const hostnameLanguage = KONFO_HOSTNAME_LANGUAGES[hostname];
  if (
    !hostnameLanguage ||
    !(KONFO_PREFIX_RE.test(url.pathname) || ROOT_PATH_REGEX.test(url.pathname))
  ) {
    return undefined;
  }
  return localizePath(`${url.pathname}${url.search}${url.hash}`, hostnameLanguage);
};

// Onko linkki absoluuttinen osoite Konfoon (esim. https://opintopolku.fi/konfo/fi/sivu/foo
// tai https://studieinfo.fi/)
export const isAbsoluteKonfoUrl = (href: string | undefined | null) =>
  Boolean(href && toKonfoPath(href));

const ABSOLUTE_URL_RE = /^(https?:)?\/\//i;
const URI_SCHEME_RE = /^[a-z][a-z0-9+.-]*:/i;

// Osoittaako linkki Konfon ulkopuolelle, eli onko se absoluuttinen http(s)-osoite,
// jota localizeHref ei muuta sovelluksen sisäiseksi poluksi
export const isExternalHref = (href: string | undefined | null) =>
  Boolean(href && ABSOLUTE_URL_RE.test(href) && !toKonfoPath(href));

export const localizeHref = (href: string | undefined | null, lng: string) => {
  if (!href || href === '') {
    return '';
  }
  // Absoluuttiset Konfo-linkit muutetaan suhteellisiksi, jotta ne avautuvat sovelluksen sisällä
  const konfoPath = toKonfoPath(href);
  if (konfoPath) {
    return konfoPath;
  }
  // Jos linkissä on protokolla (https:, mailto:, tel: jne.) tai se on protokollarelatiivinen
  // (//host/polku) tai pelkkä ankkuri, ei muuteta linkkiä
  if (URI_SCHEME_RE.test(href) || ABSOLUTE_URL_RE.test(href) || href.startsWith('#')) {
    return href;
  }
  return localizePath(href, lng);
};
