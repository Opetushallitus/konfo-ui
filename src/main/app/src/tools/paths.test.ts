import { describe, expect, test } from 'vitest';

import { getPageFromPathname } from './paths';

describe('getPageFromPathname', () => {
  test.each(['/', '/fi', '/sv/', '/en'])('etusivu %s => ""', (pathname) => {
    expect(getPageFromPathname(pathname)).toBe('');
  });

  test.each([
    ['/konfo/fi', ''],
    ['/konfo/fi/', ''],
    ['/konfo/fi/haku', 'haku'],
    ['/konfo/sv/koulutus/1.2.3', 'koulutus'],
  ])('konfon sivu %s => "%s"', (pathname, page) => {
    expect(getPageFromPathname(pathname)).toBe(page);
  });

  test.each(['/fi/abc', '/foo/bar', '/fin', '/fi/haku'])(
    'muu polku %s => undefined',
    (pathname) => {
      expect(getPageFromPathname(pathname)).toBeUndefined();
    }
  );
});
