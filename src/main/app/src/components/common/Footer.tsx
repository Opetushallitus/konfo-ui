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
import { NostoType } from '#/src/pages/common/types';
import { resolveNostot, toCompleteNosto } from '#/src/pages/common/contentfulDataUtils';
import React from 'react';
import { MaterialIcon } from './MaterialIcon';
import { SmartLink } from './SmartLink';

type Linkki = {
  id: string;
  href?: string;
  teksti?: string;
};

const toLinkit = (
  data: ContentfulData,
  linkit?: Array<ContentfulLink>
): Array<Linkki> => {
  return (
    linkit?.map((linkkiRef: ContentfulLink) => {
      const linkkiData = data.linkki[linkkiRef.id ?? ''];
      return {
        id: linkkiRef.id,
        href: linkkiData?.href,
        teksti: linkkiData?.teksti,
      };
    }) ?? []
  );
};

const toSingleNosto = (
  data: ContentfulData,
  id?: string,
  contentfulData?: ContentfulData
): NostoType => {
  const nosto = contentfulData?.nosto[id ?? ''];
  return {
    id: nosto?.id ?? '',
    otsikko: nosto?.otsikko ?? '',
    teksti: nosto?.teksti,
    tyyppi: nosto?.tyyppi,
    linkit: nosto ? toLinkit(data, nosto.linkit) : [],
  };
};

const toFooterContentData = (
  data: ContentfulData,
  assetUrl: (url?: string) => string | undefined
): {
  kuvaus: NostoType;
  konfoLinkit: Array<Linkki>;
  ulkoisetPalvelut: Array<NostoType>;
  lopputekstit?: string;
} => {
  // Footereita on vain yksi
  const { konfoLinkit, kuvaus, ulkoisetPalvelut, lopputekstit } =
    getOne(data.footer) ?? {};

  return {
    kuvaus: toSingleNosto(data, kuvaus?.id, data),
    konfoLinkit: toLinkit(data, konfoLinkit),
    ulkoisetPalvelut: resolveNostot(data, ulkoisetPalvelut ?? []).map(
      toCompleteNosto(data, assetUrl)
    ),
    lopputekstit,
  };
};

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

const StyledMarkdownContainer = styled('div')<{ fontSize?: string }>(({ fontSize }) => ({
  fontSize,
  marginTop: 0,
}));

const StyledMarkdown = ({
  children,
  fontSize = '16px',
  underline = 'hover',
}: {
  children?: string | undefined;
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
          marginBottom: '16px',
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
      variant="body1"
      underline="hover"
      sx={{ display: 'flex' }}>
      <MaterialIcon icon="keyboard_arrow_right" aria-hidden sx={{ height: '1lh' }} />
      {linkki?.teksti}
    </OphLink>
  );
};

const LineWithLogo = ({ children }: { children: React.ReactNode }) => {
  return (
    <Grid container size={{ xs: 12 }} sx={{ padding: '0 32px' }}>
      <Hr>{children}</Hr>
    </Grid>
  );
};

export const Footer = () => {
  const { t } = useTranslation();
  const { data, assetUrl } = useContentful();

  const { kuvaus, konfoLinkit, ulkoisetPalvelut, lopputekstit } = toFooterContentData(
    data,
    assetUrl
  );

  return (
    <Root>
      <LineWithLogo>
        <StyledOphIcon alt="" src={OpintopolkuFooterLogo()} />
      </LineWithLogo>
      <WithSideMargins>
        <nav aria-label={t('footer.valikko')}>
          <Stack
            sx={{
              [theme.breakpoints.down('md')]: {
                padding: '0 48px',
              },
            }}>
            <Grid container marginTop={3}>
              <Grid container size={{ xs: 12, md: 7 }}>
                <Stack>
                  <StyledMarkdown>{kuvaus.teksti ?? ''}</StyledMarkdown>
                  {kuvaus?.linkit?.map((linkki: Linkki) => (
                    <FooterLink key={linkki.id} linkki={linkki} />
                  ))}
                </Stack>
              </Grid>
              <Grid
                size={{ xs: 12, md: 3 }}
                sx={{
                  paddingLeft: 6,
                  [theme.breakpoints.down('md')]: {
                    paddingLeft: 0,
                  },
                }}>
                {konfoLinkit?.map((linkki: Linkki) => (
                  <FooterLink key={linkki.id} linkki={linkki} />
                ))}
              </Grid>
            </Grid>
            <Grid container spacing={3} marginTop={6} marginBottom={6}>
              {ulkoisetPalvelut.map((nosto) => (
                <Stack key={nosto.id} sx={{ width: '300px' }}>
                  <Box
                    component="img"
                    src={nosto.kuvaUrl}
                    sx={{
                      height: '100px',
                      objectFit: 'contain',
                      objectPosition: 'left',
                    }}
                  />
                  <Stack marginTop={1} fontSize={'14px'}>
                    {nosto.teksti && (
                      <StyledMarkdown fontSize="14px" underline="always">
                        {nosto.teksti ?? ''}
                      </StyledMarkdown>
                    )}
                    {nosto.linkit?.map((linkki: Linkki) => (
                      <OphLink
                        sx={{ fontSize: '14px' }}
                        key={linkki.id}
                        iconVisible={false}
                        href={linkki.href}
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
            [theme.breakpoints.down('md')]: {
              padding: '0 48px',
            },
          }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <StyledMarkdown fontSize="14px">{lopputekstit || ''}</StyledMarkdown>
          </Grid>
        </Grid>
      </WithSideMargins>
    </Root>
  );
};
