"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SocialAuth from "@/components/auth/SocialAuth";
import { LockIcon, UserIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import Input from "@/components/ui/Input";
import { ROUTES } from "@/constants/routes";
import { getApiErrorMessage } from "@/lib/apiError";
import { notify } from "@/lib/notify";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { loginRequest } from "@/service/authService";

/**
 * Login form — posts username/password to /auth/login/.
 */
export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
      rememberMe: false,
    },
  });

  async function onSubmit(values: LoginFormValues) {
    try {
      await loginRequest(values);
      notify.success("Signed in. Welcome back.");
      router.push(ROUTES.dashboard);
    } catch (error) {
      notify.error(getApiErrorMessage(error, "Could not sign in. Please try again."));
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Username"
        placeholder="ihtisham"
        autoComplete="username"
        error={errors.username?.message}
        leftIcon={<UserIcon />}
        {...register("username")}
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
