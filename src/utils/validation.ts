/**
 * Validation utilities for form fields
 * 
 * These functions validate user input according to security best practices
 * and ensure data quality before sending to authentication services.
 */

/**
 * Validates User ID/Email field
 * 
 * @param userId - The user ID or email to validate
 * @returns Error message if invalid, undefined if valid
 */
export const validateUserId = (userId: string): string | undefined => {
  if (!userId || userId.trim().length === 0) {
    return 'Email / User ID is required';
  }

  const trimmed = userId.trim();

  // Check minimum length (security best practice)
  if (trimmed.length < 3) {
    return 'Email / User ID must be at least 3 characters';
  }

  // Check maximum length (prevent DoS attacks)
  if (trimmed.length > 255) {
    return 'Email / User ID must be less than 255 characters';
  }

  // If it looks like an email, validate email format
  if (trimmed.includes('@')) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      return 'Please enter a valid email address';
    }
  }

  // Check for potentially malicious characters (XSS prevention)
  const dangerousChars = /[<>\"'&]/;
  if (dangerousChars.test(trimmed)) {
    return 'Email / User ID contains invalid characters';
  }

  return undefined;
};

/**
 * Validates Password field
 * 
 * @param password - The password to validate
 * @returns Error message if invalid, undefined if valid
 */
export const validatePassword = (password: string): string | undefined => {
  if (!password || password.length === 0) {
    return 'Password is required';
  }

  // Check minimum length (security best practice)
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }

  // Check maximum length (prevent DoS attacks)
  if (password.length > 128) {
    return 'Password must be less than 128 characters';
  }

  // Check for potentially malicious characters (injection prevention)
  // Note: We're more permissive here as passwords can contain special chars
  // but we still check for null bytes and control characters
  if (password.includes('\0') || /[\x00-\x1F\x7F]/.test(password)) {
    return 'Password contains invalid characters';
  }

  return undefined;
};

/**
 * Sanitizes input to prevent XSS attacks
 * 
 * @param input - The input string to sanitize
 * @returns Sanitized string
 */
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

/**
 * Validates that input matches expected pattern
 * 
 * @param input - The input to validate
 * @param pattern - Regular expression pattern
 * @param errorMessage - Error message to return if validation fails
 * @returns Error message if invalid, undefined if valid
 */
export const validatePattern = (
  input: string,
  pattern: RegExp,
  errorMessage: string
): string | undefined => {
  if (!pattern.test(input)) {
    return errorMessage;
  }
  return undefined;
};

