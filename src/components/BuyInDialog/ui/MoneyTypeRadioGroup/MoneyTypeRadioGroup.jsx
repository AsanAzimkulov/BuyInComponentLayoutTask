import React, { useId } from 'react';
import RadioButton from '../../../RadioButton/RadioButton';
import './MoneyTypeRadioGroup.scss';

const MoneyTypeRadioGroup = ({ value, onChange }) => {
  const groupName = useId();

  return (
    <div className="money-type-radio-group" role="radiogroup" aria-label="Money type selection">
      <RadioButton
        name={groupName}
        value="real"
        checked={value === 'real'}
        onChange={(e) => onChange(e.target.value)}
        label="Use real money"
      />
      <RadioButton
        name={groupName}
        value="cash"
        checked={value === 'cash'}
        onChange={(e) => onChange(e.target.value)}
        label="Use cash money"
      />
    </div>
  );
};

export default MoneyTypeRadioGroup;

