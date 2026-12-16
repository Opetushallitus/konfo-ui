import { PikalinkitPaper, PikalinkkiGroups } from '#/src/components/Pikalinkit';
import { ContentfulContent } from '#/src/types/ContentfulTypes';

import { LandingpageSection } from '../common/LandingpageSection';

// Oikopolut näytetään samalla tavalla kuin vanhan etusivun pikalinkit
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
      <PikalinkitPaper elevation={0}>
        <PikalinkkiGroups osiot={sisallot} />
      </PikalinkitPaper>
    </LandingpageSection>
  ) : null;
