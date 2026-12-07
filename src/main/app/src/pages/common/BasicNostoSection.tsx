import { Box, Paper } from '@mui/material';
import { ophColors, OphTypography } from '@opetushallitus/oph-design-system';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { SivuSection } from './SivuSection';
import { PaperHeading } from './PaperHeading';
import { NostoHeadingDomainLink } from './NostoHeadingDomainLink';
import { LINK_PAPER_SX } from './utils';
import { NostoType, SivuOsio } from './types';

type BasicNostoProps = {
  withArrowIcon?: boolean;
  bodyFontSize?: string;
};

const BasicNosto = ({
  nosto,
  withArrowIcon = true,
  bodyFontSize = '14px',
}: {
  nosto: NostoType;
} & BasicNostoProps) => {
  return (
    <Paper
      sx={{
        ...LINK_PAPER_SX,
        color: ophColors.grey900,
        overflow: 'hidden',
        gap: 0,
        '&:hover': {
          '.arrow_icon': {
            color: ophColors.green2,
          },
        },
      }}>
      {nosto.kuvaUrl && (
        <Box
          component="img"
          src={nosto.kuvaUrl}
          alt=""
          sx={{ width: '100%', objectFit: 'cover' }}
        />
      )}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          flexGrow: 1,
          padding: 2,
          paddingBottom: 3,
        }}>
        <PaperHeading
          color={ophColors.green2}
          fontSize="20px"
          fontWeight={400}
          to={nosto.linkit?.[0]?.href}
          otsikko={nosto.otsikko}
          linkComponent={NostoHeadingDomainLink}
        />
        <OphTypography
          variant="body2"
          sx={{ color: 'inherit', flexGrow: 1, fontSize: bodyFontSize }}>
          {nosto.teksti}
        </OphTypography>
        {withArrowIcon && (
          <MaterialIcon
            icon="arrow_forward"
            aria-hidden
            className="arrow_icon"
            sx={{ color: ophColors.grey400, alignSelf: 'flex-start' }}
          />
        )}
      </Box>
    </Paper>
  );
};

export const BasicNostot = ({
  osio,
  withArrowIcon,
  bodyFontSize,
}: {
  osio: SivuOsio;
} & BasicNostoProps) => {
  return (
    <>
      {osio.nostot.map((nosto: NostoType) => {
        return (
          <BasicNosto
            nosto={nosto}
            key={nosto.id}
            withArrowIcon={withArrowIcon}
            bodyFontSize={bodyFontSize}
          />
        );
      })}
    </>
  );
};

// Laskeutumissivun nosto-osio (esim. Kielitutkinnot-sivun YKI-testiin osallistuminen ja Lisätietoa YKI:stä
// sekä Tutu-laskeutumissivun päätöksen hakeminen ja usein kysytyt kysymykset):
// laatikoissa kuva ylhäällä (jos nostolla on kuva), sen alla vihreä otsikko, pieni teksti ja nuoli.
// Isoilla näytöillä oletuksena neljä laatikkoa rinnakkain.
export const BasicNostoSection = ({
  osio,
  maxNumOfColumns = 4,
  withArrowIcon,
  bodyFontSize,
}: {
  osio: SivuOsio;
  maxNumOfColumns?: number;
} & BasicNostoProps) => (
  <SivuSection osio={osio}>
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          lg: `repeat(${maxNumOfColumns}, 1fr)`,
        },
        gap: 2,
      }}>
      <BasicNostot
        osio={osio}
        withArrowIcon={withArrowIcon}
        bodyFontSize={bodyFontSize}
      />
    </Box>
  </SivuSection>
);
