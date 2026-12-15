import type { LoginRequest } from '../types/auth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateLogin({ email, password }: LoginRequest) {
  const normalizedEmail = normalizeEmail(email);

  let emailError: string | null = null;
  if (!normalizedEmail) {
    emailError = 'Email is required';
  } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
    emailError = 'Enter a valid email address';
  }

  const passwordError = !password ? 'Password is required' : null;

  return {
    normalizedEmail,
    emailError,
    passwordError,
    isValid: !emailError && !passwordError,
  };
}
