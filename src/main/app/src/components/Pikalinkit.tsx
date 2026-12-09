import React from 'react';

import { Box, Grid, Link, Paper, useMediaQuery, useTheme } from '@mui/material';
import { size } from 'lodash-es';
import Markdown from 'markdown-to-jsx/react';

import { colors } from '#/src/colors';
import { styled } from '#/src/theme';
import {
  CfRecord,
  ContentfulContent,
  ContentfulPikalinkit,
} from '#/src/types/ContentfulTypes';

import { InlineSvgIcon } from './common/InlineSvgIcon';
import { MaterialIcon } from './common/MaterialIcon';
import { ContentSection } from './ContentSection';
import { Heading } from './Heading';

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

const PikalinkkiGroup = (group: ContentfulContent) => {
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

// Linkkiryhmät ruudukossa. Käytetään myös koulutukseen hakeutumisen laskeutumissivun oikopoluissa.
export const PikalinkkiGroups = ({ osiot }: { osiot: Array<ContentfulContent> }) => (
  <Grid spacing={3} container>
    {osiot.map((linkkiOsio) => (
      <PikalinkkiGroup key={linkkiOsio.id} {...linkkiOsio} />
    ))}
  </Grid>
);

export const PikalinkitPaper = styled(Paper)({
  backgroundColor: colors.white,
  borderRadius: 0,
  padding: '20px 0',
  width: '100%',
  [`.MuiLink-root.Mui-focusVisible`]: {
    outline: '1px solid black',
    outlineOffset: '2px',
  },
});

export const Pikalinkit = ({
  pikalinkit,
  content,
}: {
  pikalinkit?: ContentfulPikalinkit;
  content: CfRecord<ContentfulContent>;
}) => {
  return size(pikalinkit?.osiot) > 0 ? (
    <PikalinkitPaper elevation={0}>
      <ContentSection heading={pikalinkit?.name}>
        <PikalinkkiGroups
          osiot={(pikalinkit?.osiot ?? []).map((osio) => content[osio?.id])}
        />
      </ContentSection>
    </PikalinkitPaper>
  ) : null;
};
