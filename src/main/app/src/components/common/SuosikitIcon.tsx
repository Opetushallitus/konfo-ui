import { Badge } from '@mui/material';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { useSuosikitCount } from '#/src/hooks/useSuosikitSelection';
import { ophColors } from '@opetushallitus/oph-design-system';

export const SuosikitIcon = ({ badgeColor }: { badgeColor: string }) => {
  return (
    <Badge
      badgeContent={useSuosikitCount()}
      data-testid="suosikit-badge"
      sx={{
        '& .MuiBadge-badge': { color: ophColors.white, backgroundColor: badgeColor },
      }}>
      <MaterialIcon icon="favorite_border" />
    </Badge>
  );
};
