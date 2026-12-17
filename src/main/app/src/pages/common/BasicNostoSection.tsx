import { Box, Paper } from '@mui/material';
import { ophColors, OphTypography } from '@opetushallitus/oph-design-system';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { LandingpageSection } from './LandingpageSection';
import { NostoHeading } from './NostoHeading';
import { NostoHeadingDomainLink } from './NostoHeadingDomainLink';
import { LINK_PAPER_ARROW_CLASS, LINK_PAPER_SX } from './utils';
import { NostoType, SivuOsio } from './types';

type BasicNostoProps = {
  withArrowIcon?: boolean;
  bodyFontSize?: 'small' | 'medium';
  headingSize?: 'small' | 'medium';
};

const BasicNosto = ({
  nosto,
  withArrowIcon = true,
  bodyFontSize = 'small',
  headingSize = 'medium',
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
        <NostoHeading
          color={ophColors.green2}
          size={headingSize}
          to={nosto.linkit?.[0]?.href}
          title={nosto.linkit?.[0]?.title}
          otsikko={nosto.otsikko}
          linkComponent={NostoHeadingDomainLink}
        />
        <OphTypography
          variant={bodyFontSize === 'medium' ? 'body1' : 'body2'}
          sx={{
            color: 'inherit',
            flexGrow: 1,
          }}>
          {nosto.teksti}
        </OphTypography>
        {withArrowIcon && (
          <MaterialIcon
            icon="arrow_forward"
            aria-hidden
            className={LINK_PAPER_ARROW_CLASS}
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
  headingSize,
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
            headingSize={headingSize}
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
  headingSize,
}: {
  osio: SivuOsio;
  maxNumOfColumns?: number;
} & BasicNostoProps) =>
  osio.nostot.length > 0 ? (
    <LandingpageSection otsikko={osio.otsikko}>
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
          headingSize={headingSize}
        />
      </Box>
    </LandingpageSection>
  ) : null;
