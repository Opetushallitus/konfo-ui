import { useMemo } from 'react';

import { Box, Grid, Paper, Typography, useMediaQuery, useTheme } from '@mui/material';
import { hasIn, isEmpty } from 'lodash-es';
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
    const oskariPostitoimipaikka = localizedPostitoimipaikka?.nimi;

    return {
      nimi: localize(nimi),
      postiosoite: localize(postiosoiteStr),
      kayntiosoite: localize(kayntiosoiteStr),
      sahkoposti: localize(sahkoposti),
      puhelinnumero: localize(puhelinnumero),
      oskariOsoite: localize(kayntiosoiteProp?.osoite),
      oskariPostitoimipaikka: oskariPostitoimipaikka,
      somekanavat: some,
      verkkoSivu: wwwSivu,
    };
  };

const YhteystietoRow = ({ title, text }: { title: string; text: string }) => {
  const theme = useTheme();
  return (
    <Grid container spacing={1} rowSpacing={0} alignItems="flex-start">
      <Grid size={{ sm: 4 }}>
        <Typography variant="body1" noWrap>
          {title}
        </Typography>
      </Grid>
      <Grid
        size={{ sm: 8 }}
        sx={{
          [theme.breakpoints.down('sm')]: {
            marginBottom: '8px',
          },
        }}>
        <Typography variant="body1">{text}</Typography>
      </Grid>
    </Grid>
  );
};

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

    if (Array.isArray(hakijapalveluidenYhteystiedot)) {
      return hakijapalveluidenYhteystiedot
        .filter(Boolean)
        .map(parseYhteystieto())
        .sort(byLocaleCompare('nimi'))
        .concat(organisaatiot);
    }

    return [hakijapalveluidenYhteystiedot as any] // hakijapalveluidenYhteystiedot aina ensimmäisenä, vasta sen jälkeen sortataan
      .filter((obj) => hasIn(obj, 'nimi'))
      .map(parseYhteystieto())
      .filter(Boolean)
      .concat(organisaatiot);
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
        const isYhteystiedotEmpty = Object.values(yhteystiedotObj).every(isEmpty);

        return (
          <Box
            key={`${nimi}_${i}`}
            sx={{ display: 'flex', justifyContent: 'center' }}
            width="100%">
            {isYhteystiedotEmpty ? null : (
              <Grid
                container
                spacing={3}
                rowSpacing={2}
                alignItems="center"
                justifyContent="center"
                width="100%"
                marginBottom={3}
                sx={{
                  maxWidth: '80%',
                  [theme.breakpoints.down('lg')]: {
                    maxWidth: '100%',
                  },
                }}>
                <Grid container justifyContent="center" size={{ sm: 12, md: 'grow' }}>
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
            )}
          </Box>
        );
      })}
    </Box>
  );
};
