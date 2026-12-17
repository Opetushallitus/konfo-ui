import { Box, Paper } from '@mui/material';
import { ophColors, OphTypography } from '@opetushallitus/oph-design-system';

import { MaterialIcon } from '#/src/components/common/MaterialIcon';
import { LandingpageSection } from '../common/LandingpageSection';
import { NostoHeading } from '../common/NostoHeading';
import { LINK_PAPER_SX, LINK_PAPER_ARROW_CLASS } from '../common/utils';
import { SivuOsio } from '../common/types';

// Muut palvelut -osio: kuusi valkoista laatikkoa, isoilla näytöillä kolme rivissä. Kuvake otsikon
// vasemmalla puolella ja sisältö tasattu vasemmalle.
const MUUT_PALVELUT_MIN_WIDTH = '300px';

export const MuutPalvelut = ({ osio }: { osio: SivuOsio }) =>
  osio.nostot.length > 0 ? (
    <LandingpageSection otsikko={osio.otsikko}>
      <Box
        sx={{
          display: 'grid',
          // Laatikot rivittyvät käytettävissä olevan leveyden mukaan: jokainen vähintään
          // MUUT_PALVELUT_MIN_WIDTH levyinen (tai koko leveys, jos tilaa on vähemmän) ja enintään
          // kolme rivissä (1/3 leveydestä kahden 32px välin jälkeen)
          gridTemplateColumns: `repeat(auto-fill, minmax(max(min(100%, ${MUUT_PALVELUT_MIN_WIDTH}), calc((100% - 64px) / 3)), 1fr))`,
          gap: 4,
        }}>
        {osio.nostot.map((nosto) => (
          <Paper
            key={nosto.id}
            sx={{
              color: ophColors.grey900,
              ...LINK_PAPER_SX,
              borderRadius: '10px',
              paddingX: 2.5,
              paddingY: 3,
              alignItems: 'flex-start',
              textAlign: 'left',
            }}>
            <MaterialIcon
              className={LINK_PAPER_ARROW_CLASS}
              icon="arrow_forward"
              aria-hidden
              sx={{
                position: 'absolute',
                top: 30,
                right: 16,
              }}
            />
            {/* Oikea reunus jättää tilaa nuolelle */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, paddingRight: 4 }}>
              <Box component="img" src={nosto.kuvaUrl} alt="" sx={{ height: '40px' }} />
              <NostoHeading
                color={ophColors.green2}
                to={nosto.linkit?.[0]?.href}
                title={nosto.linkit?.[0]?.title}
                otsikko={nosto.otsikko}
              />
            </Box>
            <OphTypography>{nosto.teksti}</OphTypography>
          </Paper>
        ))}
      </Box>
    </LandingpageSection>
  ) : null;
