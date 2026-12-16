import { useContentful } from '#/src/hooks/useContentful';

import { UseinKysytytKysymykset } from '#/src/common/UseinKysytytKysymykset';

export const EmbeddedUseinKysytytKysymykset = ({
  ukk_osio_id,
}: {
  ukk_osio_id?: string;
}) => {
  const { data } = useContentful();
  const useinKysytytKysymyksetOsioData = data?.useinKysytytKysymyksetOsio;
  const useinKysytytKysymyksetOsio = ukk_osio_id
    ? useinKysytytKysymyksetOsioData[ukk_osio_id]
    : undefined;
  const useinKysytytKysymyksetRefs = useinKysytytKysymyksetOsio?.useinKysytytKysymykset;

  const useinKysytytKysymykset = useinKysytytKysymyksetRefs?.flatMap((ref) => {
    const faq = data.faq[ref?.id ?? ''];
    return faq ? [{ id: faq.id, kysymys: faq.question, vastaus: faq.answer }] : [];
  });

  return (
    <>
      {useinKysytytKysymykset && useinKysytytKysymykset.length > 0 ? (
        <UseinKysytytKysymykset
          kysymykset={useinKysytytKysymykset}
          sx={{ marginBottom: 3, marginTop: 3 }}
        />
      ) : null}
    </>
  );
};
