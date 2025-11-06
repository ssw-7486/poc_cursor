import React from 'react';
import { Icon } from '../Icon';
import { Link } from '../Link';
import './NavigationBar.css';

export interface NavigationItem {
  /**
   * Navigation item label
   */
  label: string;
  /**
   * Navigation item href
   */
  href?: string;
  /**
   * Callback when item is clicked
   */
  onClick?: () => void;
  /**
   * Whether the item has a dropdown menu
   * @default false
   */
  hasDropdown?: boolean;
}

export interface NavigationBarProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Array of navigation items
   */
  navItems: NavigationItem[];
  /**
   * Callback when "Recently Used" is clicked
   */
  onRecentlyUsedClick?: () => void;
}

/**
 * NavigationBar component - Secondary navigation bar below AppHeader
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Responsive design
 * - Dropdown indicators for menu items
 * - "Recently Used" section
 */
export const NavigationBar: React.FC<NavigationBarProps> = ({
  navItems,
  onRecentlyUsedClick,
  className = '',
  ...props
}) => {
  return (
    <nav className={`aurora-navigation-bar ${className}`.trim()} {...props}>
      <ul className="aurora-navigation-bar__list" role="menubar">
        {navItems.map((item, index) => (
          <li key={index} className="aurora-navigation-bar__item" role="none">
            <Link
              href={item.href}
              onClick={item.onClick}
              className="aurora-navigation-bar__link"
              role="menuitem"
              aria-haspopup={item.hasDropdown ? 'menu' : undefined}
            >
              {item.label}
              {item.hasDropdown && <Icon name="caret-down" size="small" />}
            </Link>
          </li>
        ))}
      </ul>

      <div className="aurora-navigation-bar__right">
        <Link
          onClick={onRecentlyUsedClick}
          className="aurora-navigation-bar__recently-used"
          role="menuitem"
          aria-haspopup="menu"
        >
          Recently Used
          <Icon name="caret-down" size="small" />
        </Link>
      </div>
    </nav>
  );
};

export default NavigationBar;

