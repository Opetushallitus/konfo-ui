import { Box, Paper } from '@mui/material';
import { ophColors, OphTypography } from '@opetushallitus/oph-design-system';

import { LandingpageSection } from '../common/LandingpageSection';
import { OsioWithSingleNosto } from './useTutuLaskeutumissivuData';
import Markdown from 'markdown-to-jsx/react';
import { styled, theme } from '#/src/theme';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { SmartLink } from '#/src/components/common/SmartLink';
import { Heading } from '#/src/components/Heading';
import { LINK_PAPER_SX, PAPER_LINK_CLASS } from '../common/utils';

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

const StyledLinkButton = styled(SmartLink)({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1),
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

const NostoOtsikko = styled(Heading)({
  color: 'inherit',
});

export const TutuPalveluopasLinkBox = ({ osio }: { osio: OsioWithSingleNosto }) => {
  const { nosto } = osio;

  const nostoLinkki = nosto?.linkit?.[0];

  return nosto && nostoLinkki ? (
    <LandingpageSection otsikko={osio.otsikko}>
      <Nosto>
        {nosto.kuvaUrl && <NostoKuva component="img" src={nosto.kuvaUrl} alt="" />}
        <NostoTextContainer>
          {nosto.tyyppi && <NostoTyyppi>{nosto.tyyppi}</NostoTyyppi>}
          {nosto.otsikko && <NostoOtsikko variant="h3">{nosto.otsikko}</NostoOtsikko>}
          {nosto.teksti && <StyledMarkdown>{nosto.teksti}</StyledMarkdown>}
          {/* Linkin ::after-elementti venytetään koko laatikon kokoiseksi (LINK_PAPER_SX),
            jolloin koko laatikko on klikattava. */}
          <StyledLinkButton
            sx={{ color: ophColors.cyan1 }}
            className={PAPER_LINK_CLASS}
            href={nostoLinkki.href}
            title={nostoLinkki.title}>
            <OphTypography component="span" variant="body1" color="inherit">
              {nostoLinkki.teksti}
            </OphTypography>
            <MaterialIcon
              icon="arrow_forward"
              aria-hidden
              sx={{ fontSize: 20, paddingTop: '3px' }}
            />
          </StyledLinkButton>
        </NostoTextContainer>
      </Nosto>
    </LandingpageSection>
  ) : null;
};
