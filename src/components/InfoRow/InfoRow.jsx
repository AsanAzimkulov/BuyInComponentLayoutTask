import React from 'react';
import classNames from 'classnames';
import './InfoRow.scss';

const InfoRow = ({ icon, label, value, valueClassName = '' }) => {
  return (
    <div className="info-row">
      <div className="info-row__left">
        <img src={icon} alt="" className="info-row__icon" />
        <span className="info-row__label">{label}</span>
      </div>
      <div className={classNames('info-row__value', valueClassName)}>
        {value}
      </div>
    </div>
  );
};

export default InfoRow;

