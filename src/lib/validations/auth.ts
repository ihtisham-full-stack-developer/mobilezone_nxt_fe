import { z } from "zod";

/**
 * Shared “email or Pakistani mobile” check used on login / signup / reset.
 * Accepts: you@shop.com  |  03xxxxxxxxx  |  +923xxxxxxxxx
 */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^(?:\+92|92|0)?3\d{9}$/;

export const identifierSchema = z
  .string()
  .trim()
  .min(1, "Enter your email or phone")
  .refine((value) => {
    const compact = value.replace(/[\s-]/g, "");
    return emailPattern.test(value) || phonePattern.test(compact);
  }, "Enter a valid email or Pakistani mobile number");

export const loginSchema = z.object({
  identifier: identifierSchema,
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean(),
});

export const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name"),
    shopName: z.string().trim().min(2, "Enter your shop name"),
    identifier: identifierSchema,
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
    acceptTerms: z.boolean().refine((value) => value === true, {
      message: "Please accept the terms",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  identifier: identifierSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
