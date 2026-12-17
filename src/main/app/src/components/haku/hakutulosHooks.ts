import { useCallback, useMemo, useState } from 'react';

import { debounce } from '@mui/material';
import { keepPreviousData, useQuery, UseQueryOptions } from '@tanstack/react-query';
import {
  flow,
  pickBy,
  map,
  uniqBy,
  flatten,
  size,
  isEqual,
  keys,
  omit,
  forEach,
  some,
  merge,
} from 'lodash-es';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { match, P } from 'ts-pattern';

import {
  searchKoulutukset,
  searchOppilaitokset,
  autoCompleteSearch,
} from '#/src/api/konfoApi';
import {
  getCombinedQueryIsFetching,
  getCombinedQueryStatus,
} from '#/src/components/common/QueryResultWrapper/queryResultUtils';
import { useAppDispatch, useAppSelector } from '#/src/hooks/reduxHooks';
import { useCurrentPage } from '#/src/store/reducers/appSlice';
import {
  setKoulutusOffset,
  setOppilaitosOffset,
  setSize,
  setSortOrder,
  setSelectedTab,
  setRajainValues as setReduxRajainValues,
  navigateToHaku,
  resetPagination,
  setSort,
  setOrder,
  clearRajainValues as clearReduxRajainValues,
  setKeyword,
  setDraftKeyword,
  RajainValues,
} from '#/src/store/reducers/hakutulosSlice';
import {
  getRajainValues,
  getIsAnyFilterSelected,
  getKeyword,
  getDraftKeyword,
  getKoulutusOffset,
  getKoulutusPage,
  getOppilaitosOffset,
  getOppilaitosPage,
  getOrder,
  getSelectedTab,
  getSize,
  getSort,
  getSortOrder,
  getHakuParams,
  createHakuUrl,
  getRajainParams,
  getSearchRequestParams,
} from '#/src/store/reducers/hakutulosSliceSelector';
import { isRajainActive, getRajainValueInUIFormat } from '#/src/tools/filters';
import { RajainName, ReduxTodo, TODOType } from '#/src/types/common';
import { isCompositeRajainId } from '#/src/types/SuodatinTypes';

import { RajainOptions } from '../koulutus/ToteutusList';

type Pagination = {
  size?: number;
  total?: number;
  offset?: number;
};

type SearchQueryOptions = Omit<UseQueryOptions<TODOType>, 'queryKey' | 'queryFn'>;

const createSearchQueryHook =
  <T>(
    key: string,
    fn: (params: T, signal?: AbortSignal) => any,
    defaultOptions: SearchQueryOptions = {}
  ) =>
  (requestParams: T, options: SearchQueryOptions = {}) =>
    useQuery<TODOType>({
      ...merge({}, defaultOptions, options),
      queryKey: [key, requestParams],
      queryFn: ({ signal }) => fn(requestParams, signal),
    });

const useKoulutusSearch = createSearchQueryHook('searchKoulutukset', searchKoulutukset, {
  placeholderData: keepPreviousData,
  refetchOnMount: false,
  refetchOnWindowFocus: false,
});

const useOppilaitosSearch = createSearchQueryHook(
  'searchOppilaitokset',
  searchOppilaitokset,
  {
    placeholderData: keepPreviousData,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  }
);

const useAutoCompleteQuery = (requestParams: any) =>
  useQuery({
    queryKey: ['autoCompleteSearch', requestParams],
    queryFn: () => autoCompleteSearch(requestParams),
    enabled: size(requestParams.searchPhrase) >= 3,
  });

export const useAutoComplete = () => {
  const rajainParams = useSelector(getRajainParams);
  const keyword = useSelector(getKeyword);

  const [searchPhrase, setSearchPhrase] = useState<string>(() => keyword);

  const { data, isFetching, status } = useAutoCompleteQuery({
    ...rajainParams,
    searchPhrase,
  });

  const setSearchPhraseDebounced = useMemo(
    () => debounce(setSearchPhrase, 300),
    [setSearchPhrase]
  );

  return useMemo(
    () => ({
      setSearchPhraseDebounced: setSearchPhraseDebounced,
      status,
      isFetching,
      data,
    }),
    [setSearchPhraseDebounced, isFetching, data, status]
  );
};

const isOnPageWithHaku = (currentPage?: string) =>
  currentPage !== undefined && ['', 'haku', 'ohjaava-haku'].includes(currentPage);

