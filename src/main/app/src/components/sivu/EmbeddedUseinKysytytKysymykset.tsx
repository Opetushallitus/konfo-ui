import { useContentful } from '#/src/hooks/useContentful';

import { Kysymykset } from '#/src/common/UseinKysytytKysymykset';
import { isEmpty } from 'lodash-es';

export const EmbeddedUseinKysytytKysymykset = ({
  ukk_osio_id,
}: {
  ukk_osio_id?: string;
}) => {
  const { data } = useContentful();
  const ukkOsioData = data?.useinKysytytKysymyksetOsio;
  const ukkOsio = ukk_osio_id ? ukkOsioData[ukk_osio_id] : undefined;
  const useinKysytytKysymyksetRefs = ukkOsio?.useinKysytytKysymykset;

  const useinKysytytKysymykset = useinKysytytKysymyksetRefs?.flatMap((ref) => {
    const faq = data.faq[ref?.id ?? ''];
    return faq ? [{ id: faq.id, kysymys: faq.question, vastaus: faq.answer }] : [];
  });

  return (
    <>
      {useinKysytytKysymykset && !isEmpty(useinKysytytKysymykset) ? (
        <Kysymykset
          kysymykset={useinKysytytKysymykset}
          sx={{ marginBottom: 3, marginTop: 3 }}
        />
      ) : null}
    </>
  );
};
