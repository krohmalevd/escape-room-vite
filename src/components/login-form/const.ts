export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_LETTER_PATTERN = /[a-zа-яё]/i;
export const PASSWORD_DIGIT_PATTERN = /\d/;

export const PasswordLength = {
  Min: 3,
  Max: 15,
} as const;
