import React from 'react';
import './RadioButton.css';

export interface RadioButtonProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /**
   * Label text for the radio button
   */
  label: string;
  /**
   * Whether the radio button is checked
   */
  checked?: boolean;
  /**
   * Value of the radio button
   */
  value: string;
}

/**
 * RadioButton component - Individual radio button with label
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Proper label association
 * - Keyboard navigation support
 */
export const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  checked,
  value,
  id,
  name,
  className = '',
  ...props
}) => {
  const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`aurora-radio-button ${className}`.trim()}>
      <input
        type="radio"
        id={radioId}
        name={name}
        value={value}
        checked={checked}
        className="aurora-radio-button__input"
        {...props}
      />
      <label htmlFor={radioId} className="aurora-radio-button__label">
        {label}
      </label>
    </div>
  );
};

export default RadioButton;

