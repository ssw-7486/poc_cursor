import React from 'react';
import './Label.css';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /**
   * Whether the field is required (adds asterisk)
   * @default false
   */
  required?: boolean;
  /**
   * Label text
   */
  children: React.ReactNode;
}

/**
 * Label component - Accessible form label with required indicator
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Required field indicator
 * - Proper semantic HTML
 */
export const Label: React.FC<LabelProps> = ({
  required = false,
  children,
  className = '',
  ...props
}) => {
  const labelClasses = [
    'aurora-label',
    required && 'aurora-label--required',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={labelClasses} {...props}>
      {children}
      {required && (
        <span className="aurora-label__asterisk" aria-label="required">
          *
        </span>
      )}
    </label>
  );
};

export default Label;

