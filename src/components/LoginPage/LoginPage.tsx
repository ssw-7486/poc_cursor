import React from 'react';
import { SplitLayout } from '../SplitLayout';
import { LoginForm, LoginFormProps } from '../LoginForm';
import './LoginPage.css';

export interface LoginPageProps extends Omit<LoginFormProps, 'className'> {
  /**
   * Additional CSS class for the page
   */
  className?: string;
}

/**
 * LoginPage component - Complete login page with split layout
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Split layout with decorative left section
 * - Responsive design
 * - Accessible page structure
 */
export const LoginPage: React.FC<LoginPageProps> = ({
  className = '',
  ...loginFormProps
}) => {
  return (
    <div className={`aurora-login-page ${className}`.trim()}>
      <SplitLayout
        leftContent={
          <div className="aurora-login-page__decorative">
            {/* Decorative gradient background - matches the dark purple gradient from the design */}
          </div>
        }
        rightContent={<LoginForm {...loginFormProps} />}
        leftWidth={40}
        rightWidth={60}
      />
    </div>
  );
};

export default LoginPage;

