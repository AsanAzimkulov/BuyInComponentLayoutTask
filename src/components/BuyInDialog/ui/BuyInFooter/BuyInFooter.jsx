import React from 'react';
import Button from '../../../Button/Button';
import './BuyInFooter.scss';

const BuyInFooter = ({ onCancel, onOk }) => {
  return (
    <div className="buy-in-footer">
      <Button variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button variant="primary" onClick={onOk}>
        Ok
      </Button>
    </div>
  );
};

export default BuyInFooter;

