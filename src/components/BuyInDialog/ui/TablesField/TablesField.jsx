import React, { useState, useEffect, useId } from 'react';
import Button from '../../../Button/Button';
import './TablesField.scss';

const MIN_TABLES = 1;

const clampTables = (value) => {
  return Math.max(MIN_TABLES, value);
};

const TablesField = ({ value, onChange }) => {
  const [inputValue, setInputValue] = useState(value.toString());

  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    const numValue = parseInt(newValue, 10);
    if (!Number.isNaN(numValue) && numValue >= MIN_TABLES) {
      onChange(numValue);
    }
  };

  const handleInputBlur = () => {
    const numValue = parseInt(inputValue, 10);
    const clamped = clampTables(Number.isNaN(numValue) ? MIN_TABLES : numValue);
    onChange(clamped);
  };

  const handleDecrement = () => {
    if (value > MIN_TABLES) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    onChange(value + 1);
  };

  const inputId = useId();

  return (
    <div className="tables-field">
      <div className="tables-field__controls">
        <Button
          variant="secondary"
          fontSize={26}
          onClick={handleDecrement}
          disabled={value <= MIN_TABLES}
          aria-label="Decrease number of tables"
          aria-controls={inputId}
          className="tables-field__button"
        >
          -
        </Button>
        <div className="tables-field__input-wrapper amount-field__input-wrapper">
          <label htmlFor={inputId} className="amount-field__floating-label">
            Number of tables
          </label>
          <input
            type="number"
            id={inputId}
            className="amount-field__input tables-field__input"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            min={MIN_TABLES}
            aria-label="Number of tables"
            aria-valuemin={MIN_TABLES}
            aria-valuenow={value}
          />
        </div>
        <Button
          variant="secondary"
          fontSize={26}
          onClick={handleIncrement}
          aria-label="Increase number of tables"
          aria-controls={inputId}
          className="tables-field__button"
        >
          +
        </Button>
      </div>
    </div>
  );
};

export default TablesField;

