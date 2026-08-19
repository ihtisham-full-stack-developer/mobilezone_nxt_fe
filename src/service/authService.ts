/**
 * Auth API stubs.
 * Swap these bodies for real axiosInstance calls when the backend is ready.
 * Pattern matches usersService.ts / postsService.ts.
 */
import type { ForgotPasswordValues, LoginFormValues, SignupFormValues } from "@/types/auth";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loginRequest(values: LoginFormValues) {
  await wait(700);
  // Example: return axiosInstance.post("/auth/login", values)
  return { ok: true as const, user: { identifier: values.identifier } };
}

export async function signupRequest(values: SignupFormValues) {
  await wait(800);
  return { ok: true as const, user: { fullName: values.fullName, shopName: values.shopName } };
}

export async function forgotPasswordRequest(values: ForgotPasswordValues) {
  await wait(700);
  return { ok: true as const, identifier: values.identifier };
}
