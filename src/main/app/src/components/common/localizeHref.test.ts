import { isExternalHref, localizeHref } from './localizeHref';

test.each([
  // Konfon sivut
  ['/konfo/fi/asdf', 'fi', '/konfo/fi/asdf'],
  ['/konfo/sv/asdf', 'fi', '/konfo/sv/asdf'],
  ['konfo/fi/asdf', 'fi', '/konfo/fi/asdf'],
  ['konfo/fi/asdf', 'sv', '/konfo/fi/asdf'],
  ['asdf/', 'fi', '/konfo/fi/asdf/'],
  ['asdf', 'fi', '/konfo/fi/asdf'],
  ['/fi/asdf', 'sv', '/konfo/fi/asdf'],
  ['fi/asdf', 'fi', '/konfo/fi/asdf'],
  ['/konfo/haku', 'sv', '/konfo/sv/haku'],
  ['/haku?a=b#c', 'fi', '/konfo/fi/haku?a=b#c'],
  ['/konfo', 'fi', '/konfo/fi/'],
  ['/konfo/fi', 'sv', '/konfo/fi'],
  ['/fishing', 'fi', '/konfo/fi/fishing'],
  ['/konfot', 'fi', '/konfo/fi/konfot'],
  // Etusivu
  ['/', 'sv', '/sv'],
  ['/fi', 'sv', '/fi'],
  ['/en/', 'fi', '/en'],
  ['/?a=b', 'fi', '/fi?a=b'],
  // Absoluuttiset Konfo-osoitteet
  ['https://opintopolku.fi/konfo/fi/asdf', 'fi', '/konfo/fi/asdf'],
  ['https://www.opintopolku.fi/konfo/fi/asdf?a=1#b', 'fi', '/konfo/fi/asdf?a=1#b'],
  ['https://studieinfo.fi/konfo/sv/asdf', 'fi', '/konfo/sv/asdf'],
  ['https://studyinfo.fi/konfo', 'fi', '/konfo/en/'],
  ['https://opintopolku.fi', 'sv', '/fi'],
  ['https://opintopolku.fi/', 'en', '/fi'],
  ['https://www.studieinfo.fi/', 'fi', '/sv'],
  ['https://studyinfo.fi/?a=1', 'fi', '/en?a=1'],
  ['https://opintopolku.fi/sv/', 'fi', '/sv'],
  ['https://opintopolku.fi/en', 'fi', '/en'],
  // Muut osoitteet
  ['https://opintopolku.fi/asdf', 'fi', 'https://opintopolku.fi/asdf'],
  ['https://opintopolku.fi/fi/asdf', 'fi', 'https://opintopolku.fi/fi/asdf'],
  [
    'https://virkailija.opintopolku.fi/konfo/fi/asdf',
    'fi',
    'https://virkailija.opintopolku.fi/konfo/fi/asdf',
  ],
  [
    'https://oph.fi/fi/asdf?ref=opintopolku.fi/konfo',
    'fi',
    'https://oph.fi/fi/asdf?ref=opintopolku.fi/konfo',
  ],
  ['//example.com/asdf', 'fi', '//example.com/asdf'],
  ['mailto:kirjaamo@oph.fi', 'fi', 'mailto:kirjaamo@oph.fi'],
  ['tel:+358295331000', 'fi', 'tel:+358295331000'],
  ['#asdf', 'fi', '#asdf'],
  ['', 'fi', ''],
])('localizeHref(%s, %s) => %s', (input: string, lng: string, output: string) => {
  expect(localizeHref(input, lng)).toEqual(output);
});

test.each([
  ['https://oph.fi/fi/asdf', true],
  ['http://example.com', true],
  ['//example.com/asdf', true],
  ['https://virkailija.opintopolku.fi/konfo/fi/asdf', true],
  ['https://opintopolku.fi/konfo/fi/sivu/asdf', false],
  ['https://www.studieinfo.fi/', false],
  ['https://studyinfo.fi/en', false],
  ['/konfo/fi/haku', false],
  ['haku', false],
  ['#asdf', false],
  ['mailto:foo@example.com', false],
  ['', false],
  [undefined, false],
])('isExternalHref(%s) => %s', (input: string | undefined, output: boolean) => {
  expect(isExternalHref(input)).toEqual(output);
});
