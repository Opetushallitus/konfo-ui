import { useContentful } from '#/src/hooks/useContentful';

import { UseinKysytytKysymykset } from '#/src/common/UseinKysytytKysymykset';
import { toFaq } from '#/src/pages/common/contentfulDataUtils';
import { ContentfulData } from '#/src/types/ContentfulTypes';

const getUseinKysytytKysymykset = (data: ContentfulData, ukkOsioId?: string) => {
  const useinKysytytKysymyksetOsioData = data.useinKysytytKysymyksetOsio;
  const useinKysytytKysymyksetOsio = ukkOsioId
    ? useinKysytytKysymyksetOsioData?.[ukkOsioId]
    : undefined;
  const useinKysytytKysymyksetRefs = useinKysytytKysymyksetOsio?.useinKysytytKysymykset;

  return toFaq(data, useinKysytytKysymyksetRefs);
};

export const EmbeddedUseinKysytytKysymykset = ({
  ukk_osio_id,
}: {
  ukk_osio_id?: string;
}) => {
  const { data } = useContentful();
  const useinKysytytKysymykset = getUseinKysytytKysymykset(data, ukk_osio_id);

  return (
    <>
      {useinKysytytKysymykset && useinKysytytKysymykset.length > 0 ? (
        <UseinKysytytKysymykset
          kysymykset={useinKysytytKysymykset}
          sx={{ marginBottom: 4, marginTop: 2 }}
        />
      ) : null}
    </>
  );
};
