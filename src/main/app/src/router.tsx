import qs from 'query-string';
import {
  createBrowserRouter,
  LoaderFunctionArgs,
  Outlet,
  RouteObject,
} from 'react-router-dom';

import { App } from '#/src/App';
import { colors } from '#/src/colors';
import { DefaultLayout } from '#/src/components/common/DefaultLayout';
import { OphThemeRoute } from '#/src/components/common/OphThemeRoute';
import { SubpageSearch } from '#/src/components/haku/SubpageSearch';
import { HakuPage } from '#/src/components/haku/HakuPage';
import { KielitutkinnotPage } from '#/src/pages/kielitutkinnot/KielitutkinnotPage';
import { KoulutukseenHakeutuminenPage } from '#/src/pages/koulutukseen-hakeutuminen/KoulutukseenHakeutuminenPage';
import { KoulutusPage } from '#/src/components/koulutus/KoulutusPage';
import { OhjaavaHakuPage } from '#/src/components/ohjaava-haku/OhjaavaHakuPage';
import { OppilaitosPage } from '#/src/components/oppilaitos/OppilaitosPage';
import { Sisaltohaku } from '#/src/components/Sisaltohaku';
import { SivuRouter } from '#/src/components/sivu/SivuRouter';
import { SuosikitPage } from '#/src/components/SuosikitPage';
import { SuosikitVertailuPage } from '#/src/components/SuosikitVertailuPage';
import { ToteutusPage } from '#/src/components/toteutus/ToteutusPage';
import { TranslatedRoute } from '#/src/components/TranslatedRoute';
import { OpintopolkuEtusivu } from '#/src/pages/opintopolku-etusivu/OpintopolkuEtusivu';
import {
  ValintaperustePage,
  ValintaperustePreviewPage,
} from '#/src/components/valintaperusteet/ValintaperustePage';
import { InitGate } from '#/src/InitGate';
import { NotFound } from '#/src/NotFound';
import { ScrollToTop } from '#/src/ScrollToTop';
import { store } from '#/src/store';
import {
  clearRajainValues,
  setKeyword,
  urlParamsChanged,
} from '#/src/store/reducers/hakutulosSlice';
import { TutuLaskeutumissivu } from '#/src/pages/tutu-laskeutumissivu/TutuLaskeutumissivu';

import { KONFO_BASE_PATH } from '#/src/tools/paths';
import { TutuOpas } from './components/tutu-opas/TutuOpas';
import { OPINTOPOLKU_ETUSIVU_MAX_WIDTH } from './pages/common/utils';

// Ajetaan aina kun etusivulle navigoidaan (myös selaimen takaisin/eteenpäin-napeilla),
// eli hakutulosvalinnat ovat tyhjät ennen kuin sivu renderöityy - ei vaadi erillistä efektiä.
const resetHakuStateLoader = () => {
  store.dispatch(setKeyword({ keyword: '' }));
  store.dispatch(clearRajainValues());
  return null;
};

// Synkataan URL:n keyword- ja search-parametrit reduxiin ennen kuin haku-sivu renderöityy,
// jolloin suodattimet/hakukenttä eivät välillä näytä väärää (edellistä) tilaa.
const syncHakuParamsLoader = ({ request, params }: LoaderFunctionArgs) => {
  const search = qs.parse(new URL(request.url).search, { parseNumbers: true });
  store.dispatch(urlParamsChanged({ keyword: params.keyword, search }));
  return null;
};

// Opintopolun etusivun ja laskeutumissivujen yhteinen ulkoasu
const opintopolkuLayout = (
  <OphThemeRoute>
    <DefaultLayout
      contentMaxWidth={OPINTOPOLKU_ETUSIVU_MAX_WIDTH}
      pageMaxWidth={OPINTOPOLKU_ETUSIVU_MAX_WIDTH}
      backgroundColor={colors.backgroundGrey}
    />
  </OphThemeRoute>
);

const routes: Array<RouteObject> = [
  {
    element: (
      <InitGate>
        <ScrollToTop />
        <App />
      </InitGate>
    ),
    children: [
      {
        path: ':lng?',
        element: <TranslatedRoute />,
        children: [
          {
            element: opintopolkuLayout,
            children: [
              {
                index: true,
                element: <OpintopolkuEtusivu />,
                loader: resetHakuStateLoader,
              },
            ],
          },
        ],
      },
      // Konfon sivut ovat konfo-polun alla, esim. /konfo/fi/haku
      {
        path: 'konfo/:lng?',
        element: <TranslatedRoute basePath={KONFO_BASE_PATH} />,
        children: [
          // Laskeutumissivut käyttävät etusivun asettelua, mutta ovat konfo-polun alla
          {
            element: opintopolkuLayout,
            children: [
              // Konfon etusivu on koulutukseen hakeutumisen laskeutumissivu
              {
                index: true,
                element: <KoulutukseenHakeutuminenPage />,
                loader: resetHakuStateLoader,
              },
              {
                path: 'kielitutkinnot',
                element: <KielitutkinnotPage />,
              },
              {
                path: 'tutkintojen-tunnustaminen',
                element: <TutuLaskeutumissivu />,
              },
            ],
          },
          {
            element: (
              <OphThemeRoute>
                <DefaultLayout
                  contentMaxWidth={OPINTOPOLKU_ETUSIVU_MAX_WIDTH}
                  pageMaxWidth={OPINTOPOLKU_ETUSIVU_MAX_WIDTH}
                />
              </OphThemeRoute>
            ),
            children: [
              {
                path: 'tutkintojen-tunnustaminen/tutkintojen-tunnustamisen-palveluopas',
                element: <TutuOpas />,
              },
            ],
          },
          {
            element: <DefaultLayout />,
            children: [
              { path: 'sisaltohaku', element: <Sisaltohaku /> },
              { path: 'ohjaava-haku', element: <OhjaavaHakuPage /> },
              {
                element: (
                  <>
                    <div style={{ margin: 'auto', maxWidth: '1600px' }}>
                      <SubpageSearch />
                    </div>
                    <Outlet />
                  </>
                ),
                children: [
                  { path: 'suosikit', element: <SuosikitPage /> },
                  { path: 'suosikit/vertailu', element: <SuosikitVertailuPage /> },
                  {
                    path: 'haku/:keyword?',
                    element: <HakuPage />,
                    loader: syncHakuParamsLoader,
                  },
                  { path: 'koulutus/:oid', element: <KoulutusPage /> },
                  { path: 'oppilaitos/:oid', element: <OppilaitosPage /> },
                  {
                    path: 'oppilaitososa/:oid',
                    element: <OppilaitosPage oppilaitosOsa />,
                  },
                  { path: 'toteutus/:oid', element: <ToteutusPage /> },
                  { path: 'sivu/:id', element: <SivuRouter /> },
                  {
                    path: 'hakukohde/:hakukohdeOid/valintaperuste',
                    element: <ValintaperustePage />,
                  },
                  {
                    path: 'valintaperuste/:valintaperusteId',
                    element: <ValintaperustePreviewPage />,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        element: <DefaultLayout hairiotiedoteVisible={false} />,
        children: [{ path: '*', element: <NotFound /> }],
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
