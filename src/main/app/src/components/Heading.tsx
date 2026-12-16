import React from 'react';

import { Typography, TypographyVariant, TypographyProps } from '@mui/material';

import { HeadingLevelContext, useHeadingLevel } from './useHeadingLevel';

export const HeadingBoundary = ({ children }: React.PropsWithChildren) => {
  const { level } = useHeadingLevel();

  return <HeadingLevelContext value={level + 1}>{children}</HeadingLevelContext>;
};

export const Heading = ({ children, variant, ...props }: TypographyProps) => {
  const { level, component } = useHeadingLevel();
  if (level === 0) {
    throw new Error('Heading used outside HeadingBoundary!');
  }

  return (
    <Typography
      aria-level={level}
      component={component}
      variant={variant || (component as TypographyVariant)}
      {...props}>
      {children}
    </Typography>
  );
};
