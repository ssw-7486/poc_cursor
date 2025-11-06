import React from 'react';
import './Link.css';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Link variant style
   * @default 'default'
   */
  variant?: 'default' | 'button';
  /**
   * Link content
   */
  children: React.ReactNode;
  /**
   * Whether to open in new tab
   * @default false
   */
  external?: boolean;
}

/**
 * Link component - Accessible link with proper navigation handling
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Keyboard navigation support
 * - Focus indicators
 * - External link handling
 */
export const Link: React.FC<LinkProps> = ({
  variant = 'default',
  children,
  external = false,
  className = '',
  href,
  ...props
}) => {
  const linkClasses = [
    'aurora-link',
    `aurora-link--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const linkProps = {
    ...props,
    className: linkClasses,
    href,
    ...(external && {
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': `${children} (opens in new tab)`,
    }),
  };

  return <a {...linkProps}>{children}</a>;
};

export default Link;

