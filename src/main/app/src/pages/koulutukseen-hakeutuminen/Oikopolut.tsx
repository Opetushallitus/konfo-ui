import React from 'react';

import { Box, Grid, Link, Paper, useMediaQuery, useTheme } from '@mui/material';
import Markdown from 'markdown-to-jsx/react';

import { colors } from '#/src/colors';
import { InlineSvgIcon } from '#/src/components/common/InlineSvgIcon';
import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { Heading } from '#/src/components/Heading';
import { styled } from '#/src/theme';
import { ContentfulContent } from '#/src/types/ContentfulTypes';

import { LandingpageSection } from '../common/LandingpageSection';

const StyledList = styled('ul')({
  listStyleType: 'none',
  textIndent: 'none',
  padding: 0,
  margin: 0,
});

const StyledLI = styled('li')({
  color: colors.brandGreen,
  display: 'flex',
  alignItems: 'flex-start',
  lineHeight: '2rem',
});

const ListItemWithChevron = ({ children }: React.PropsWithChildren) => (
  <StyledLI sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <MaterialIcon
      icon="chevron_right"
      color="primary"
      sx={{ fontSize: '1.4em', marginTop: '.3rem' }}
    />
    {children}
  </StyledLI>
);

const OikopolkuGroup = (group: ContentfulContent) => {
  const { name, content, iconURL } = group;
  const theme = useTheme();
  const isSM = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
      <Heading
        variant={isSM ? 'h4' : 'h3'}
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          marginBottom: '0.6rem',
        }}>
        {iconURL && <InlineSvgIcon sx={{ fontSize: '1.4em' }} src={iconURL} />}
        <Box ml={1} pt={isSM ? '.15rem' : '.2rem'}>
          {name}
        </Box>
      </Heading>
      {content && (
        <Box ml={isSM ? '2rem' : '2.7rem'}>
          <Markdown
            options={{
              overrides: {
                a: {
                  component: Link,
                  props: {
                    underline: 'hover',
                  },
                },
                ul: StyledList,
                li: ListItemWithChevron,
              },
            }}>
            {content}
          </Markdown>
        </Box>
      )}
    </Grid>
  );
};

// Linkkiryhmät ruudukossa
const OikopolkuGroups = ({ osiot }: { osiot: Array<ContentfulContent> }) => (
  <Grid spacing={3} container>
    {osiot.map((linkkiOsio) => (
      <OikopolkuGroup key={linkkiOsio.id} {...linkkiOsio} />
    ))}
  </Grid>
);

const OikopolutPaper = styled(Paper)({
  backgroundColor: colors.white,
  borderRadius: 0,
  padding: '20px 0',
  width: '100%',
  [`.MuiLink-root.Mui-focusVisible`]: {
    outline: '1px solid black',
    outlineOffset: '2px',
  },
});

export const Oikopolut = ({
  otsikko,
  sisallot,
}: {
  otsikko?: string;
  sisallot: Array<ContentfulContent>;
}) =>
  sisallot.length > 0 ? (
    <LandingpageSection otsikko={otsikko}>
      {/* Linkkiryhmien otsikkotaso tulee LandingpageSectionin HeadingBoundarysta */}
      <OikopolutPaper elevation={0}>
        <OikopolkuGroups osiot={sisallot} />
      </OikopolutPaper>
    </LandingpageSection>
  ) : null;
