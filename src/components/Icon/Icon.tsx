import React from 'react';
import './Icon.css';

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * The name of the icon to display
   */
  name: 'search' | 'question' | 'flag-uk' | 'user' | 'caret-down' | 'logo' | 'chevron-up' | 'chevron-down' | 'calendar';
  /**
   * Size of the icon
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Color of the icon (overrides default)
   */
  color?: string;
}

/**
 * Icon component - Generic component to display various icons
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Multiple icon types (search, question, flag, user, caret, logo)
 * - Customizable size and color
 * - Accessible with proper ARIA labels
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 'medium',
  color,
  className = '',
  style,
  ...props
}) => {
  const iconClasses = [
    'aurora-icon',
    `aurora-icon--${name}`,
    `aurora-icon--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconStyle = {
    ...style,
    ...(color && { color }),
  };

  // Icon content based on name
  const getIconContent = () => {
    switch (name) {
      case 'search':
        return (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M7 12C9.76142 12 12 9.76142 12 7C12 4.23858 9.76142 2 7 2C4.23858 2 2 4.23858 2 7C2 9.76142 4.23858 12 7 12Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14 14L10 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'question':
        return (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M8 11.5V11.5C8.82843 11.5 9.5 10.8284 9.5 10C9.5 9.17157 8.82843 8.5 8 8.5C7.17157 8.5 6.5 9.17157 6.5 10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="8" cy="5.5" r="0.5" fill="currentColor" />
          </svg>
        );
      case 'flag-uk':
        return (
          <svg
            width="16"
            height="12"
            viewBox="0 0 16 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="16" height="12" fill="#012169" />
            <path d="M0 0L16 12M16 0L0 12" stroke="white" strokeWidth="2" />
            <path d="M0 0L16 12M16 0L0 12" stroke="#C8102E" strokeWidth="1.2" />
            <rect x="0" y="5" width="16" height="2" fill="white" />
            <rect x="0" y="5" width="16" height="1.2" fill="#C8102E" />
            <rect x="7" y="0" width="2" height="12" fill="white" />
            <rect x="7.4" y="0" width="1.2" height="12" fill="#C8102E" />
          </svg>
        );
      case 'user':
        return (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M3 13C3 10.7909 5.23858 9 8 9C10.7614 9 13 10.7909 13 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        );
      case 'caret-down':
        return (
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M3 4.5L6 7.5L9 4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'logo':
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="6" height="6" rx="1" fill="currentColor" />
            <rect x="10" y="2" width="6" height="6" rx="1" fill="currentColor" />
            <rect x="2" y="10" width="6" height="6" rx="1" fill="currentColor" />
            <rect x="10" y="10" width="6" height="6" rx="1" fill="currentColor" />
            <rect x="18" y="2" width="4" height="4" rx="1" fill="currentColor" />
            <rect x="18" y="8" width="4" height="4" rx="1" fill="currentColor" />
            <rect x="18" y="14" width="4" height="4" rx="1" fill="currentColor" />
            <rect x="18" y="20" width="4" height="4" rx="1" fill="currentColor" />
          </svg>
        );
      case 'chevron-up':
        return (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M12 10L8 6L4 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'chevron-down':
        return (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'calendar':
        return (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="2" y="3" width="12" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5 1V3M11 1V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M2 6H14" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="6" cy="9" r="0.5" fill="currentColor" />
            <circle cx="8" cy="9" r="0.5" fill="currentColor" />
            <circle cx="10" cy="9" r="0.5" fill="currentColor" />
            <circle cx="6" cy="12" r="0.5" fill="currentColor" />
            <circle cx="8" cy="12" r="0.5" fill="currentColor" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <span
      className={iconClasses}
      style={iconStyle}
      role="img"
      aria-label={`${name} icon`}
      {...props}
    >
      {getIconContent()}
    </span>
  );
};

export default Icon;

