import React from 'react';
import { Button } from '../Button';
import { Input } from '../Input';
import { Icon } from '../Icon';
import './ActionBar.css';

export interface ActionBarItem {
  /**
   * Label for the action button
   */
  label: string;
  /**
   * Callback when action is clicked
   */
  onClick?: () => void;
  /**
   * Whether the action is disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Button variant
   * @default 'tertiary'
   */
  variant?: 'primary' | 'secondary' | 'tertiary';
}

export interface ActionBarProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Array of action buttons
   */
  actions: ActionBarItem[];
  /**
   * Whether to show search input
   * @default false
   */
  showSearch?: boolean;
  /**
   * Search input value
   */
  searchValue?: string;
  /**
   * Callback when search value changes
   */
  onSearchChange?: (value: string) => void;
  /**
   * Placeholder for search input
   */
  searchPlaceholder?: string;
}

/**
 * ActionBar component - Toolbar with action buttons and optional search
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Action buttons in a horizontal row
 * - Optional integrated search input
 * - Responsive design
 */
export const ActionBar: React.FC<ActionBarProps> = ({
  actions,
  showSearch = false,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search',
  className = '',
  ...props
}) => {
  return (
    <div className={`aurora-action-bar ${className}`.trim()} {...props}>
      <div className="aurora-action-bar__actions">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant={action.variant || 'tertiary'}
            onClick={action.onClick}
            disabled={action.disabled}
            className="aurora-action-bar__button"
          >
            {action.label}
          </Button>
        ))}
      </div>
      {showSearch && (
        <div className="aurora-action-bar__search">
          <Input
            type="search"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            iconLeft={<Icon name="search" />}
            className="aurora-action-bar__search-input"
            aria-label="Search"
          />
        </div>
      )}
    </div>
  );
};

export default ActionBar;

