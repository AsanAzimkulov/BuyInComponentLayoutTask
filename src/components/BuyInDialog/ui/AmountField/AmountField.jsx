import React, { useEffect, useState, useRef, useId } from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import '../../../../styles/rc-slider-overrides.scss';
import Button from '../../../Button/Button';
import './AmountField.scss';

const MIN_AMOUNT = 0.5;
const MAX_AMOUNT = 50;

const clampAmount = (value) => {
  return Math.max(MIN_AMOUNT, Math.min(MAX_AMOUNT, value));
};

const AmountField = ({ value, onChange }) => {
  const clampedValue = clampAmount(value);
  
  const [inputValue, setInputValue] = useState(clampedValue.toString());
  const prevValueRef = useRef(value);

  useEffect(() => {
    const clamped = clampAmount(value);
    
    if (prevValueRef.current !== value) {
      setInputValue(clamped.toString());
      prevValueRef.current = value;
      
      if (Math.abs(clamped - value) > 0.001) {
        onChange(clamped);
      }
    }
  }, [value, onChange]);

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    
    if (newValue === '' || newValue === '-' || newValue === '.' || newValue === '-.') {
      setInputValue(newValue);
      return;
    }

    const numValue = parseFloat(newValue);
    
    if (!Number.isNaN(numValue)) {
      const clamped = clampAmount(numValue);
      setInputValue(clamped.toString());
      onChange(clamped);
    } else {
      setInputValue(newValue);
    }
  };

  const handleInputBlur = () => {
    const numValue = parseFloat(inputValue);
    const clamped = clampAmount(Number.isNaN(numValue) ? MIN_AMOUNT : numValue);
    setInputValue(clamped.toString());
    onChange(clamped);
  };

  const handleSliderChange = (newValue) => {
    const clamped = clampAmount(newValue);
    onChange(clamped);
  };

  const handleMinClick = () => {
    onChange(MIN_AMOUNT);
  };

  const handleMaxClick = () => {
    onChange(MAX_AMOUNT);
  };

  const inputId = useId();

  return (
    <div className="amount-field">
      <div className="amount-field__controls">
        <Button
          variant="primary"
          onClick={handleMinClick}
          aria-label="Set minimum amount to $0.5"
          className="amount-field__button"
        >
          Min $0.5
        </Button>
        <div className="amount-field__input-wrapper">
          <label htmlFor={inputId} className="amount-field__floating-label">
            Amount
          </label>
          <span className="amount-field__currency" aria-hidden="true">$</span>
          <input
            type="number"
            id={inputId}
            className="amount-field__input"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            min={MIN_AMOUNT}
            max={MAX_AMOUNT}
            step="0.1"
            aria-label="Amount"
            aria-valuemin={MIN_AMOUNT}
            aria-valuemax={MAX_AMOUNT}
            aria-valuenow={clampedValue}
          />
        </div>
        <Button
          variant="primary"
          onClick={handleMaxClick}
          aria-label="Set maximum amount to $50"
          className="amount-field__button"
        >
          Max $50
        </Button>
      </div>
      <div className="amount-field__slider-wrapper">
        <Slider
          min={MIN_AMOUNT}
          max={MAX_AMOUNT}
          value={clampedValue}
          onChange={handleSliderChange}
          step={0.1}
          aria-labelledby={inputId}
        />
      </div>
    </div>
  );
};

export default AmountField;

