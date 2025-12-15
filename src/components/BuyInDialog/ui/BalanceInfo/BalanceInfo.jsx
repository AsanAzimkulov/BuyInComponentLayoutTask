import React from 'react';
import './BalanceInfo.scss';

const BalanceInfo = ({ moneyType }) => {
  return (
    <div className="balance-info">
      <div className="balance-info__block">
        <div className="balance-info__row">
          <span className="balance-info__label">Real money:</span>
          <span className="balance-info__value">$80</span>
        </div>
        {moneyType === 'cash' && (
          <div className="balance-info__row balance-info__row--active">
            <span className="balance-info__label">Cash money:</span>
            <span className="balance-info__value">C$150</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BalanceInfo;


