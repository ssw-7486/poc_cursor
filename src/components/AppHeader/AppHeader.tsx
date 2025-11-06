import React from 'react';
import { Icon } from '../Icon';
import { Input } from '../Input';
import { Link } from '../Link';
import './AppHeader.css';

export interface AppHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Application name to display
   * @default 'AURORA'
   */
  appName?: string;
  /**
   * Search input value
   */
  searchValue?: string;
  /**
   * Callback when search value changes
   */
  onSearchChange?: (value: string) => void;
  /**
   * Callback when help icon is clicked
   */
  onHelpClick?: () => void;
  /**
   * Callback when language selector is clicked
   */
  onLanguageSelect?: () => void;
  /**
   * Callback when user profile is clicked
   */
  onUserProfileClick?: () => void;
}

/**
 * AppHeader component - Main application header with logo, search, and actions
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Responsive design
 * - Integrated search functionality
 * - Action icons for help, language, and user profile
 */
export const AppHeader: React.FC<AppHeaderProps> = ({
  appName = 'AURORA',
  searchValue,
  onSearchChange,
  onHelpClick,
  onLanguageSelect,
  onUserProfileClick,
  className = '',
  ...props
}) => {
  return (
    <header className={`aurora-app-header ${className}`.trim()} {...props}>
      <div className="aurora-app-header__left">
        <div className="aurora-app-header__logo">
          <Icon name="logo" size="large" />
        </div>
        <span className="aurora-app-header__app-name">{appName}</span>
      </div>

      <div className="aurora-app-header__center">
        <Input
          type="search"
          placeholder="Search"
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          className="aurora-app-header__search"
          iconLeft={<Icon name="search" />}
          aria-label="Search application"
        />
      </div>

      <div className="aurora-app-header__right">
        <button
          type="button"
          onClick={onHelpClick}
          className="aurora-app-header__action"
          aria-label="Help"
        >
          <Icon name="question" />
        </button>
        <button
          type="button"
          onClick={onLanguageSelect}
          className="aurora-app-header__action"
          aria-label="Select language"
        >
          <Icon name="flag-uk" />
          <Icon name="caret-down" size="small" />
        </button>
        <button
          type="button"
          onClick={onUserProfileClick}
          className="aurora-app-header__action"
          aria-label="User profile"
        >
          <Icon name="user" />
          <Icon name="caret-down" size="small" />
        </button>
      </div>
    </header>
  );
};

export default AppHeader;

