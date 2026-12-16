import { useEffect, useRef } from 'react';

import { SxProps, Theme } from '@mui/material';
import { OphTypography } from '@opetushallitus/oph-design-system';

// Palveluoppaan näkymän pääotsikko. Kun näkymä vaihtuu (focusKey muuttuu), fokus siirretään
// otsikkoon, jotta painettu painike ei katoa fokuksen alta ja ruudunlukija lukee uuden näkymän
// otsikon. Vieritys hoidetaan erikseen (window.scrollTo), joten fokusoinnissa ei vieritetä.
export const StepHeading = ({
  id,
  focusKey,
  focusOnChange = true,
  sx,
  children,
}: {
  id?: string;
  focusKey?: string | number;
  focusOnChange?: boolean;
  sx?: SxProps<Theme>;
  children: React.ReactNode;
}) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (focusOnChange) {
      ref.current?.focus({ preventScroll: true });
    }
  }, [focusKey, focusOnChange]);

  return (
    <OphTypography
      ref={ref}
      id={id}
      variant="h1"
      tabIndex={-1}
      sx={[{ '&:focus': { outline: 'none' } }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {children}
    </OphTypography>
  );
};
