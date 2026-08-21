"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { MailIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { ROUTES } from "@/constants/routes";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/lib/validations/auth";
import { forgotPasswordRequest } from "@/service/authService";

/** Reset request — same Zod identifier rules as login. */
export default function ForgotPasswordForm() {
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { identifier: "" },
  });

  async function onSubmit(values: ForgotPasswordValues) {
    setFormError("");
    setSuccess("");
    try {
      await forgotPasswordRequest(values);
      setSuccess("If an account exists, reset instructions were sent.");
    } catch {
      setFormError("Could not send reset link. Please try again.");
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

      {formError && <p className="text-sm text-mz-danger">{formError}</p>}
      {success && <p className="text-sm text-mz-success">{success}</p>}

      <Button type="submit" fullWidth loading={isSubmitting}>
        Send reset link
      </Button>

      <p className="pt-1 text-sm text-mz-muted">
        Back to{" "}
        <Link href={ROUTES.login} className="font-semibold text-mz-accent hover:text-mz-accent-hover">
          Login
        </Link>
      </p>
    </form>
  );
}
