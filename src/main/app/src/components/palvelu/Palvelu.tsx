import { Avatar, Box, Card, CardContent, CardHeader, Grid } from '@mui/material';
import Markdown from 'markdown-to-jsx/react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { colors } from '#/src/colors';
import { Heading } from '#/src/components/Heading';
import { useContentful } from '#/src/hooks/useContentful';
import { styled } from '#/src/theme';
import { konfoPath } from '#/src/tools/paths';
import { withDefaultProps } from '#/src/tools/withDefaultProps';
import { ContentfulPalvelu } from '#/src/types/ContentfulTypes';

const PALVELU_COLOR_MAP = {
  sininen: colors.blue,
  polku: colors.brandGreen,
};

const StyledCardHeader = styled(CardHeader)({
  fontSize: '20px',
  fontWeight: 'bold',
  borderBottomStyle: 'solid',
  borderWidth: '2px',
  borderColor: colors.white,
  color: colors.white,
});

const PalveluCard = styled(Card, {
  shouldForwardProp: (prop) => prop !== 'palvelu',
})<{ palvelu: ContentfulPalvelu }>(({ theme, palvelu }) => ({
  cursor: 'pointer',
  borderRadius: theme.spacing(1),
  padding: '20px 20px 0px 20px',
  height: '100%',
  background: PALVELU_COLOR_MAP[palvelu.color ?? 'sininen'],
  '&:focus, &:focus-visible': {
    outline: 'none',
    boxShadow: `0 0 0 2px ${colors.white}, 0 0 0 4px ${PALVELU_COLOR_MAP[palvelu.color ?? 'sininen']}`,
  },
}));

const Paragraph = withDefaultProps(Box, { lineHeight: '21px', fontSize: '14px' });

export const Palvelu = ({ id }: { id: string }) => {
  const navigate = useNavigate();
  const { data, forwardTo, assetUrl } = useContentful();
  const { i18n } = useTranslation();
  const { asset } = data;
  const palvelu = data.palvelu[id];

  const a = palvelu.image ? asset[palvelu.image.id] : null;

  const forwardToPage = () => {
    if (palvelu.linkki && palvelu.linkki.id) {
      navigate(konfoPath(i18n.language, forwardTo(palvelu.linkki.id)));
    }
  };

  return (
    <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
      <PalveluCard
        palvelu={palvelu}
        key={palvelu.id}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            forwardToPage();
          }
        }}
        onClick={forwardToPage}>
        <StyledCardHeader
          avatar={<Avatar src={assetUrl(a?.url)} alt="" />}
          disableTypography={true}
          title={<Heading variant="inherit">{palvelu.name}</Heading>}
          subheader=""
        />
        {palvelu.content && (
          <CardContent sx={{ fontSize: '14px', color: colors.white }}>
            <Markdown
              options={{
                overrides: {
                  p: {
                    component: Paragraph,
                  },
                  span: {
                    component: Paragraph,
                  },
                },
              }}>
              {palvelu.content}
            </Markdown>
          </CardContent>
        )}
      </PalveluCard>
    </Grid>
  );
};
