import { useState } from 'react';

import { Box, Stack, useMediaQuery } from '@mui/material';
import { OphButton, OphLink } from '@opetushallitus/oph-design-system';
import { isEmpty } from 'lodash-es';
import { useTranslation } from 'react-i18next';

import { SmartLink } from '#/src/components/common/SmartLink';

import { useAllSelectedFilters, useSearch } from './hakutulosHooks';
import { MobileFiltersOnTopMenu } from './MobileFiltersOnTopMenu';
import { RajaaPopoverButton, RajaimetPopover } from './RajaimetPopover';
import { SearchBox } from './SearchBox';

// Hakupalkin alla olevat linkit kaikkiin hakutuloksiin ja ohjaavaan hakuun
const NAYTA_KAIKKI_LINKKI = { href: '/haku', teksti: 'opintopolku-etusivu.nayta-kaikki' };
const OHJAAVA_HAKU_LINKKI = { href: '/ohjaava-haku', teksti: 'ohjaava-haku.otsikko' };

// Koulutus- ja oppilaitoshaun hakupalkki sekä linkit kaikkiin hakutuloksiin ja ohjaavaan hakuun.
// Yhteinen kaikille sivuille, joilla on koulutushaku. Ei sisällä otsikkoa: hakukentän nimeävä
// otsikko tai label on komponentin ulkopuolella, ja sen id annetaan labelledBy-propissa.
// Rajaa-painike näytetään vain, jos showRajaa on päällä (laskeutumissivuilla); hakusivulla
// rajaimet ovat omassa suodatinpalkissaan. "Näytä kaikki koulutukset ja oppilaitokset" -linkin
// voi piilottaa showNaytaKaikki-propilla.
export const Hakupalkki = ({
  showRajaa = false,
  showNaytaKaikki = true,
  labelledBy,
}: {
  showRajaa?: boolean;
  showNaytaKaikki?: boolean;
  labelledBy?: string;
}) => {
  const { t } = useTranslation();
  const linkit = showNaytaKaikki
    ? [NAYTA_KAIKKI_LINKKI, OHJAAVA_HAKU_LINKKI]
    : [OHJAAVA_HAKU_LINKKI];
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  // Isoilla näytöillä rajaimet popoverissa, pienillä alhaalta avautuvassa laatikossa
  const isSmall = useMediaQuery((theme) => theme.breakpoints.down('md'));
  // Popover poistuu pienellä näytöllä, joten suljetaan se, ettei se avaudu uudelleen isommalla
  if (isSmall && anchorEl) {
    setAnchorEl(null);
  }

  const { koulutusData, isFetching } = useSearch();
  const selectedCount = useAllSelectedFilters().flat.length;
  const hasFilters = showRajaa && !isEmpty(koulutusData?.filters);
  const showPopover = hasFilters && !isSmall;
  const showDrawer = hasFilters && isSmall;

  return (
    <Stack gap={2}>
      {showPopover && <RajaimetPopover anchorEl={anchorEl} setAnchorEl={setAnchorEl} />}
      <SearchBox
        labelledBy={labelledBy}
        // Isoilla näytöillä rajaa-painike hakukentän sisällä, pienillä linkin vieressä (alla).
        // Isoilla näytöillä Etsi-painike kentän vieressä, pienillä suurennuslasi kentän sisällä.
        inputEndAdornment={
          showPopover ? (
            <RajaaPopoverButton
              variant="oph"
              isPopoverOpen={Boolean(anchorEl)}
              isLoading={isFetching}
              selectedCount={selectedCount}
              setAnchorEl={setAnchorEl}
            />
          ) : null
        }
        searchButtonInInput={isSmall}
      />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 2,
        }}>
        {/* Isoilla näytöillä painikkeina, pienillä tekstilinkkeinä (allekkain, jos eivät mahdu
            vierekkäin) */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {linkit.map(({ href, teksti }) =>
            isSmall ? (
              <OphLink key={href} component={SmartLink} href={href}>
                {t(teksti)}
              </OphLink>
            ) : (
              <OphButton key={href} component={SmartLink} href={href} variant="outlined">
                {t(teksti)}
              </OphButton>
            )
          )}
        </Box>
        {showDrawer && (
          <MobileFiltersOnTopMenu
            mode="etusivu"
            isButtonInline
            buttonLabel={t('opintopolku-etusivu.rajaa-etsimaasi')}
            buttonTextColor="primary.main"
          />
        )}
      </Box>
    </Stack>
  );
};
