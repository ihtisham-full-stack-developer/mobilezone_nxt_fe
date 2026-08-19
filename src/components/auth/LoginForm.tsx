"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import SocialAuth from "@/components/auth/SocialAuth";
import { LockIcon, MailIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import Input from "@/components/ui/Input";
import { ROUTES } from "@/constants/routes";
import { loginRequest } from "@/service/authService";
import type { LoginFormValues } from "@/types/auth";

const empty: LoginFormValues = {
  identifier: "",
  password: "",
  rememberMe: false,
};

/**
 * Login form — email/phone + password, remember me, social buttons.
 * Validation is local; loginRequest() is a stub until the API exists.
 */
export default function LoginForm() {
  const [values, setValues] = useState<LoginFormValues>(empty);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormValues, string>>>({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function update<K extends keyof LoginFormValues>(key: K, value: LoginFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate() {
    const next: typeof errors = {};
    if (!values.identifier.trim()) next.identifier = "Enter your email or phone";
    if (!values.password) next.password = "Enter your password";
    else if (values.password.length < 6) next.password = "Password must be at least 6 characters";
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
      await loginRequest(values);
      setSuccess("Signed in. Dashboard screens will be added next.");
    } catch {
      setFormError("Could not sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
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

      <Input
        name="password"
        label="Password"
        placeholder="••••••••"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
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

      <div className="flex items-center justify-between">
        <Checkbox
          name="rememberMe"
          label="Remember me"
          checked={values.rememberMe}
          onChange={(e) => update("rememberMe", e.target.checked)}
        />
        <Link
          href={ROUTES.forgotPassword}
          className="text-sm font-medium text-mz-accent hover:text-mz-accent-hover"
        >
          Forgot password?
        </Link>
      </div>

      {formError && <p className="text-sm text-mz-danger">{formError}</p>}
      {success && <p className="text-sm text-mz-success">{success}</p>}

      <Button type="submit" fullWidth loading={loading}>
        Login
      </Button>

      <SocialAuth />

      <p className="pt-1 text-sm text-mz-muted">
        Don&apos;t have an account?{" "}
        <Link href={ROUTES.signup} className="font-semibold text-mz-accent hover:text-mz-accent-hover">
          Sign up
        </Link>
      </p>
    </form>
  );
}
