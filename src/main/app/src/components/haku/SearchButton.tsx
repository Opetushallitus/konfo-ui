import { IconButton, Button } from '@mui/material';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';

// Isoilla näytöillä tekstillinen painike, kapeilla pelkkä suurennuslasi
export const SearchButton = ({
  isKeywordValid,
  mdUp,
  label,
}: {
  isKeywordValid: boolean;
  mdUp: boolean;
  label: string;
}) => {
  return mdUp ? (
    <Button
      startIcon={<MaterialIcon icon="search" />}
      disabled={!isKeywordValid}
      type="submit"
      variant="contained"
      sx={{ flexShrink: 0 }}>
      {label}
    </Button>
  ) : (
    <IconButton disabled={!isKeywordValid} type="submit" aria-label={label}>
      <MaterialIcon icon="search" />
    </IconButton>
  );
};
