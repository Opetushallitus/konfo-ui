import { ComponentType, RefObject } from 'react';

import { Link, Typography } from '@mui/material';
import Markdown from 'markdown-to-jsx/react';

import { EmbeddedPistelaskuri } from '#/src/components/laskuri/EmbeddedPistelaskuri';
import { ImageComponent } from '#/src/components/sivu/ImageComponent';
import { useContentful } from '#/src/hooks/useContentful';
import { styled } from '#/src/theme';

import { Accordion, Summary } from './Accordion';
import { LinkOrYoutube } from './LinkOrYoutube';
import { EmbeddedHakutulosBox } from '../haku/EmbeddedHakutulosBox';

const isBlank = (str?: string) => {
  return !str || /^\s*$/.test(str);
};

const StyledMarkdown = styled(Markdown)({
  [`.MuiLink-root.Mui-focusVisible`]: {
    outline: '1px solid black',
    outlineOffset: '4px',
  },
});

// Markdownissa tällainen:
// <sivu slug="sivun-url-tunniste">Kuvaava linkin teksti</sivu>
// Children-attribuuttiin näyttää tulevan aina taulukko, jossa elementin string, eli tässä
// esimerkissä children olisi ["Kuvaava linkin teksti"]
const SivuLink = ({ slug, children }: { slug: string; children: [string] | [] }) => {
  const { data, forwardTo } = useContentful();
  const { sivu } = data;

  return sivu[slug] ? (
    <Link href={forwardTo(slug)} underline="always">
      {isBlank(children?.[0]) ? sivu[slug].name : children}
    </Link>
  ) : null;
};

const Empty = () => null;

export type SisaltoBaseProps = {
  content?: string;
  excludeMedia?: boolean;
  rootRef?: RefObject<HTMLDivElement | null>;
};

// Markdown-sisällön renderöinti ilman upotettuja UKK-listoja. Erillään Sisalto-komponentista,
// jotta UseinKysytytKysymykset voi käyttää tätä ilman syklistä importtia.
export const SisaltoBase = ({
  content,
  excludeMedia = false,
  rootRef,
  ukkListComponent = Empty,
}: SisaltoBaseProps & {
  ukkListComponent?: ComponentType<{ ukk_osio_id?: string }>;
}) => {
  return content ? (
    <StyledMarkdown
      options={{
        overrides: {
          img: {
            component: excludeMedia ? Empty : ImageComponent,
          },
          h1: {
            component: Typography,
            props: {
              variant: 'h1',
              gutterBottom: true,
            },
          },
          h2: {
            component: Typography,
            props: {
              variant: 'h2',
              gutterBottom: true,
            },
          },
          h3: {
            component: Typography,
            props: {
              variant: 'h3',
              gutterBottom: true,
            },
          },
          h4: {
            component: Typography,
            props: {
              variant: 'h4',
              gutterBottom: true,
            },
          },
          p: {
            component: Typography,
            props: {
              variant: 'body1',
              component: 'div',
              paragraph: true,
            },
          },
          a: {
            component: excludeMedia ? Empty : LinkOrYoutube,
          },
          details: {
            component: excludeMedia ? Empty : Accordion,
          },
          summary: {
            component: excludeMedia ? Empty : Summary,
          },
          sivu: {
            component: SivuLink,
          },
          pistelaskuri: {
            component: EmbeddedPistelaskuri,
            props: {
              rootRef: rootRef,
            },
          },
          koulutushaku: {
            component: EmbeddedHakutulosBox,
          },
          'ukk-list': {
            component: ukkListComponent,
          },
        },
      }}>
      {content}
    </StyledMarkdown>
  ) : null;
};
