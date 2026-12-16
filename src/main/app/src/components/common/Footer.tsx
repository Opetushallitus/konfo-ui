import { Box, Grid, Stack, Typography } from '@mui/material';
import Markdown from 'markdown-to-jsx/react';
import { useTranslation } from 'react-i18next';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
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
import { ophColors, OphLink } from '@opetushallitus/oph-design-system';
import { ContentfulData, ContentfulLink } from '#/src/types/ContentfulTypes';
import { NostoType } from '#/src/pages/common/types';
import { resolveNostot, toCompleteNosto } from '#/src/pages/common/contentfulDataUtils';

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
  overflow: 'visible',
  padding: '0',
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

const StyledMarkdown = styled(Markdown)({
  fontSize: '14px',
});

const overrides = {
  overrides: {
    a: {
      component: OphLink,
      props: {
        variant: 'body1',
        underline: 'always',
        iconVisible: false,
        fontSize: '14px',
      },
    },
  },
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

type Linkki = {
  id: string;
  href?: string;
  teksti?: string;
};

const FooterLink = ({ linkki }: { linkki: Linkki }) => {
  return (
    <OphLink
      href={linkki?.href}
      variant="body1"
      underline="hover"
      sx={{ display: 'flex' }}>
      <KeyboardArrowRightIcon aria-hidden />
      {linkki?.teksti}
    </OphLink>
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
      <Grid container size={{ xs: 12 }} sx={{ padding: '0 32px' }}>
        <Hr>
          <StyledOphIcon alt="" src={OpintopolkuFooterLogo()} />
        </Hr>
      </Grid>
      <nav aria-label={t('footer.valikko')}>
        <WithSideMargins>
          <Grid
            container
            sx={{
              [theme.breakpoints.down('md')]: {
                padding: '0 48px',
              },
            }}>
            <Grid container justifyContent={'space-between'} marginTop={3}>
              <Grid container size={{ xs: 12, md: 7 }}>
                <Typography marginBottom={2}>{kuvaus.teksti ?? ''}</Typography>
                {kuvaus?.linkit?.map((linkki) => (
                  <FooterLink key={linkki.id} linkki={linkki} />
                ))}
              </Grid>
              <Grid
                size={{ xs: 12, md: 4 }}
                sx={{
                  marginBottom: 6,
                  [theme.breakpoints.down('md')]: {
                    marginBottom: 0,
                  },
                }}>
                {konfoLinkit?.map((linkki) => (
                  <FooterLink key={linkki.id} linkki={linkki} />
                ))}
              </Grid>
            </Grid>
            <Grid
              container
              columnSpacing={4}
              rowSpacing={2}
              marginTop={5}
              marginBottom={8}
              sx={{
                [theme.breakpoints.down('sm')]: {
                  justifyContent: 'center',
                  flexDirection: 'column',
                },
              }}>
              {ulkoisetPalvelut.map((nosto) => {
                return (
                  <Stack
                    key={nosto.id}
                    sx={{
                      maxWidth: '25%',
                      [theme.breakpoints.down('md')]: {
                        maxWidth: '40%',
                      },
                      [theme.breakpoints.down('sm')]: {
                        maxWidth: '70%',
                      },
                    }}>
                    <Box
                      component="img"
                      src={nosto.kuvaUrl}
                      sx={{
                        maxWidth: '70%',
                        maxHeight: '60%',
                        objectFit: 'contain',
                        objectPosition: 'top left',
                      }}
                    />
                    <Stack marginTop={1}>
                      {nosto.teksti && (
                        <StyledMarkdown options={overrides}>
                          {nosto.teksti ?? ''}
                        </StyledMarkdown>
                      )}
                      {nosto.linkit?.map((linkki: Linkki) => {
                        return (
                          <OphLink
                            sx={{ fontSize: '14px' }}
                            key={linkki.id}
                            iconVisible={false}
                            href={linkki.href}
                            underline="always">
                            {linkki.teksti}
                          </OphLink>
                        );
                      })}
                    </Stack>
                  </Stack>
                );
              })}
            </Grid>
          </Grid>
        </WithSideMargins>
      </nav>
      <Grid size={{ xs: 12 }} sx={{ padding: '0 32px' }}>
        <Hr>
          <StyledIcon alt="" src={OPHFooterLogo()} />
        </Hr>
      </Grid>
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
            <Typography fontSize={'14px'}>{lopputekstit || ''}</Typography>
          </Grid>
        </Grid>
      </WithSideMargins>
    </Root>
  );
};
