import { useMemo } from 'react';

import { Box, Grid, Paper, Typography, useMediaQuery, useTheme } from '@mui/material';
import { hasIn, isEmpty, trim } from 'lodash-es';
import { useTranslation } from 'react-i18next';

import { OskariKartta } from '#/src/components/common/OskariKartta';
import { Spacer } from '#/src/components/common/Spacer';
import { localize } from '#/src/tools/localization';
import { byLocaleCompare, toId } from '#/src/tools/utils';
import { Translateable, Yhteystiedot as YhteystiedotType } from '#/src/types/common';
import { Organisaatio } from '#/src/types/ToteutusTypes';

import { SomeRow, Some, BlogAndWebsite } from './SomeYhteysTiedot';

const parseYhteystieto =
  (some?: Some, wwwSivu?: { nimi: Translateable; url: string }) =>
  ({
    nimi,
    kayntiosoite: kayntiosoiteProp,
    postiosoiteStr,
    kayntiosoiteStr,
    sahkoposti,
    puhelinnumero,
  }: YhteystiedotType) => {
    const localizedPostitoimipaikka = localize(kayntiosoiteProp?.postinumero);
    const oskariPostitoimipaikka = trim(localizedPostitoimipaikka?.nimi);

    // Trimmataan, jotta pelkkää välilyöntiä sisältäviä kenttiä ei näytetä
    return {
      nimi: trim(localize(nimi)),
      postiosoite: trim(localize(postiosoiteStr)),
      kayntiosoite: trim(localize(kayntiosoiteStr)),
      sahkoposti: trim(localize(sahkoposti)),
      puhelinnumero: trim(localize(puhelinnumero)),
      oskariOsoite: trim(localize(kayntiosoiteProp?.osoite)),
      oskariPostitoimipaikka,
      somekanavat: some,
      verkkoSivu: wwwSivu,
    };
  };

type ParsedYhteystieto = ReturnType<ReturnType<typeof parseYhteystieto>>;

// Pelkkä nimi ei riitä yhteystietolaatikon näyttämiseen
const isYhteystietoEmpty = ({ nimi: _nimi, ...rest }: ParsedYhteystieto) =>
  Object.values(rest).every(isEmpty);

const YhteystietoRow = ({ title, text }: { title: string; text: string }) => (
  <Grid container spacing={1} rowSpacing={0} alignItems="flex-start">
    <Grid size={{ xs: 12, sm: 4 }}>
      <Typography variant="body1" noWrap>
        {title}
      </Typography>
    </Grid>
    <Grid size={{ xs: 12, sm: 8 }} sx={{ mb: { xs: 1, sm: 0 } }}>
      <Typography variant="body1">{text}</Typography>
    </Grid>
  </Grid>
);

export type Props = {
  id: string;
  heading?: string;
  tarjoajat?: Array<Organisaatio>;
  yhteystiedot?: YhteystiedotType;
  hakijapalveluidenYhteystiedot?: YhteystiedotType | Array<YhteystiedotType>;
  organisaatioidenYhteystiedot?: Array<YhteystiedotType>;
  matchTarjoajat?: boolean;
  some?: Some;
  wwwSivu?: { nimi: Translateable; url: string };
};

