"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { MailIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { ROUTES } from "@/constants/routes";
import { forgotPasswordRequest } from "@/service/authService";

/** Simple reset request — same visual language as login. */
export default function ForgotPasswordForm() {
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSuccess("");
    if (!identifier.trim()) {
      setError("Enter your email or phone");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await forgotPasswordRequest({ identifier });
      setSuccess("If an account exists, reset instructions were sent.");
    } catch {
      setError("Could not send reset link. Please try again.");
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
        value={identifier}
        onChange={(e) => {
          setIdentifier(e.target.value);
          setError("");
        }}
        error={error}
        leftIcon={<MailIcon />}
      />

      {success && <p className="text-sm text-mz-success">{success}</p>}

      <Button type="submit" fullWidth loading={loading}>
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