export const useSearch = () => {
  const isAnyRajainSelected = useSelector(getIsAnyFilterSelected);
  const pageSize = useSelector(getSize);
  const koulutusOffset = useSelector(getKoulutusOffset);
  const oppilaitosOffset = useSelector(getOppilaitosOffset);

  const requestParams = useSelector(getSearchRequestParams);
  const { keyword } = requestParams;
  const draftKeyword = useSelector(getDraftKeyword);

  const koulutusPage = useSelector(getKoulutusPage);
  const oppilaitosPage = useSelector(getOppilaitosPage);

  const currentPage = useCurrentPage();

  const { searchTab: selectedTab, setSearchTab } = useSearchTab();

  const koulutusQueryResult = useKoulutusSearch(
    { page: koulutusPage, ...requestParams },
    {
      enabled: isOnPageWithHaku(currentPage),
    }
  );

  const { data: koulutusData = {} } = koulutusQueryResult;

  const oppilaitosQueryResult = useOppilaitosSearch(
    {
      page: oppilaitosPage,
      ...requestParams,
    },
    {
      enabled: isOnPageWithHaku(currentPage),
    }
  );

  const { data: oppilaitosData } = oppilaitosQueryResult;

  const status = getCombinedQueryStatus([koulutusQueryResult, oppilaitosQueryResult]);

  const isFetching = getCombinedQueryIsFetching([
    koulutusQueryResult,
    oppilaitosQueryResult,
  ]);

  const dispatch = useDispatch();

  const pagination = useMemo(() => {
    switch (selectedTab) {
      case 'koulutus':
        return {
          size: pageSize,
          total: koulutusData?.total ?? 0,
          offset: koulutusOffset,
        };
      case 'oppilaitos':
        return {
          size: pageSize,
          total: oppilaitosData?.total ?? 0,
          offset: oppilaitosOffset,
        };
      default:
        return {
          size: pageSize,
          total: 0,
          offset: 0,
        };
    }
  }, [
    koulutusData,
    oppilaitosData,
    koulutusOffset,
    oppilaitosOffset,
    selectedTab,
    pageSize,
  ]);

  const navigate = useNavigate();

  const goToSearchPage = useCallback(
    () => dispatch(navigateToHaku({ navigate }) as ReduxTodo),
    [dispatch, navigate]
  );

  const setPagination = useCallback(
    (newPagination?: Pagination) => {
      const { size: _size, offset } = newPagination ?? {};
      dispatch(setSize({ newSize: _size }));
      if (offset != null) {
        if (selectedTab === 'koulutus') {
          dispatch(setKoulutusOffset({ offset }));
        } else if (selectedTab === 'oppilaitos') {
          dispatch(setOppilaitosOffset({ offset }));
        }
      }
      if (currentPage === 'haku') {
        goToSearchPage();
      }
    },
    [dispatch, selectedTab, currentPage, goToSearchPage]
  );

  const clearRajainValues = useCallback(() => {
    dispatch(clearReduxRajainValues());
    dispatch(resetPagination());
    if (currentPage === 'haku') {
      goToSearchPage();
    }
  }, [dispatch, currentPage, goToSearchPage]);

  const resetPaginationCb = useCallback(() => dispatch(resetPagination()), [dispatch]);

  const setKeywordCb = useCallback(
    (k: string) => dispatch(setKeyword({ keyword: k })),
    [dispatch]
  );

  const setDraftKeywordCb = useCallback(
    (k: string) => dispatch(setDraftKeyword({ keyword: k })),
    [dispatch]
  );

  const setRajainValues = useCallback(
    (changes: any) => {
      dispatch(setReduxRajainValues(changes));
      if (currentPage === 'haku') {
        goToSearchPage();
      }
    },
    [dispatch, goToSearchPage, currentPage]
  );

  const rajainOptions =
    selectedTab === 'koulutus' ? koulutusData?.filters : oppilaitosData?.filters;

  const rajainValues = useSelector(getRajainValues);

  return {
    keyword,
    draftKeyword,
    setKeyword: setKeywordCb,
    setDraftKeyword: setDraftKeywordCb,
    isFetching,
    isAnyRajainSelected,
    status,
    koulutusData,
    oppilaitosData,
    pagination,
    setPagination,
    resetPagination: resetPaginationCb,
    setRajainValues,
    clearRajainValues,
    selectedTab,
    setSelectedTab: setSearchTab,
    goToSearchPage,
    rajainOptions,
    rajainValues,
  };
};

