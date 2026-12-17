import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { ContentMaxWidthContext } from '#/src/components/ContentMaxWidthContext';
import { Hairiotiedote } from '#/src/components/Hairiotiedote';
import { HeadingBoundary } from '#/src/components/Heading';
import { getHeaderHeight, theme } from '#/src/theme';

import { Footer } from './Footer';
import { MainContent } from './MainContent';
import { Notifications } from './Notifications';
import { DEFAULT_CONTENT_MAX_WIDTH, DEFAULT_PAGE_MAX_WIDTH } from '#/src/constants';
import { colors } from '#/src/colors';

type DefaultLayoutProps = {
  hairiotiedoteVisible?: boolean;
  // Tekstialueen enimmäisleveys (px) sisällölle ja footerille. Oletuksena ei rajausta.
  contentMaxWidth?: number;
  // Koko sivun (esim. hero-kuvan) enimmäisleveys (px), keskitettynä. Oletuksena ei rajausta.
  pageMaxWidth?: number;
  // Pääsisältöalueen taustaväri koko leveydeltä (myös sivun enimmäisleveyden ulkopuolella).
  backgroundColor?: string;
};

// Oletussivupohja: häiriötiedotteet, sivun sisältö, ilmoitukset, palvelut ja footer.
export const DefaultLayout = ({
  hairiotiedoteVisible = true,
  contentMaxWidth = DEFAULT_CONTENT_MAX_WIDTH,
  pageMaxWidth = DEFAULT_PAGE_MAX_WIDTH,
  backgroundColor = colors.backgroundGrey,
}: DefaultLayoutProps) => (
  <ContentMaxWidthContext value={contentMaxWidth}>
    {/* Yläpadding jättää tilan kiinteälle headerille, joten häiriötiedotteet näkyvät sen alla
    koko leveydellä ennen sivun enimmäisleveyteen rajattua sisältöä. */}
    <Box sx={{ backgroundColor, paddingTop: `${getHeaderHeight(theme)}px` }}>
      {hairiotiedoteVisible && <Hairiotiedote />}
      <Box
        sx={{
          width: '100%',
          minHeight: 0,
          maxWidth: pageMaxWidth,
          marginLeft: 'auto',
          marginRight: 'auto',
          backgroundColor: 'white',
          // Oma lohkomuotoilukonteksti estää sisällön ylämarginaalia (esim. murupolun <ol>)
          // valumasta tämän laatikon ulkopuolelle, jolloin headerin alle jäisi taustavärinen rako
          display: 'flow-root',
        }}>
        <Box className="content-container" sx={{ maxWidth: pageMaxWidth }}>
          <MainContent>
            <HeadingBoundary>
              <Outlet />
              <HeadingBoundary>
                <Notifications />
              </HeadingBoundary>
            </HeadingBoundary>
          </MainContent>
          <Footer />
        </Box>
      </Box>
    </Box>
  </ContentMaxWidthContext>
);
