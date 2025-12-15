import React, { useId } from 'react';
import classNames from 'classnames';
import './RadioButton.scss';

const RadioButton = ({
  value,
  checked,
  onChange,
  name,
  label,
  className = '',
}) => {
  const id = useId();

  return (
    <label
      className={classNames('radio-button', className)}
      htmlFor={id}
    >
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="radio-button__input"
        aria-checked={checked}
      />
      <span className="radio-button__text">{label}</span>
    </label>
  );
};

export default RadioButton;

