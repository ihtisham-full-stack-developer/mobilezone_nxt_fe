"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ShopPictureUpload from "@/components/auth/ShopPictureUpload";
import SocialAuth from "@/components/auth/SocialAuth";
import { LockIcon, MailIcon, PinIcon, ShopIcon, UserIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { ROUTES } from "@/constants/routes";
import { getApiErrorMessage, getApiFieldErrors } from "@/lib/apiError";
import { notify } from "@/lib/notify";
import { signupSchema, type SignupFormValues } from "@/lib/validations/auth";
import { signupRequest } from "@/service/authService";

const SIGNUP_FIELD_MAP = {
  username: "username",
  email: "email",
  password: "password",
  shop_name: "shopName",
  city: "city",
  shop_address: "shopAddress",
  shop_picture: "shopPicture",
} as const;

/**
 * Signup form — Zod + react-hook-form, posts multipart to /auth/signup/.
 */
export default function SignupForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      shopName: "",
      city: "",
      shopAddress: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  async function onSubmit(values: SignupFormValues) {
    try {
      await signupRequest(values);
      notify.success("Account created. Welcome to MobileZone.");
      router.push(ROUTES.dashboard);
    } catch (error) {
      const fieldErrors = getApiFieldErrors(error, SIGNUP_FIELD_MAP);
      for (const [field, message] of Object.entries(fieldErrors)) {
        setError(field as keyof SignupFormValues, { message });
      }
      notify.error(getApiErrorMessage(error, "Could not create account. Please try again."));
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Controller
        name="shopPicture"
        control={control}
        render={({ field }) => (
          <ShopPictureUpload
            value={field.value}
            error={errors.shopPicture?.message}
            onChange={field.onChange}
          />
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Username"
          placeholder="shopowner1"
          autoComplete="username"
          error={errors.username?.message}
          leftIcon={<UserIcon />}
          {...register("username")}
        />

        <Input
          label="Email"
          placeholder="you@shop.com"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          leftIcon={<MailIcon />}
          {...register("email")}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Shop name"
          placeholder="Mobile Zone"
          autoComplete="organization"
          error={errors.shopName?.message}
          leftIcon={<ShopIcon />}
          {...register("shopName")}
        />

        <Input
          label="City"
          placeholder="Lahore"
          autoComplete="address-level2"
          error={errors.city?.message}
          leftIcon={<PinIcon />}
          {...register("city")}
        />
      </div>

      <Textarea
        label="Shop address"
        placeholder="Shop 12, Hall Road"
        autoComplete="street-address"
        error={errors.shopAddress?.message}
        {...register("shopAddress")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Password"
          placeholder="At least 8 characters"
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
