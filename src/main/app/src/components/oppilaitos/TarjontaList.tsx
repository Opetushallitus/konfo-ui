import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { EntiteettiKortti } from '#/src/components/common/EntiteettiKortti';
import { OppilaitosKorttiLogo } from '#/src/components/common/KorttiLogo';
import { createMaterialIcon } from '#/src/components/common/MaterialIcon';
import { PageSection } from '#/src/components/common/PageSection';
import { Pagination } from '#/src/components/common/Pagination';
import { QueryResultWrapper } from '#/src/components/common/QueryResultWrapper';
import { RajainFiltersBar } from '#/src/components/suodattimet/RajainFiltersBar';
import { getOppilaitosTarjontaRajainOrder } from '#/src/tools/getOppilaitosTarjontaRajainOrder';

import { usePaginatedTarjonta } from './hooks';
import { TextWithBackground } from '../common/TextWithBackground';
import { useSelectedFilters } from '../haku/hakutulosHooks';

type Props = {
  oid: string;
  isOppilaitosOsa: boolean;
};

const PublicIcon = createMaterialIcon('public');
const HourglassIcon = createMaterialIcon('hourglass_empty');
const EuroSymbolIcon = createMaterialIcon('euro_symbol');

export const TarjontaList = ({ oid, isOppilaitosOsa }: Props) => {
  const { t } = useTranslation();
  const {
    queryResult,
    pagination,
    setPagination,
    rajainValues = {},
    setRajainValues,
    clearRajainValues,
  } = usePaginatedTarjonta({
    oid,
    isOppilaitosOsa,
    isTuleva: false,
  });

  const { data: tarjonta = {} as any, isLoading } = queryResult;
  const { values, total, rajainOptions = {} } = tarjonta;

  const allSelectedFilters = useSelectedFilters(rajainOptions, rajainValues);
  const someSelected = allSelectedFilters.flat.length > 0;
  const someValuesToShow = isLoading || values?.length > 0;

  const rajainOrder = getOppilaitosTarjontaRajainOrder({ rajainValues, rajainOptions });

  const scrollTargetId = 'tarjonta-list';
  const headingKey = isOppilaitosOsa
    ? 'toimipiste.toimipisteessa-jarjestettavatkoulutukset'
    : 'oppilaitos.oppilaitoksessa-jarjestettavat-koulutukset';
  const noFilteredResultsKey = isOppilaitosOsa
    ? 'toimipiste.ei-rajaimia-vastaavia-toteutuksia'
    : 'oppilaitos.ei-rajaimia-vastaavia-toteutuksia';
  const noResultsKey = isOppilaitosOsa
    ? 'toimipiste.ei-toteutuksia'
    : 'oppilaitos.ei-toteutuksia';

  return (
    <PageSection
      heading={t(headingKey)}
      headingProps={{
        id: scrollTargetId,
      }}>
      <RajainFiltersBar
        rajainOrder={rajainOrder}
        rajainOptions={rajainOptions}
        rajainValues={rajainValues}
        setRajainValues={setRajainValues!}
        clearRajainValues={clearRajainValues!}
        allSelectedFilters={allSelectedFilters}
        loading={isLoading}
        hitCount={total}
      />
      <Pagination total={total} pagination={pagination} setPagination={setPagination} />
      <QueryResultWrapper queryResult={queryResult}>
        {someValuesToShow ? (
          <Box
            sx={{
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              maxWidth: '900px',
            }}>
            {values?.map((toteutus: any) => (
              <Box key={toteutus?.toteutusOid}>
                <EntiteettiKortti
                  koulutustyyppi={toteutus?.tyyppi}
                  to={`/toteutus/${toteutus?.toteutusOid}`}
                  logoElement={<OppilaitosKorttiLogo image={toteutus?.kuva} alt="" />}
                  header={toteutus?.toteutusName}
                  kuvaus={toteutus?.description}
                  jarjestaaUrheilijanAmmKoulutusta={
                    toteutus?.jarjestaaUrheilijanAmmKoulutusta
                  }
                  wrapIconTexts={true}
                  iconTexts={[
                    [toteutus?.locations, PublicIcon],
                    [toteutus?.opetustapa, HourglassIcon],
                    [toteutus?.price, EuroSymbolIcon],
                    toteutus.hakuAuki
                      ? [
                          <TextWithBackground key="haku-kaynnissa">
                            {t('haku.hakukaynnissa')}
                          </TextWithBackground>,
                          undefined,
                        ]
                      : undefined,
                  ]}
                />
              </Box>
            ))}
          </Box>
        ) : (
          <Typography variant="body1" component="p">
            {t(someSelected ? noFilteredResultsKey : noResultsKey)}
          </Typography>
        )}
      </QueryResultWrapper>
      <Pagination
        total={total}
        pagination={pagination}
        setPagination={setPagination}
        scrollTargetId={scrollTargetId}
      />
    </PageSection>
  );
};
