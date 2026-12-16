import { Box, Typography } from '@mui/material';
import { OphButton, OphLink } from '@opetushallitus/oph-design-system';
import { useTranslation } from 'react-i18next';

import { Dispatch, useState } from 'react';
import { LanguageCode } from '#/src/types/common';
import { useLanguageState } from '#/src/hooks';
import { isEmpty } from 'lodash-es';
import { useTheme } from '@mui/system';
import parse, { Element, DOMNode, domToReact, Text } from 'html-react-parser';
import { ErrorMessage } from '#/src/components/common/ErrorMessage';
import { ExternalLink } from '#/src/components/common/ExternalLink';
import { isAbsoluteKonfoUrl } from '#/src/components/common/localizeHref';
import { SmartLink } from '#/src/components/common/SmartLink';
import { NavigationButton } from '../components/NavigationButton';
import { AnswerOptions } from '../components/AnswerOptions';
import { StepHeading } from '../components/StepHeading';
import { TutuObject } from '../types';
import { getTutuTranslation } from '../utils';

const parseTranslationBody = (language: LanguageCode, translationBody: string) => {
  return parse(translationBody, {
    replace(domNode: DOMNode) {
      if (domNode instanceof Element && domNode.name === 'a') {
        if (domNode?.attribs?.href?.startsWith('/node')) {
          domNode.attribs.href = `https://oph.fi/${language}${domNode.attribs.href}`;
        }

        // SmartLink muuttaa absoluuttiset Konfo-linkit sovelluksen sisäisiksi poluiksi.
        if (isAbsoluteKonfoUrl(domNode.attribs.href)) {
          return (
            <OphLink
              component={SmartLink}
              href={domNode.attribs.href}
              iconVisible={false}
              variant="body1">
              {domToReact(domNode.children as Array<Text>)}
            </OphLink>
          );
        } else {
          return (
            <ExternalLink href={domNode.attribs.href}>
              {domToReact(domNode.children as Array<Text>)}
            </ExternalLink>
          );
        }
      }
    },
  });
};

export const QuestionPage = ({
  setIsStartPage,
  tutuConfigObjects,
}: {
  setIsStartPage: Dispatch<boolean>;
  tutuConfigObjects: Array<TutuObject>;
}) => {
  const [lng] = useLanguageState();
  const { t } = useTranslation();
  const theme = useTheme();

  const frontPageObject = tutuConfigObjects.find((obj: TutuObject) => obj.is_frontpage);
  const [currentObject, setCurrentObject] = useState<TutuObject | undefined>(
    frontPageObject
  );

  const translation = getTutuTranslation(currentObject, lng);
  const answerOptions = translation?.answers;
  const parsedBody = parseTranslationBody(
    (lng ?? 'fi') as LanguageCode,
    translation?.body || ''
  );

  const goBackToStart = () => {
    setIsStartPage(true);
    window.scrollTo(0, 0);
  };

  if (!translation) {
    return <ErrorMessage onRetry={goBackToStart} />;
  }

  const headingId = 'tutu-opas-kysymys';
  const optionsLabelId = 'valitse-yksi-label';
  return (
    <>
      <StepHeading
        id={headingId}
        focusKey={currentObject?.id}
        sx={{ marginBottom: theme.spacing(3) }}>
        {translation?.question}
      </StepHeading>

      {isEmpty(answerOptions) ? (
        <>
          <Box>{parsedBody}</Box>
          <NavigationButton
            variant="contained"
            onClick={goBackToStart}
            sx={{ marginTop: theme.spacing(1.5) }}>
            {t('tutu.aloita-alusta')}
          </NavigationButton>
        </>
      ) : (
        <>
          <Box>{parsedBody}</Box>
          <Typography id={optionsLabelId} sx={{ marginBottom: theme.spacing(2) }}>
            {t('tutu.tutu-opas.valitse-yksi')}
          </Typography>
          <AnswerOptions
            answerOptions={answerOptions}
            setCurrentObject={setCurrentObject}
            tutuConfigObjects={tutuConfigObjects}
            // Vastausryhmän nimenä kysymys ja "Valitse yksi"
            labelId={`${headingId} ${optionsLabelId}`}
          />
          <OphButton onClick={goBackToStart}>{t('tutu.aloita-alusta')}</OphButton>
        </>
      )}
    </>
  );
};
