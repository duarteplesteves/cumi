import { z } from "zod";

const passwordSchemaConfig = {
  minLength: {
    message: "Password must be at least 20 characters",
  },
  uppercase: {
    regex: /[A-Z]/,
    message: "Password must contain at least one uppercase letter",
  },
  lowercase: {
    regex: /[a-z]/,
    message: "Password must contain at least one lowercase letter",
  },
  number: {
    regex: /[0-9]/,
    message: "Password must contain at least one number",
  },
  specialCharacter: {
    regex: /[!@#$%^&*]/,
    message: "Password must contain at least one special character",
  },
};

/**
 * Password validation schema
 * Requires at least 8 characters; must contain at least one uppercase letter, one lowercase letter, one number, and one special character.
 */
export const PasswordSchema = z
  .string()
  .min(8, { error: passwordSchemaConfig.minLength.message })
  .refine((password) => passwordSchemaConfig.uppercase.regex.test(password), {
    error: passwordSchemaConfig.uppercase.message,
  })
  .refine((password) => passwordSchemaConfig.lowercase.regex.test(password), {
    error: passwordSchemaConfig.lowercase.message,
  })
  .refine((password) => passwordSchemaConfig.number.regex.test(password), {
    error: passwordSchemaConfig.number.message,
  })
  .refine(
    (password) => passwordSchemaConfig.specialCharacter.regex.test(password),
    {
      error: passwordSchemaConfig.specialCharacter.message,
    }
  );
