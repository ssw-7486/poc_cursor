import React from 'react';
import './TextArea.css';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * TextArea size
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
   * Number of visible rows
   * @default 4
   */
  rows?: number;
}

/**
 * TextArea component - Multi-line text input
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Keyboard navigation support
 * - Error state handling
 * - Resizable textarea
 */
export const TextArea: React.FC<TextAreaProps> = ({
  size = 'medium',
  error,
  touched,
  rows = 4,
  className = '',
  id,
  'aria-describedby': ariaDescribedBy,
  ...props
}) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = error ? `${textareaId}-error` : undefined;
  const hasError = touched && error;

  const textareaClasses = [
    'aurora-textarea',
    `aurora-textarea--${size}`,
    hasError && 'aurora-textarea--error',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="aurora-textarea-wrapper">
      <textarea
        id={textareaId}
        className={textareaClasses}
        rows={rows}
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={
          errorId
            ? [errorId, ariaDescribedBy].filter(Boolean).join(' ') || undefined
            : ariaDescribedBy
        }
        {...props}
      />
      {hasError && errorId && (
        <div
          id={errorId}
          className="aurora-textarea__error"
          role="alert"
          aria-live="polite"
        >
          {error}
        </div>
      )}
    </div>
  );
};

export default TextArea;

