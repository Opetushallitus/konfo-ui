import React, { useMemo } from 'react';
import { Box, Grid, Stack } from '@mui/material';
import Markdown from 'markdown-to-jsx/react';
import { useTranslation } from 'react-i18next';
import OPOLogoFooterFI from '#/src/assets/images/OpetushallitusIcon.svg';
import OPHIconEN from '#/src/assets/images/OPH Logo EN.png';
import OPHIcon from '#/src/assets/images/OPH logo.png';
import OPOLogoFooterEN from '#/src/assets/images/OPO_Logo_Footer_englanti.svg';
import OPOLogoFooterSV from '#/src/assets/images/OPO_Logo_Footer_ruotsi.svg';
import { WithSideMargins } from '#/src/components/WithSideMargins';
import { useContentful } from '#/src/hooks/useContentful';
import { styled, theme } from '#/src/theme';
import { getOne } from '#/src/tools/getOne';
import { getLanguage } from '#/src/tools/localization';
import { ophColors, OphLink, OphTypography } from '@opetushallitus/oph-design-system';
import { ContentfulData, ContentfulLink } from '#/src/types/ContentfulTypes';
import {
  resolveNostot,
  toCompleteNosto,
  toNostoWithTeksti,
} from '#/src/pages/common/contentfulDataUtils';
import { MaterialIcon } from './MaterialIcon';
import { SmartLink } from './SmartLink';
import { WithOphTheme } from './WithOphTheme';

type Linkki = {
  id: string;
  href?: string;
  teksti?: string;
  title?: string;
};

// Ohitetaan viittaukset, joiden linkkiä ei löydy (esim. julkaisematon tai puuttuu kieleltä)
const toLinkit = (data: ContentfulData, linkit?: Array<ContentfulLink>): Array<Linkki> =>
  linkit?.flatMap((linkkiRef: ContentfulLink) => {
    const linkkiData = data.linkki[linkkiRef.id ?? ''];
    return linkkiData
      ? [
          {
            id: linkkiRef.id,
            href: linkkiData.href,
            teksti: linkkiData.teksti,
            title: linkkiData.title,
          },
        ]
      : [];
  }) ?? [];

// Välit paddingeina eikä marginaaleina, jotta taustavärit ulottuvat oikein: yläväli on
// MainContentin alapaddingina ja alaväli footerin omana paddingina (marginaali valuisi
// sisältöpalstan ulkopuolelle, jolloin palstan valkoinen tausta ei ulottuisi alareunaan asti).
const Root = styled('footer')({
  paddingBottom: theme.spacing(12),
  lineHeight: '21px',
  '.MuiLink-root.Mui-focusVisible': {
    outline: '1px solid black',
    outlineOffset: '4px',
  },
});

const Hr = styled('div')({
  backgroundColor: ophColors.white,
  width: '100%',
  border: 'none',
  borderTopWidth: '1px',
  borderTopStyle: 'solid',
  borderTopColor: ophColors.grey200,
  textAlign: 'center',
});

const StyledIcon = styled('img')({
  height: '68px',
  top: '-24px',
  position: 'relative',
  backgroundColor: ophColors.white,
  padding: '0 24px',
});

const StyledOphIcon = styled('img')({
  height: '30px',
  top: '-15px',
  position: 'relative',
  backgroundColor: ophColors.white,
  padding: '0 24px',
});

const StyledMarkdownContainer = styled('div', {
  shouldForwardProp: (prop) => prop !== 'fontSize',
})<{ fontSize?: string }>(({ fontSize }) => ({
  fontSize,
  marginTop: 0,
}));

const StyledMarkdown = ({
  children,
  fontSize = '16px',
  underline = 'hover',
}: {
  children?: string;
  fontSize?: string;
  underline?: string;
}) => {
  const overrides = {
    overrides: {
      a: {
        component: OphLink,
        props: {
          variant: 'body1',
          underline,
          iconVisible: false,
          sx: {
            fontSize,
            [theme.breakpoints.down('sm')]: {
              fontSize,
            },
          },
        },
      },
      p: {
        component: OphTypography,
        props: {
          marginTop: 0,
          marginBottom: theme.spacing(2),
        },
      },
    },
  };

  return (
    <StyledMarkdownContainer fontSize={fontSize}>
      <Markdown options={overrides}>{children}</Markdown>
    </StyledMarkdownContainer>
  );
};

const OpintopolkuFooterLogo = () => {
  switch (getLanguage()) {
    case 'fi':
      return OPOLogoFooterFI;
    case 'en':
      return OPOLogoFooterEN;
    case 'sv':
      return OPOLogoFooterSV;
    default:
      return OPOLogoFooterFI;
  }
};

