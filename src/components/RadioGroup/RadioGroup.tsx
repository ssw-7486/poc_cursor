import React from 'react';
import { RadioButton } from '../RadioButton';
import './RadioGroup.css';

export interface RadioOption {
  /**
   * Label text for the radio option
   */
  label: string;
  /**
   * Value of the radio option
   */
  value: string;
  /**
   * Whether this option is disabled
   * @default false
   */
  disabled?: boolean;
}

export interface RadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /**
   * Name attribute for the radio group (allows only one selection)
   */
  name: string;
  /**
   * Array of radio options
   */
  options: RadioOption[];
  /**
   * Selected value
   */
  value?: string;
  /**
   * Callback when selection changes
   */
  onChange?: (value: string) => void;
  /**
   * Layout direction
   * @default 'vertical'
   */
  direction?: 'horizontal' | 'vertical';
}

/**
 * RadioGroup component - Group of radio buttons
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Keyboard navigation support
 * - Proper ARIA attributes
 * - Horizontal or vertical layout
 */
export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  direction = 'vertical',
  className = '',
  ...props
}) => {
  const groupClasses = [
    'aurora-radio-group',
    `aurora-radio-group--${direction}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={groupClasses}
      role="radiogroup"
      {...props}
    >
      {options.map((option) => (
        <RadioButton
          key={option.value}
          name={name}
          label={option.label}
          value={option.value}
          checked={value === option.value}
          disabled={option.disabled}
          onChange={(e) => onChange?.(e.target.value)}
        />
      ))}
    </div>
  );
};

export default RadioGroup;

