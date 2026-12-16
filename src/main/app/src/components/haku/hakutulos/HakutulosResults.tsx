import { Link, Grid, Typography, useTheme } from '@mui/material';
import { size } from 'lodash-es';
import { useTranslation } from 'react-i18next';

import { KoulutusKortti } from './hakutulosKortit/KoulutusKortti';
import { OppilaitosKortti } from './hakutulosKortit/OppilaitosKortti';

type Props = {
  selectedTab: 'koulutus' | 'oppilaitos';
  koulutusHits: Array<any>;
  oppilaitosHits: Array<any>;
  keyword: string;
};

export const HakutulosResults = ({
  selectedTab,
  koulutusHits,
  oppilaitosHits,
  keyword,
}: Props) => {
  const theme = useTheme();
  const { t } = useTranslation();

  if (selectedTab === 'koulutus' && size(koulutusHits) > 0) {
    return (
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {koulutusHits.map((koulutus) => (
          <li key={koulutus.oid}>
            <KoulutusKortti koulutus={koulutus} />
          </li>
        ))}
      </ul>
    );
  }
  if (selectedTab === 'oppilaitos' && size(oppilaitosHits) > 0) {
    return (
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {oppilaitosHits.map((oppilaitos) => (
          <li key={oppilaitos.oid}>
            <OppilaitosKortti oppilaitos={oppilaitos} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <Grid
      container
      alignItems="center"
      spacing={3}
      style={{ padding: theme.spacing(9) }}
      direction="column">
      <Grid>
        <Typography variant="h1">{t('haku.ei-hakutuloksia')}</Typography>
      </Grid>
      <Grid>
        <Typography component="p" paddingBottom={2}>
          {t('haku.summary', { keyword: keyword || '' })}
        </Typography>
      </Grid>
      <Grid>
        <Link underline="always" variant="body1" href="/">
          {t('haku.siirry-opintopolun-etusivulle')}
        </Link>
      </Grid>
    </Grid>
  );
};
