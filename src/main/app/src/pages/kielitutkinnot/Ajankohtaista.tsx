import { useState } from 'react';

import { Box, Paper, useMediaQuery } from '@mui/material';
import { OphButton, ophColors, OphTypography } from '@opetushallitus/oph-design-system';
import { format, isValid, parseISO } from 'date-fns';
import { useTranslation } from 'react-i18next';

import { LandingpageSection } from '../common/LandingpageSection';
import { NostoHeading } from '../common/NostoHeading';
import { NostoHeadingDomainLink } from '../common/NostoHeadingDomainLink';
import { LINK_PAPER_SX } from '../common/utils';
import { NostoType, SivuOsio } from '../common/types';

// Julkaisuaika (ISO 8601) muodossa D.M.YYYY
const formatJulkaisuaika = (julkaisuaika: string) => {
  const date = parseISO(julkaisuaika);
  return isValid(date) ? format(date, 'd.M.yyyy') : undefined;
};

// Ajankohtaista-osio: laatikoissa ylhäältä alas kuva, tyyppi, otsikko, asiasanat ja julkaisuaika.
// Isoilla näytöillä kolme laatikkoa rinnakkain.
// expandable: aluksi näytetään vain ensimmäinen rivi (isoilla näytöillä 3, muuten 2 laatikkoa)
// ja "Näytä kaikki" -painike, joka tuo loput näkyviin.
export const Ajankohtaista = ({
  osio,
  expandable,
}: {
  osio: SivuOsio;
  expandable?: boolean;
}) => {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);

  // noSsr: oikea arvo heti ensimmäisellä renderöinnillä, jottei isolla näytöllä näytetä hetkeä
  // kahta laatikkoa ennen kolmea
  const isLgUp = useMediaQuery((theme) => theme.breakpoints.up('lg'), { noSsr: true });

  const firstRowCount = isLgUp ? 3 : 2;
  const nostot =
    expandable && !showAll ? osio.nostot.slice(0, firstRowCount) : osio.nostot;
  const hasHidden = nostot.length < osio.nostot.length;

  return osio.nostot.length > 0 ? (
    <LandingpageSection otsikko={osio.otsikko}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)',
          },
          gap: 4,
        }}>
        {nostot.map((nosto: NostoType) => {
          const julkaistu = nosto.julkaisuaika && formatJulkaisuaika(nosto.julkaisuaika);
          return (
            <Paper
              key={nosto.id}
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
                  gap: 2,
                  flexGrow: 1,
                  padding: 2,
                }}>
                {nosto.tyyppi && (
                  <OphTypography
                    variant="body2"
                    sx={{
                      color: ophColors.grey600,
                      textTransform: 'uppercase',
                      fontWeight: 600,
                    }}>
                    {nosto.tyyppi}
                  </OphTypography>
                )}
                <NostoHeading
                  color={ophColors.green2}
                  size="small"
                  to={nosto.linkit?.[0]?.href}
                  otsikko={nosto.otsikko}
                  linkComponent={NostoHeadingDomainLink}
                />
                {nosto.asiasanat && nosto.asiasanat.length > 0 && (
                  <Box
                    component="ul"
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 1,
                      margin: 0,
                      padding: 0,
                      listStyle: 'none',
                    }}>
                    {nosto.asiasanat.map((asiasana) => (
                      <OphTypography
                        key={asiasana}
                        component="li"
                        variant="body2"
                        sx={{
                          backgroundColor: ophColors.grey100,
                          color: ophColors.grey700,
                          borderRadius: '2px',
                          paddingX: 1,
                          paddingY: 0.5,
                        }}>
                        {asiasana}
                      </OphTypography>
                    ))}
                  </Box>
                )}
                {julkaistu && (
                  <OphTypography variant="body2" sx={{ color: 'inherit' }}>
                    {t('kielitutkinnot.julkaistu', { pvm: julkaistu })}
                  </OphTypography>
                )}
              </Box>
            </Paper>
          );
        })}
      </Box>
      {hasHidden && (
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <OphButton variant="contained" onClick={() => setShowAll(true)}>
            {t('näytä-kaikki')}
          </OphButton>
        </Box>
      )}
    </LandingpageSection>
  ) : null;
};
