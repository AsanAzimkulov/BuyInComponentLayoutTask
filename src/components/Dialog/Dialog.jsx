import React from 'react';
import './Dialog.scss';

const Dialog = ({ header = null, footer = null, children }) => {
  return (
    <div className="dialog">
      <div className="dialog__overlay">
        <div className="dialog__container">
          {header}
          <div className="dialog__content">
            {children}
          </div>
          {footer}
        </div>
      </div>
    </div>
  );
};

export default Dialog;