export const useSelectedFilters = (
  rajainOptions: RajainOptions,
  rajainValues: Partial<RajainValues>
) => {
  const selectedFiltersWithAlakoodit = useMemo(() => {
    const compositeFilters = keys(rajainOptions).filter((k) => isCompositeRajainId(k));
    const compositeFlattened: Record<
      string,
      Array<string> | boolean | Record<string, number>
    > = {};
    forEach(compositeFilters, (v) => {
      for (const subKey in rajainOptions[v]) {
        compositeFlattened[subKey] = rajainOptions[v][subKey];
      }
    });
    const withCompositeFlattened = {
      ...omit(rajainOptions, compositeFilters),
      ...compositeFlattened,
    };

    return flow(
      (vals) =>
        pickBy(vals, (v, k) =>
          match(v)
            .with(P.array(P.string), (arr) => arr.length > 0)
            .with(
              {
                [`${k}_min`]: P.number,
                [`${k}_max`]: P.number,
              },
              (obj) => some(Object.values(obj), (nbr) => nbr > 0)
            )
            .with({ [`${k}_max`]: P.select(P.number) }, (nbr) => nbr > 0)
            .otherwise((bool) => bool === true)
        ),
      Object.keys,
      (ks: Array<RajainName>) =>
        map(ks, (filterId) =>
          Object.values(
            getRajainValueInUIFormat(
              withCompositeFlattened as any,
              rajainValues,
              filterId
            )
          )
        ),
      flatten,
      (flatted) => uniqBy(flatted, 'id')
    )(rajainValues);
  }, [rajainOptions, rajainValues]);

  const selectedFiltersFlatList = useMemo(
    () =>
      selectedFiltersWithAlakoodit
        .flatMap((v: any) => [v, ...(v.alakoodit || [])])
        .filter((v: any) => isRajainActive(v)),
    [selectedFiltersWithAlakoodit]
  ); // Alakoodilistoissa voi olla valitsemattomia koodeja

  return {
    flat: selectedFiltersFlatList,
    withAlakoodit: selectedFiltersWithAlakoodit,
  };
};

export const useAllSelectedFilters = () => {
  const { koulutusData } = useSearch();
  const koulutusRajainOptions = koulutusData.filters;

  const rajainValues = useSelector(getRajainValues, isEqual);

  return useSelectedFilters(koulutusRajainOptions, rajainValues);
};

const useDispatchCb = (fn: (x: any) => any, options: { syncUrl?: boolean } = {}) => {
  const dispatch = useAppDispatch();
  const currentPage = useCurrentPage();
  const navigate = useNavigate();
  return useCallback(
    (props: unknown) => {
      dispatch(fn(props));
      if (options?.syncUrl && currentPage === 'haku') {
        dispatch(navigateToHaku({ navigate }));
      }
    },
    [dispatch, fn, currentPage, options, navigate]
  );
};

export const useSearchSortOrder = () => {
  const sort = useSelector(getSort);
  const order = useSelector(getOrder);
  const sortOrder = useSelector(getSortOrder);

  const setSortCb = useDispatchCb(setSort, { syncUrl: true });
  const setOrderCb = useDispatchCb(setOrder, { syncUrl: true });
  const setSortOrderCb = useDispatchCb(setSortOrder, { syncUrl: true });

  return {
    sort,
    order,
    sortOrder,
    setSort: setSortCb,
    setOrder: setOrderCb,
    setSortOrder: setSortOrderCb,
  };
};

export const useSearchTab = () => {
  const searchTab = useSelector(getSelectedTab);
  const dispatch = useAppDispatch();

  const setSearchTab = useCallback(
    (tab: 'koulutus' | 'oppilaitos') => dispatch(setSelectedTab({ newSelectedTab: tab })),
    [dispatch]
  );

  return {
    searchTab,
    setSearchTab,
  };
};

export const useHakuUrl = (keyword: string, tab: 'koulutus' | 'oppilaitos') => {
  const { hakuParams } = useAppSelector(getHakuParams);
  // Kieli i18n:stä, koska polussa ei ole kieltä kaikilla sivuilla (esim. NotFound /foo)
  const { i18n } = useTranslation();

  return createHakuUrl(keyword, { ...hakuParams, tab }, i18n.language);
};
