import React from 'react';
import './Input.css';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * Input variant style
   * @default 'default'
   */
  variant?: 'default' | 'error';
  /**
   * Input size
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Error message to display below input
   */
  error?: string;
  /**
   * Whether the input has been touched/interacted with
   */
  touched?: boolean;
  /**
   * Input label text (for accessibility)
   */
  label?: string;
  /**
   * Optional icon to display on the left side of the input
   */
  iconLeft?: React.ReactNode;
}

/**
 * Input component - Accessible, customizable text input with validation support
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Keyboard navigation support
 * - Focus indicators
 * - Error state handling
 * - Proper label association
 */
export const Input: React.FC<InputProps> = ({
  variant = 'default',
  size = 'medium',
  error,
  touched,
  label,
  iconLeft,
  className = '',
  id,
  'aria-describedby': ariaDescribedBy,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = error ? `${inputId}-error` : undefined;
  const hasError = touched && error;

  const inputClasses = [
    'aurora-input',
    `aurora-input--${size}`,
    hasError && 'aurora-input--error',
    iconLeft && 'aurora-input--with-icon',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="aurora-input-wrapper">
      <div className="aurora-input-field-container">
        {iconLeft && (
          <span className="aurora-input__icon-left" aria-hidden="true">
            {iconLeft}
          </span>
        )}
        <input
          id={inputId}
          className={inputClasses}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={
            errorId
              ? [errorId, ariaDescribedBy].filter(Boolean).join(' ') || undefined
              : ariaDescribedBy
          }
          aria-label={label}
          {...props}
        />
      </div>
      {hasError && errorId && (
        <div
          id={errorId}
          className="aurora-input__error"
          role="alert"
          aria-live="polite"
        >
          {error}
        </div>
      )}
    </div>
  );
};

export default Input;

