"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import SocialAuth from "@/components/auth/SocialAuth";
import { LockIcon, MailIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import Input from "@/components/ui/Input";
import { ROUTES } from "@/constants/routes";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { loginRequest } from "@/service/authService";

/**
 * Login form — Zod schema + react-hook-form.
 * loginRequest() is still a stub until the API exists.
 */
export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
      rememberMe: false,
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setFormError("");
    setSuccess("");
    try {
      await loginRequest(values);
      setSuccess("Signed in. Dashboard screens will be added next.");
    } catch {
      setFormError("Could not sign in. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Email or Phone"
        placeholder="you@shop.com or 03xx…"
        autoComplete="username"
        error={errors.identifier?.message}
        leftIcon={<MailIcon />}
        {...register("identifier")}
      />

      <Input
        label="Password"
        placeholder="••••••••"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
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

      <div className="flex items-center justify-between">
        <Checkbox label="Remember me" {...register("rememberMe")} />
        <Link
          href={ROUTES.forgotPassword}
          className="text-sm font-medium text-mz-accent hover:text-mz-accent-hover"
        >
          Forgot password?
        </Link>
      </div>

      {formError && <p className="text-sm text-mz-danger">{formError}</p>}
      {success && <p className="text-sm text-mz-success">{success}</p>}

      <Button type="submit" fullWidth loading={isSubmitting}>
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
