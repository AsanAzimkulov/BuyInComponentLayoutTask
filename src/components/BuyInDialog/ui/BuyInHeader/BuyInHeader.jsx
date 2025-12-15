import React from 'react';
import closeIcon from '../../../../assets/icon-close.svg';
import './BuyInHeader.scss';

const BuyInHeader = () => {
  return (
    <div className="buy-in-header">
      <h2 className="buy-in-header__title">Buy-In</h2>
      <button
        type="button"
        className="buy-in-header__close"
        aria-label="Close"
      >
        <img
          src={closeIcon}
          alt="Close"
          className="buy-in-header__close-icon"
        />
      </button>
    </div>
  );
};

export default BuyInHeader;

