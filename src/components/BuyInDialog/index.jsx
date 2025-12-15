import React, { useState } from 'react';
import Dialog from '../Dialog/Dialog';
import BuyInHeader from './ui/BuyInHeader/BuyInHeader';
import BuyInContent from './ui/BuyInContent/BuyInContent';
import BuyInFooter from './ui/BuyInFooter/BuyInFooter';

const BuyInDialog = () => {
  const [moneyType, setMoneyType] = useState('real');
  const [amount, setAmount] = useState(0.5);
  const [numberOfTables, setNumberOfTables] = useState(1);

  const handleCancel = () => {
    alert('Canceled');
  };

  const handleOk = () => {
    alert(
      JSON.stringify(
        {
          amount,
          moneyType,
          numberOfTables,
        },
        null,
        2,
      ),
    );
  };

  return (
    <Dialog
      header={<BuyInHeader />}
      footer={
        <BuyInFooter
          onCancel={handleCancel}
          onOk={handleOk}
        />
      }
    >
      <BuyInContent
        moneyType={moneyType}
        onMoneyTypeChange={setMoneyType}
        amount={amount}
        onAmountChange={setAmount}
        numberOfTables={numberOfTables}
        onNumberOfTablesChange={setNumberOfTables}
      />
    </Dialog>
  );
};

export default BuyInDialog;

