import React from 'react';
import './InputGroup.css';

export interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Content for the left column
   */
  leftColumn: React.ReactNode;
  /**
   * Content for the right column
   */
  rightColumn?: React.ReactNode;
  /**
   * Layout variant
   * @default 'two-column'
   */
  variant?: 'two-column' | 'three-column';
  /**
   * Middle column content (for three-column layout)
   */
  middleColumn?: React.ReactNode;
}

/**
 * InputGroup component - Layout component for organizing form inputs in columns
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Two or three column layouts
 * - Responsive design
 */
export const InputGroup: React.FC<InputGroupProps> = ({
  leftColumn,
  rightColumn,
  middleColumn,
  variant = 'two-column',
  className = '',
  ...props
}) => {
  const groupClasses = [
    'aurora-input-group',
    `aurora-input-group--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={groupClasses} {...props}>
      <div className="aurora-input-group__left">{leftColumn}</div>
      {variant === 'three-column' && middleColumn && (
        <div className="aurora-input-group__middle">{middleColumn}</div>
      )}
      {rightColumn && (
        <div className="aurora-input-group__right">{rightColumn}</div>
      )}
    </div>
  );
};

export default InputGroup;

