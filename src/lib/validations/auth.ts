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
  username: z
    .string()
    .trim()
    .min(3, "Enter your username")
    .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers, and underscore only"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean(),
});

const MAX_SHOP_PICTURE_BYTES = 5 * 1024 * 1024;
const SHOP_PICTURE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export const signupSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters")
      .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers, and underscore only"),
    email: z.string().trim().email("Enter a valid email"),
    shopName: z.string().trim().min(2, "Enter your shop name"),
    city: z.string().trim().min(2, "Enter your city"),
    shopAddress: z.string().trim().min(5, "Enter your shop address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
    shopPicture: z
      .custom<File>((value) => value instanceof File, {
        message: "Upload a shop picture",
      })
      .refine((file) => file.size > 0, "Upload a shop picture")
      .refine((file) => file.size <= MAX_SHOP_PICTURE_BYTES, "Image must be under 5MB")
      .refine(
        (file) => SHOP_PICTURE_TYPES.includes(file.type),
        "Use JPG, PNG, or WebP"
      ),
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
