"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import SocialAuth from "@/components/auth/SocialAuth";
import { LockIcon, MailIcon, ShopIcon, UserIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import Input from "@/components/ui/Input";
import { ROUTES } from "@/constants/routes";
import { signupSchema, type SignupFormValues } from "@/lib/validations/auth";
import { signupRequest } from "@/service/authService";

/**
 * Signup form — Zod schema + react-hook-form.
 * Same visual language as login so the auth flow feels like one product.
 */
export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      shopName: "",
      identifier: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  async function onSubmit(values: SignupFormValues) {
    setFormError("");
    setSuccess("");
    try {
      await signupRequest(values);
      setSuccess("Account created. You can sign in from the login page.");
    } catch {
      setFormError("Could not create account. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Full name"
          placeholder="Ali Raza"
          autoComplete="name"
          error={errors.fullName?.message}
          leftIcon={<UserIcon />}
          {...register("fullName")}
        />

        <Input
          label="Shop name"
          placeholder="Master Mobile Shop"
          autoComplete="organization"
          error={errors.shopName?.message}
          leftIcon={<ShopIcon />}
          {...register("shopName")}
        />
      </div>

      <Input
        label="Email or Phone"
        placeholder="you@shop.com or 03xx…"
        autoComplete="username"
        error={errors.identifier?.message}
        leftIcon={<MailIcon />}
        {...register("identifier")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Password"
          placeholder="At least 6 characters"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          error={errors.password?.message}
          leftIcon={<LockIcon />}
          rightSlot={
            <button
              type="button"
              className="text-xs font-medium text-mz-muted hover:text-mz-text"
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          }
          {...register("password")}
        />

        <Input
          label="Confirm password"
          placeholder="Repeat password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          leftIcon={<LockIcon />}
          {...register("confirmPassword")}
        />
      </div>

      <Checkbox
        error={errors.acceptTerms?.message}
        label={
          <span className="text-mz-muted">
            I agree to the{" "}
            <span className="font-medium text-mz-text">Terms</span> and{" "}
            <span className="font-medium text-mz-text">Privacy Policy</span>
          </span>
        }
        {...register("acceptTerms")}
      />

      {formError && <p className="text-sm text-mz-danger">{formError}</p>}
      {success && <p className="text-sm text-mz-success">{success}</p>}

      <Button type="submit" fullWidth loading={isSubmitting}>
        Create account
      </Button>

      <SocialAuth />

      <p className="pt-1 text-sm text-mz-muted">
        Already have an account?{" "}
        <Link href={ROUTES.login} className="font-semibold text-mz-accent hover:text-mz-accent-hover">
          Login
        </Link>
      </p>
    </form>
  );
}
