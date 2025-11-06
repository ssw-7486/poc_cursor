import React from 'react';
import { Link } from '../Link';
import { Icon } from '../Icon';
import './Breadcrumb.css';

export interface BreadcrumbItem {
  /**
   * Label to display for the breadcrumb item
   */
  label: string;
  /**
   * URL for the breadcrumb item (if provided, it becomes a link)
   */
  href?: string;
  /**
   * Callback when breadcrumb is clicked
   */
  onClick?: () => void;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Array of breadcrumb items
   */
  items: BreadcrumbItem[];
  /**
   * Separator between items
   * @default '>'
   */
  separator?: string;
  /**
   * Whether to show separator as icon
   * @default false
   */
  useIconSeparator?: boolean;
}

/**
 * Breadcrumb component - Navigation breadcrumb trail
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Accessible navigation structure
 * - Supports both links and non-clickable items
 * - Customizable separator
 */
export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = '>',
  useIconSeparator = false,
  className = '',
  ...props
}) => {
  return (
    <nav
      className={`aurora-breadcrumb ${className}`.trim()}
      aria-label="Breadcrumb navigation"
      {...props}
    >
      <ol className="aurora-breadcrumb__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isClickable = !isLast && (item.href || item.onClick);

          return (
            <li key={index} className="aurora-breadcrumb__item">
              {isClickable ? (
                <Link
                  href={item.href}
                  onClick={item.onClick}
                  className="aurora-breadcrumb__link"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="aurora-breadcrumb__current"
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="aurora-breadcrumb__separator" aria-hidden="true">
                  {useIconSeparator ? (
                    <Icon name="caret-down" size="small" />
                  ) : (
                    separator
                  )}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;

