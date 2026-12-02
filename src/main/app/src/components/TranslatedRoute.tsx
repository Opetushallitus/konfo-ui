import { useEffect } from 'react';

import Cookies from 'js-cookie';
import { includes } from 'lodash-es';
import { useTranslation } from 'react-i18next';
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';

import { supportedLanguages } from '#/src/tools/i18n';

// basePath: polku, jonka jälkeen kieli on (esim. '/konfo' => /konfo/fi/haku)
export const TranslatedRoute = ({ basePath = '' }: { basePath?: string }) => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const params = useParams();
  const selectedLanguage = params?.lng;
  const isSupportedLanguageSelected = includes(supportedLanguages, selectedLanguage);

  useEffect(() => {
    if (selectedLanguage && isSupportedLanguageSelected) {
      i18n.changeLanguage(selectedLanguage);
      Cookies.set('lang', selectedLanguage, {
        expires: 1800,
        path: '/',
      });
    }
  }, [i18n, selectedLanguage, isSupportedLanguageSelected]);

  if (!isSupportedLanguageSelected) {
    const langCookie = Cookies.get('lang');
    const newLocation = {
      ...location,
      pathname: `${basePath}/${langCookie ?? 'fi'}${location.pathname.slice(basePath.length)}`,
    };

    return <Navigate to={newLocation} replace />;
  }

  return <Outlet />;
};
