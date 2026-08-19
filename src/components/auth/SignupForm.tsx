"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SocialAuth from "@/components/auth/SocialAuth";
import { LockIcon, MailIcon, ShopIcon, UserIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import Input from "@/components/ui/Input";
import { ROUTES } from "@/constants/routes";
import { signupRequest } from "@/service/authService";
import type { SignupFormValues } from "@/types/auth";

const empty: SignupFormValues = {
  fullName: "",
  shopName: "",
  identifier: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

/**
 * Signup form — owner name, shop name, contact, password.
 * Same card language as login so the auth flow feels like one product.
 */
export default function SignupForm() {
  const [values, setValues] = useState<SignupFormValues>(empty);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof SignupFormValues, string>>>({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function update<K extends keyof SignupFormValues>(key: K, value: SignupFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate() {
    const next: typeof errors = {};
    if (!values.fullName.trim()) next.fullName = "Enter your name";
    if (!values.shopName.trim()) next.shopName = "Enter your shop name";
    if (!values.identifier.trim()) next.identifier = "Enter your email or phone";
    if (!values.password) next.password = "Create a password";
    else if (values.password.length < 6) next.password = "Password must be at least 6 characters";
    if (values.confirmPassword !== values.password) next.confirmPassword = "Passwords do not match";
    if (!values.acceptTerms) next.acceptTerms = "Please accept the terms";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError("");
    setSuccess("");
    if (!validate()) return;

    setLoading(true);
    try {
      await signupRequest(values);
      setSuccess("Account created. You can sign in from the login page.");
    } catch {
      setFormError("Could not create account. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          name="fullName"
          label="Full name"
          placeholder="Ali Raza"
          autoComplete="name"
          value={values.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          error={errors.fullName}
          leftIcon={<UserIcon />}
        />

        <Input
          name="shopName"
          label="Shop name"
          placeholder="Master Mobile Shop"
          autoComplete="organization"
          value={values.shopName}
          onChange={(e) => update("shopName", e.target.value)}
          error={errors.shopName}
          leftIcon={<ShopIcon />}
        />
      </div>

      <Input
        name="identifier"
        label="Email or Phone"
        placeholder="you@shop.com or 03xx…"
        autoComplete="username"
        value={values.identifier}
        onChange={(e) => update("identifier", e.target.value)}
        error={errors.identifier}
        leftIcon={<MailIcon />}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          name="password"
          label="Password"
          placeholder="At least 6 characters"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          error={errors.password}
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
        />

        <Input
          name="confirmPassword"
          label="Confirm password"
          placeholder="Repeat password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={(e) => update("confirmPassword", e.target.value)}
          error={errors.confirmPassword}
          leftIcon={<LockIcon />}
        />
      </div>

      <div>
        <Checkbox
          name="acceptTerms"
          checked={values.acceptTerms}
          onChange={(e) => update("acceptTerms", e.target.checked)}
          label={
            <span className="text-mz-muted">
              I agree to the{" "}
              <span className="font-medium text-mz-text">Terms</span> and{" "}
              <span className="font-medium text-mz-text">Privacy Policy</span>
            </span>
          }
        />
        {errors.acceptTerms && (
          <p className="mt-1.5 text-xs text-mz-danger">{errors.acceptTerms}</p>
        )}
      </div>

      {formError && <p className="text-sm text-mz-danger">{formError}</p>}
      {success && <p className="text-sm text-mz-success">{success}</p>}

      <Button type="submit" fullWidth loading={loading}>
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
