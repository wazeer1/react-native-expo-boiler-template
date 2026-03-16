import { z } from 'zod';

export const emailSchema = z.string().email({ message: 'Invalid email address' });

export const passwordSchema = z.string()
  .min(8, { message: 'Password must be at least 8 characters long' })
  .regex(/[0-9]/, { message: 'Password must contain at least one number' });

// Marketplace specific validation example
export const validateGSTIN = (gstNumber: string) => {
  const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstinRegex.test(gstNumber);
};

export const validateEmail = (email: string) => {
  return emailSchema.safeParse(email).success;
};
