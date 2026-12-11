import { useId, useState } from 'react';

import { Typography } from '@mui/material';
import { sortBy, castArray, isEqual } from 'lodash-es';

import { SuodatinSlider } from './CustomizedMuiComponents';

type SliderMark = {
  value: number;
  label: string;
};

type SliderProps = {
  values: Array<number>;
  marks: Array<SliderMark>;
  min: number;
  max: number;
  labelFormatter: (numberVal: number) => string;
  onRangeCommit: (numberVals: Array<number>) => void;
  disabled?: boolean;
  sliderLabel?: string;
  // Kahvakohtainen saavutettava nimi, kun näkyvää sliderLabelia ei ole
  getAriaLabel?: (thumbIndex: number) => string;
  ariaValueText?: (value: number) => string;
};

export const NumberRangeSlider = ({
  values,
  marks,
  min,
  max,
  labelFormatter,
  onRangeCommit,
  disabled,
  sliderLabel,
  getAriaLabel,
  ariaValueText,
}: SliderProps) => {
  const labelId = useId();

  // Kontrolloitu tila: slideria ei saa renderöidä uudelleen (esim. key-propin vaihdolla) arvon
  // muuttuessa, koska silloin kahvan fokus katoaa (WCAG 3.2.2).
  const [value, setValue] = useState(values);
  const [prevValues, setPrevValues] = useState(values);
  // Synkataan ulkoa tulleet muutokset (esim. rajainten tyhjennys) paikalliseen tilaan
  if (!isEqual(values, prevValues)) {
    setPrevValues(values);
    setValue(values);
  }

  const handleSliderValueChange = (_e: Event, newValue: number | Array<number>) => {
    setValue(castArray(newValue));
  };

  const handleSliderValueCommit = (
    _e: React.SyntheticEvent | Event,
    newValue: number | Array<number>
  ) => {
    onRangeCommit(sortBy(castArray(newValue)));
  };

  return (
    <>
      {sliderLabel && (
        <Typography id={labelId} gutterBottom>
          {sliderLabel}
        </Typography>
      )}
      <SuodatinSlider
        {...(sliderLabel ? { 'aria-labelledby': labelId } : { getAriaLabel })}
        disabled={disabled}
        value={value}
        min={min}
        max={max}
        marks={marks}
        step={1}
        valueLabelDisplay="auto"
        valueLabelFormat={labelFormatter}
        onChange={handleSliderValueChange}
        onChangeCommitted={handleSliderValueCommit}
        getAriaValueText={ariaValueText}
      />
    </>
  );
};
