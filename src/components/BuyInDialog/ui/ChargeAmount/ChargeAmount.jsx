import React from 'react';
import cardIcon from '../../../../assets/icon-card.svg';
import InfoRow from '../../../InfoRow/InfoRow';

const ChargeAmount = ({ amount }) => {
  return (
    <InfoRow
      icon={cardIcon}
      label="You will be charged:"
      value={`$${amount.toFixed(3)}`}
    />
  );
};

export default ChargeAmount;