export const Yhteystiedot = ({
  id,
  heading,
  yhteystiedot,
  tarjoajat,
  hakijapalveluidenYhteystiedot,
  organisaatioidenYhteystiedot,
  matchTarjoajat = true,
  some,
  wwwSivu,
}: Props) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.down('sm'));

  const localizedYhteystiedot = useMemo(() => {
    const organisaatiot = (isEmpty(yhteystiedot) ? [] : [yhteystiedot])
      .concat(organisaatioidenYhteystiedot as any)
      .filter((obj) => hasIn(obj, 'nimi'))
      .filter((obj) => !matchTarjoajat || tarjoajat?.some((ta) => obj?.oid === ta?.oid))
      .filter(Boolean)
      .map(parseYhteystieto(some, wwwSivu))
      .sort(byLocaleCompare('nimi'));

    // hakijapalveluidenYhteystiedot aina ensimmäisenä, vasta sen jälkeen organisaatiot
    const hakijapalvelut = Array.isArray(hakijapalveluidenYhteystiedot)
      ? hakijapalveluidenYhteystiedot
          .filter(Boolean)
          .map(parseYhteystieto())
          .sort(byLocaleCompare('nimi'))
      : [hakijapalveluidenYhteystiedot as any]
          .filter((obj) => hasIn(obj, 'nimi'))
          .map(parseYhteystieto())
          .filter(Boolean);

    // Ei näytetä yhteystietolaatikkoa, jos kaikki yhteystiedot ovat tyhjiä
    return hakijapalvelut
      .concat(organisaatiot)
      .filter((yhteystieto) => !isYhteystietoEmpty(yhteystieto));
  }, [
    hakijapalveluidenYhteystiedot,
    organisaatioidenYhteystiedot,
    yhteystiedot,
    tarjoajat,
    matchTarjoajat,
    some,
    wwwSivu,
  ]);

  return (
    <Box
      marginTop={isSm ? 6 : 12}
      marginBottom={isSm ? 6 : 12}
      display="flex"
      flexDirection="column"
      alignItems="center"
      width="100%">
      {heading && (
        <>
          <Typography margin={0} variant="h2">
            {heading}
          </Typography>
          <Spacer />
        </>
      )}
      {localizedYhteystiedot.map((yhteystiedotObj, i) => {
        const {
          nimi,
          kayntiosoite,
          oskariOsoite,
          oskariPostitoimipaikka,
          postiosoite,
          puhelinnumero,
          sahkoposti,
          somekanavat,
          verkkoSivu,
        } = yhteystiedotObj;

        return (
          <Box
            key={`${nimi}_${i}`}
            sx={{ display: 'flex', justifyContent: 'center' }}
            width="100%">
            <Grid
              container
              spacing={3}
              rowSpacing={2}
              alignItems="center"
              justifyContent="center"
              width="100%"
              marginBottom={3}
              maxWidth={{ xs: '100%', lg: '80%' }}>
              <Grid container justifyContent="center" size={{ xs: 12, md: 'grow' }}>
                <Paper
                  style={{
                    padding: '40px',
                    width: '100%',
                    maxWidth: 600,
                    wordBreak: 'break-word',
                  }}>
                  <Typography gutterBottom variant="h4">
                    {nimi || id}
                  </Typography>
                  {postiosoite && (
                    <YhteystietoRow
                      title={t('oppilaitos.postiosoite:')}
                      text={postiosoite}
                    />
                  )}
                  {kayntiosoite && (
                    <YhteystietoRow
                      title={t('oppilaitos.kayntiosoite:')}
                      text={kayntiosoite}
                    />
                  )}
                  {sahkoposti && (
                    <YhteystietoRow
                      title={t('oppilaitos.sahkoposti:')}
                      text={sahkoposti}
                    />
                  )}
                  {puhelinnumero && (
                    <YhteystietoRow
                      title={t('oppilaitos.puhelinnumero:')}
                      text={puhelinnumero}
                    />
                  )}
                  {somekanavat && <SomeRow some={somekanavat} />}
                  {(somekanavat || verkkoSivu) && (
                    <BlogAndWebsite some={somekanavat} wwwSivu={verkkoSivu} />
                  )}
                </Paper>
              </Grid>
              {oskariOsoite && oskariPostitoimipaikka && (
                <OskariKartta
                  id={toId(`${id}-${nimi}-${i}`)}
                  osoite={oskariOsoite}
                  postitoimipaikka={oskariPostitoimipaikka}
                />
              )}
            </Grid>
          </Box>
        );
      })}
    </Box>
  );
};
