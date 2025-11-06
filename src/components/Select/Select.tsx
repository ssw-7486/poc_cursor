import React from 'react';
import { Icon } from '../Icon';
import './Select.css';

export interface SelectOption {
  /**
   * Option value
   */
  value: string;
  /**
   * Option label
   */
  label: string;
  /**
   * Whether the option is disabled
   * @default false
   */
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /**
   * Array of select options
   */
  options: SelectOption[];
  /**
   * Select size
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Error message to display
   */
  error?: string;
  /**
   * Whether the field has been touched
   */
  touched?: boolean;
  /**
   * Optional icon on the right side (e.g., calendar)
   */
  iconRight?: React.ReactNode;
}

/**
 * Select component - Dropdown select with options
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Keyboard navigation support
 * - Error state handling
 * - Optional right-side icon
 */
export const Select: React.FC<SelectProps> = ({
  options,
  size = 'medium',
  error,
  touched,
  iconRight,
  className = '',
  id,
  ...props
}) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = error ? `${selectId}-error` : undefined;
  const hasError = touched && error;

  const selectClasses = [
    'aurora-select',
    `aurora-select--${size}`,
    hasError && 'aurora-select--error',
    iconRight && 'aurora-select--with-icon',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="aurora-select-wrapper">
      <div className="aurora-select-field-container">
        <select
          id={selectId}
          className={selectClasses}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={errorId}
          {...props}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        {iconRight && (
          <span className="aurora-select__icon-right" aria-hidden="true">
            {iconRight}
          </span>
        )}
        <span className="aurora-select__arrow" aria-hidden="true">
          <Icon name="caret-down" size="small" />
        </span>
      </div>
      {hasError && errorId && (
        <div
          id={errorId}
          className="aurora-select__error"
          role="alert"
          aria-live="polite"
        >
          {error}
        </div>
      )}
    </div>
  );
};

export default Select;

