import { IconButton, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';

// Isoilla näytöillä tekstillinen painike, kapeilla pelkkä suurennuslasi
export const SearchButton = ({
  isKeywordValid,
  mdUp,
}: {
  isKeywordValid: boolean;
  mdUp: boolean;
}) => {
  const { t } = useTranslation();

  return mdUp ? (
    <Button
      startIcon={<MaterialIcon icon="search" />}
      disabled={!isKeywordValid}
      type="submit"
      variant="contained"
      sx={{ flexShrink: 0 }}>
      {t('haku.etsi')}
    </Button>
  ) : (
    <IconButton disabled={!isKeywordValid} type="submit" aria-label={t('haku.etsi')}>
      <MaterialIcon icon="search" />
    </IconButton>
  );
};
