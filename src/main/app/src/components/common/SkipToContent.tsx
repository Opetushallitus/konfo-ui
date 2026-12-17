import { useTranslation } from 'react-i18next';

import { colors } from '#/src/colors';
import { styled } from '#/src/theme';

import { MAIN_CONTENT_ID } from './MainContent';

// Tavallinen <a> eikä MUI:n Link, koska teema ohjaa Linkit SmartLinkin (react-routerin Linkin)
// kautta, eikä router-navigointi siirrä näppäimistön fokusta ankkurikohteeseen.
const SkipLink = styled('a')({
  position: 'absolute',
  left: '-9999px',
  zIndex: '999',
  opacity: '0',

  '&:focus': {
    color: colors.grey900,
    background: colors.green100,
    height: '30px',
    left: '50%',
    textAlign: 'center',
    padding: '8px',
    paddingBottom: '30px',
    zIndex: '100000',
    opacity: '1',
  },
});

export const SkipToContent = ({ inert }: { inert?: boolean }) => {
  const { t } = useTranslation();
  return (
    <SkipLink
      href={`#${MAIN_CONTENT_ID}`}
      inert={inert}
      onClick={(e) => {
        // Siirretään fokus suoraan pääsisältöön, jolloin seuraava Tab-painallus vie sisällön
        // ensimmäiseen interaktiiviseen elementtiin. URL:n hashia ei muuteta.
        const main = document.getElementById(MAIN_CONTENT_ID);
        if (main) {
          e.preventDefault();
          main.focus();
        }
      }}>
      {t('siirry-sisaltoon')}
    </SkipLink>
  );
};