const OPHFooterLogo = () => (getLanguage() === 'en' ? OPHIconEN : OPHIcon);

const FooterLink = ({ linkki }: { linkki: Linkki }) => {
  return (
    <OphLink
      component={SmartLink}
      href={linkki?.href}
      title={linkki?.title}
      variant="body1"
      underline="hover"
      sx={{ display: 'flex' }}>
      <MaterialIcon icon="keyboard_arrow_right" aria-hidden />
      {linkki?.teksti}
    </OphLink>
  );
};

const LineWithLogo = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box sx={{ paddingX: 1 }}>
      <Hr>{children}</Hr>
    </Box>
  );
};

const useFooterContentfulData = () => {
  const { data, assetUrl } = useContentful();

  const footer = useMemo(() => {
    const { konfoLinkit, kuvaus, ulkoisetPalvelut, lopputekstit } =
      getOne(data.footer) ?? {};

    const nosto = data.nosto[kuvaus?.id ?? ''];
    return {
      kuvaus: nosto ? toNostoWithTeksti(data, assetUrl)(nosto) : undefined,
      konfoLinkit: toLinkit(data, konfoLinkit),
      ulkoisetPalvelut: resolveNostot(data, ulkoisetPalvelut ?? []).map(
        toCompleteNosto(data, assetUrl)
      ),
      lopputekstit,
    };
  }, [data, assetUrl]);

  return { ...footer };
};

export const Footer = () => {
  const { t } = useTranslation();

  const { kuvaus, konfoLinkit, ulkoisetPalvelut, lopputekstit } =
    useFooterContentfulData();

  return (
    <WithOphTheme>
      <Root>
        <LineWithLogo>
          <StyledOphIcon alt="" src={OpintopolkuFooterLogo()} />
        </LineWithLogo>
        <WithSideMargins>
          <nav aria-label={t('footer.valikko')}>
            <Stack
              sx={{
                paddingX: { xs: 6, md: 0 },
              }}>
              <Grid container marginTop={3}>
                <Grid container size={{ xs: 12, md: 7 }}>
                  <Stack>
                    <StyledMarkdown>{kuvaus?.teksti ?? ''}</StyledMarkdown>
                    {kuvaus?.linkit?.map((linkki: Linkki) => (
                      <FooterLink key={linkki.id} linkki={linkki} />
                    ))}
                  </Stack>
                </Grid>
                <Grid
                  size={{ xs: 12, md: 5 }}
                  sx={{
                    paddingLeft: { xs: 0, md: 6 },
                  }}>
                  {konfoLinkit?.map((linkki: Linkki) => (
                    <FooterLink key={linkki.id} linkki={linkki} />
                  ))}
                </Grid>
              </Grid>
              <Grid container spacing={3} marginTop={6} marginBottom={6}>
                {ulkoisetPalvelut.map((nosto) => (
                  <Stack key={nosto.id} sx={{ width: '300px' }}>
                    {nosto.kuvaUrl && (
                      <Box
                        component="img"
                        src={nosto.kuvaUrl}
                        alt=""
                        sx={{
                          height: '100px',
                          objectFit: 'contain',
                          objectPosition: 'left',
                        }}
                      />
                    )}
                    <Stack marginTop={1} sx={{ fontSize: theme.typography.body2 }}>
                      {nosto.teksti && (
                        <StyledMarkdown fontSize="inherit" underline="always">
                          {nosto.teksti ?? ''}
                        </StyledMarkdown>
                      )}
                      {nosto.linkit?.map((linkki: Linkki) => (
                        <OphLink
                          sx={{ fontSize: 'inherit' }}
                          key={linkki.id}
                          iconVisible={false}
                          href={linkki.href}
                          title={linkki.title}
                          underline="always">
                          {linkki.teksti}
                        </OphLink>
                      ))}
                    </Stack>
                  </Stack>
                ))}
              </Grid>
            </Stack>
          </nav>
        </WithSideMargins>
        <LineWithLogo>
          <StyledIcon alt="" src={OPHFooterLogo()} />
        </LineWithLogo>
        <WithSideMargins>
          <Grid
            container
            justifyContent="center"
            sx={{
              paddingX: { xs: 6, md: 0 },
            }}>
            <Grid size={{ xs: 12, md: 8 }}>
              <StyledMarkdown fontSize="14px">{lopputekstit || ''}</StyledMarkdown>
            </Grid>
          </Grid>
        </WithSideMargins>
      </Root>
    </WithOphTheme>
  );
};
