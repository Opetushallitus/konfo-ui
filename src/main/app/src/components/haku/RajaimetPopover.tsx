import { Badge, Box, Button, CircularProgress, Divider, Popover } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { colors } from '#/src/colors';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { styled } from '#/src/theme';

import { HakupalkkiFilters } from './HakupalkkiFilters';

const StyledPopover = styled(Popover)(() => ({
  '& .MuiPopover-paper': {
    // Sivuilla ja alhaalla tilaa ArrowBoxin varjolle, ettei paperin overflow leikkaa sitä
    padding: '10px 8px 8px',
    background: 'transparent',
  },
}));

const ArrowBox = styled(Box)(() => ({
  position: 'relative',
  background: colors.white,
  border: `4px solid ${colors.white}`,
  borderRadius: '4px',
  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
  '&:after, &:before': {
    bottom: '100%',
    left: '50%',
    border: 'solid transparent',
    position: 'absolute',
    pointerEvents: 'none',
  },
}));

const POPOVER_ID = 'filters-popover';

// Valittujen rajainten määrä ilman lapsielementtiä: badge normaalissa virrassa kuvakkeen tavoin
// (ei kulmassa)
const InlineBadge = ({ count }: { count: number }) =>
  count > 0 ? (
    <Badge
      badgeContent={count}
      color="error"
      sx={{
        alignItems: 'center',
        '& .MuiBadge-badge': {
          position: 'static',
          transform: 'none',
          marginRight: '2px',
        },
      }}
    />
  ) : null;

// Rajaa-painike hakukentän sisällä. Valittujen rajainten määrä badgena ja ei pystysuuntaista
// paddingia, jotta painike ei kasvata hakukentän korkeutta.
export const RajaaPopoverButton = ({
  isPopoverOpen,
  isLoading,
  setAnchorEl,
  selectedCount = 0,
}: {
  isPopoverOpen: boolean;
  isLoading: boolean;
  setAnchorEl: (el: HTMLButtonElement) => void;
  selectedCount?: number;
}) => {
  const { t } = useTranslation();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <Divider orientation="vertical" flexItem />
      <Button
        aria-controls={isPopoverOpen ? POPOVER_ID : undefined}
        aria-haspopup="dialog"
        aria-expanded={isPopoverOpen}
        endIcon={
          isLoading ? (
            <CircularProgress size={25} color="inherit" />
          ) : (
            <>
              <InlineBadge count={selectedCount} />
              <MaterialIcon icon={isPopoverOpen ? 'expand_less' : 'expand_more'} />
            </>
          )
        }
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{ fontWeight: 600, paddingY: 0, marginY: 0 }}>
        {t('haku.rajaa')}
      </Button>
    </Box>
  );
};

export const RajaimetPopover = ({
  anchorEl,
  setAnchorEl,
}: {
  anchorEl: HTMLButtonElement | null;
  setAnchorEl: (el: HTMLButtonElement | null) => void;
}) => {
  const { t } = useTranslation();
  const isPopoverOpen = Boolean(anchorEl);

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <StyledPopover
      id={POPOVER_ID}
      open={isPopoverOpen}
      anchorEl={anchorEl}
      onClose={handleClose}
      elevation={0}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'center',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'center',
      }}
      sx={{ display: { xs: 'none', md: 'block' } }}
      // Popover on modaalinen, joten se merkitään nimetyksi dialogiksi
      slotProps={{ paper: { role: 'dialog', 'aria-label': t('haku.rajaa') } }}>
      <ArrowBox>
        <HakupalkkiFilters />
      </ArrowBox>
    </StyledPopover>
  );
};
