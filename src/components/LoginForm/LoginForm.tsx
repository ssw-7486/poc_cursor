import React, { useState, FormEvent } from 'react';
import { FormField } from '../FormField';
import { Button } from '../Button';
import { Link } from '../Link';
import { validateUserId, validatePassword } from '../../utils/validation';
import './LoginForm.css';

export interface LoginFormProps {
  /**
   * Callback function called when form is submitted
   */
  onSubmit: (credentials: { userId: string; password: string }) => Promise<void> | void;
  /**
   * Whether the form is in a loading state
   * @default false
   */
  isLoading?: boolean;
  /**
   * Error message to display
   */
  error?: string;
  /**
   * Callback for forgot password link
   */
  onForgotPassword?: () => void;
  /**
   * Additional CSS class
   */
  className?: string;
}

export interface LoginFormState {
  userId: string;
  password: string;
  errors: {
    userId?: string;
    password?: string;
  };
  touched: {
    userId: boolean;
    password: boolean;
  };
}

/**
 * LoginForm component - Complete login form with validation
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Client-side validation for User ID and Password
 * - Error handling and display
 * - Loading state support
 * - Keyboard navigation
 * - Accessible form structure
 */
export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  isLoading = false,
  error: externalError,
  onForgotPassword,
  className = '',
}) => {
  const [state, setState] = useState<LoginFormState>({
    userId: '',
    password: '',
    errors: {},
    touched: {
      userId: false,
      password: false,
    },
  });

  const handleChange = (field: 'userId' | 'password') => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setState((prev) => ({
      ...prev,
      [field]: value,
      // Clear error when user starts typing
      errors: {
        ...prev.errors,
        [field]: undefined,
      },
    }));
  };

  const handleBlur = (field: 'userId' | 'password') => () => {
    setState((prev) => ({
      ...prev,
      touched: {
        ...prev.touched,
        [field]: true,
      },
    }));

    // Validate on blur
    validateField(field);
  };

  const validateField = (field: 'userId' | 'password') => {
    const value = state[field];
    let error: string | undefined;

    if (field === 'userId') {
      error = validateUserId(value);
    } else if (field === 'password') {
      error = validatePassword(value);
    }

    setState((prev) => ({
      ...prev,
      errors: {
        ...prev.errors,
        [field]: error,
      },
    }));

    return !error;
  };

  const validateForm = (): boolean => {
    const userIdValid = validateField('userId');
    const passwordValid = validateField('password');
    return userIdValid && passwordValid;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Mark all fields as touched
    setState((prev) => ({
      ...prev,
      touched: {
        userId: true,
        password: true,
      },
    }));

    // Validate all fields
    if (!validateForm()) {
      return;
    }

    // Submit form
    try {
      await onSubmit({
        userId: state.userId.trim(),
        password: state.password,
      });
    } catch (err) {
      // Error handling is done by parent component via externalError prop
      console.error('Login error:', err);
    }
  };

  return (
    <form
      className={`aurora-login-form ${className}`.trim()}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Login form"
    >
      <h1 className="aurora-login-form__title">Welcome to Aurora</h1>

      {externalError && (
        <div
          className="aurora-login-form__error"
          role="alert"
          aria-live="assertive"
        >
          {externalError}
        </div>
      )}

      <FormField
        label="Email / User ID"
        required
        inputProps={{
          type: 'text',
          name: 'userId',
          value: state.userId,
          onChange: handleChange('userId'),
          onBlur: handleBlur('userId'),
          placeholder: 'Enter your email or user ID',
          autoComplete: 'username',
          'aria-required': true,
        }}
        error={state.errors.userId}
        touched={state.touched.userId}
      />

      <FormField
        label="Password"
        required
        inputProps={{
          type: 'password',
          name: 'password',
          value: state.password,
          onChange: handleChange('password'),
          onBlur: handleBlur('password'),
          placeholder: 'Enter your password',
          autoComplete: 'current-password',
          'aria-required': true,
        }}
        error={state.errors.password}
        touched={state.touched.password}
      />

      <Button
        type="submit"
        variant="primary"
        fullWidth
        isLoading={isLoading}
        disabled={isLoading}
        className="aurora-login-form__submit"
      >
        Sign In
      </Button>

      {onForgotPassword && (
        <div className="aurora-login-form__forgot-password">
          <Link href="#" onClick={(e) => {
            e.preventDefault();
            onForgotPassword();
          }}>
            Forget your password?
          </Link>
        </div>
      )}
    </form>
  );
};

export default LoginForm;

