export const PROFILE_LIMITS = { name: 50, email: 100, phone: 20, city: 50, about: 500 } as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^\+?[0-9 ()-]{7,20}$/;
