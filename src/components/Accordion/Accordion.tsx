import React, { useState } from 'react';
import { Icon } from '../Icon';
import './Accordion.css';

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Accordion title
   */
  title: string;
  /**
   * Whether the accordion is initially expanded
   * @default false
   */
  defaultExpanded?: boolean;
  /**
   * Controlled expanded state
   */
  expanded?: boolean;
  /**
   * Callback when accordion expansion changes
   */
  onToggle?: (expanded: boolean) => void;
  /**
   * Accordion content
   */
  children: React.ReactNode;
  /**
   * Header background color variant
   * @default 'default'
   */
  variant?: 'default' | 'pink';
}

/**
 * Accordion component - Collapsible section with expand/collapse functionality
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Keyboard navigation support
 * - Accessible ARIA attributes
 * - Controlled and uncontrolled modes
 */
export const Accordion: React.FC<AccordionProps> = ({
  title,
  defaultExpanded = false,
  expanded: controlledExpanded,
  onToggle,
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isControlled = controlledExpanded !== undefined;
  const expanded = isControlled ? controlledExpanded : internalExpanded;

  const handleToggle = () => {
    const newExpanded = !expanded;
    if (!isControlled) {
      setInternalExpanded(newExpanded);
    }
    onToggle?.(newExpanded);
  };

  const accordionId = `accordion-${Math.random().toString(36).substr(2, 9)}`;
  const contentId = `${accordionId}-content`;

  const accordionClasses = [
    'aurora-accordion',
    expanded && 'aurora-accordion--expanded',
    `aurora-accordion--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={accordionClasses} {...props}>
      <button
        type="button"
        className="aurora-accordion__header"
        onClick={handleToggle}
        aria-expanded={expanded}
        aria-controls={contentId}
        id={accordionId}
      >
        <span className="aurora-accordion__title">{title}</span>
        <Icon
          name={expanded ? 'chevron-up' : 'chevron-down'}
          className="aurora-accordion__icon"
          aria-hidden="true"
        />
      </button>
      {expanded && (
        <div
          id={contentId}
          className="aurora-accordion__content"
          role="region"
          aria-labelledby={accordionId}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default Accordion;

