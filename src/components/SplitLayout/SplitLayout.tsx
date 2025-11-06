import React from 'react';
import './SplitLayout.css';

export interface SplitLayoutProps {
  /**
   * Content for the left section (typically decorative/branding)
   */
  leftContent?: React.ReactNode;
  /**
   * Content for the right section (typically main content)
   */
  rightContent: React.ReactNode;
  /**
   * Left section width percentage (default: 40%)
   */
  leftWidth?: number;
  /**
   * Right section width percentage (default: 60%)
   */
  rightWidth?: number;
  /**
   * Additional CSS class
   */
  className?: string;
}

/**
 * SplitLayout component - Two-column layout for login pages
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Responsive design
 * - Customizable width ratios
 * - Accessible structure
 */
export const SplitLayout: React.FC<SplitLayoutProps> = ({
  leftContent,
  rightContent,
  leftWidth = 40,
  rightWidth = 60,
  className = '',
}) => {
  return (
    <div className={`aurora-split-layout ${className}`.trim()}>
      {leftContent && (
        <div
          className="aurora-split-layout__left"
          style={{ width: `${leftWidth}%` }}
          role="complementary"
          aria-label="Branding section"
        >
          {leftContent}
        </div>
      )}
      <div
        className="aurora-split-layout__right"
        style={{ width: `${rightWidth}%` }}
        role="main"
      >
        {rightContent}
      </div>
    </div>
  );
};

export default SplitLayout;

