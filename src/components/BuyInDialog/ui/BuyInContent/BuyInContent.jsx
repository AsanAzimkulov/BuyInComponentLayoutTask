import React from 'react';
import MoneyTypeRadioGroup from '../MoneyTypeRadioGroup/MoneyTypeRadioGroup';
import GameInfo from '../GameInfo/GameInfo';
import BalanceInfo from '../BalanceInfo/BalanceInfo';
import AmountField from '../AmountField/AmountField';
import TablesField from '../TablesField/TablesField';
import ChargeAmount from '../ChargeAmount/ChargeAmount';
import Button from '../../../Button/Button';
import './BuyInContent.scss';

const BuyInContent = ({
  moneyType,
  onMoneyTypeChange,
  amount,
  onAmountChange,
  numberOfTables,
  onNumberOfTablesChange,
}) => {
  return (
    <div className="buy-in-content">
      <MoneyTypeRadioGroup
        value={moneyType}
        onChange={onMoneyTypeChange}
      />
      <div className="buy-in-content__divider" />
      <GameInfo />
      <BalanceInfo moneyType={moneyType} />
      <ChargeAmount amount={amount} />
      <AmountField
        value={amount}
        onChange={onAmountChange}
      />
      <Button
        variant="secondary"
        fontSize={14}
        className="buy-in-content__auto-button"
      >
        Auto Buy-In and Auto Rebuy
      </Button>
      <TablesField
        value={numberOfTables}
        onChange={onNumberOfTablesChange}
      />
    </div>
  );
};

export default BuyInContent;

