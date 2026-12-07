import { Box, Paper } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { ophColors, OphLink, OphTypography } from '@opetushallitus/oph-design-system';

import { PageSectionHeading } from '#/src/components/PageSectionHeading';
import { OsioWithSingleNosto } from './useTutuLaskeutumissivuData';
import { useId } from 'react';
import Markdown from 'markdown-to-jsx/react';
import { styled, theme } from '#/src/theme';
import { useTranslation } from 'react-i18next';
import { SmartLink } from '#/src/components/common/SmartLink';
import { LINK_PAPER_SX } from '../common/utils';

const StyledMarkdown = styled(Markdown)({
  marginTop: theme.spacing(1),
  lineHeight: 1.4,
  fontSize: 16,
  '& p': {
    margin: 0,
  },
  '& ul': {
    marginTop: theme.spacing(1),
    paddingLeft: theme.spacing(2),
  },
  '& li': {
    paddingLeft: theme.spacing(0.5),
  },
  '& li::marker': {
    fontSize: 10,
  },
});

const StyledButtonLikeBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  color: ophColors.cyan1,
  backgroundColor: ophColors.white,
  padding: '6px 16px',
  border: '2px solid transparent',
  borderRadius: 4,
});

const Nosto = styled(Paper)({
  backgroundColor: ophColors.cyan1,
  color: ophColors.white,
  padding: theme.spacing(2.5),
  flexWrap: 'wrap',
  ...LINK_PAPER_SX,
  flexDirection: 'row',
  gap: theme.spacing(2.5),
});

const NostoKuva = styled(Box)({
  minWidth: 'calc(min(300px, 100%))',
  flex: 1,
  objectFit: 'cover',
}) as typeof Box; // https://mui.com/material-ui/guides/typescript/#complications-with-the-component-prop

const NostoTextContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'start',
  color: ophColors.white,
  flex: 2,
  minWidth: '50%',
  gap: theme.spacing(2),
});

const NostoTyyppi = styled(OphTypography)({
  fontSize: 12,
  color: 'inherit',
  textTransform: 'uppercase',
  fontWeight: 700,
  letterSpacing: 1,
  marginBottom: 1,
});

const NostoOtsikko = styled(OphTypography)({
  color: 'inherit',
});

const StyledOphLink = styled(OphLink)({
  display: 'block',
  '&:hover': {
    textDecoration: 'none',
  },
  '&:focus-visible': {
    textDecoration: 'none',
    outlineOffset: 2,
    outline: `2px solid ${ophColors.black}`,
  },
});

export const TutuPalveluopasLinkBox = ({ osio }: { osio: OsioWithSingleNosto }) => {
  const { t } = useTranslation();
  const { nosto } = osio;
  const headingId = useId();
  const href = nosto?.linkit?.[0].href;

  return (
    <Box component="section" sx={{ marginTop: 6 }}>
      <PageSectionHeading component="h2" id={headingId}>
        {osio.otsikko}
      </PageSectionHeading>
      {nosto && href ? (
        // Koko laatikko toimii linkkinä ja klikattavana elementtinä, ei pelkästään StyledButton
        <StyledOphLink component={SmartLink} href={href} aria-labelledby={headingId}>
          <Nosto>
            {nosto.kuvaUrl && <NostoKuva component="img" src={nosto.kuvaUrl} alt="" />}
            <NostoTextContainer>
              {nosto.tyyppi && <NostoTyyppi>{nosto.tyyppi}</NostoTyyppi>}
              {nosto.otsikko && (
                <NostoOtsikko component="h3" variant="h3">
                  {nosto.otsikko}
                </NostoOtsikko>
              )}
              {nosto.teksti && <StyledMarkdown>{nosto.teksti}</StyledMarkdown>}
              <StyledButtonLikeBox>
                <OphTypography variant="body1" color="inherit">
                  {t('tutu-laskeutumissivu.aloita-selvitys')}
                </OphTypography>
                <ArrowForward sx={{ marginLeft: theme.spacing(1), fontSize: 18 }} />
              </StyledButtonLikeBox>
            </NostoTextContainer>
          </Nosto>
        </StyledOphLink>
      ) : null}
    </Box>
  );
};
