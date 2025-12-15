import React from 'react';
import classNames from 'classnames';
import './Button.scss';

const Button = ({
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  fontSize = 16,
  children,
  ...props
}) => {
  return (
    <button
      type={type}
      className={classNames('button', `button--${variant}`, className)}
      onClick={onClick}
      disabled={disabled}
      style={{ fontSize: `${fontSize}px` }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

