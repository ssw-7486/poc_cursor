import React from 'react';
import { Label, LabelProps } from '../Label';
import { Input, InputProps } from '../Input';
import './FormField.css';

export interface FormFieldProps {
  /**
   * Field label text
   */
  label: string;
  /**
   * Whether the field is required
   * @default false
   */
  required?: boolean;
  /**
   * Input field ID (auto-generated if not provided)
   */
  id?: string;
  /**
   * Input props
   */
  inputProps: InputProps;
  /**
   * Label props
   */
  labelProps?: Omit<LabelProps, 'children' | 'required' | 'htmlFor'>;
  /**
   * Error message to display
   */
  error?: string;
  /**
   * Whether the field has been touched/interacted with
   */
  touched?: boolean;
  /**
   * Additional CSS class for the field container
   */
  className?: string;
}

/**
 * FormField component - Combines Label and Input with proper accessibility
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Automatic label-input association
 * - Error handling and display
 * - Required field indicator
 */
export const FormField: React.FC<FormFieldProps> = ({
  label,
  required = false,
  id,
  inputProps,
  labelProps,
  error,
  touched,
  className = '',
}) => {
  const fieldId = id || `field-${Math.random().toString(36).substr(2, 9)}`;
  const inputId = inputProps.id || fieldId;

  return (
    <div className={`aurora-form-field ${className}`.trim()}>
      <Label htmlFor={inputId} required={required} {...labelProps}>
        {label}
      </Label>
      <Input
        {...inputProps}
        id={inputId}
        error={error}
        touched={touched}
        label={label}
      />
    </div>
  );
};

export default FormField;

