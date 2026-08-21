/**
 * Auth API calls.
 * Pattern matches usersService.ts — one function per endpoint.
 */
import axiosInstance from "@/service/axiosInstance";
import { saveAuthResponse, clearSession, getRefreshToken } from "@/lib/session";
import type {
  AuthResponse,
  ForgotPasswordValues,
  LoginFormValues,
  SignupFormValues,
} from "@/types/auth";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loginRequest(values: LoginFormValues) {
  const response = await axiosInstance.post<AuthResponse>("auth/login/", {
    username: values.username,
    password: values.password,
  });
  saveAuthResponse(response.data);
  return response.data;
}

/** POST /auth/signup/ as multipart (shop_picture is a file). */
export async function signupRequest(values: SignupFormValues) {
  const formData = new FormData();
  formData.append("username", values.username);
  formData.append("email", values.email);
  formData.append("password", values.password);
  formData.append("shop_name", values.shopName);
  formData.append("city", values.city);
  formData.append("shop_address", values.shopAddress);
  formData.append("shop_picture", values.shopPicture);

  const response = await axiosInstance.post<AuthResponse>("auth/signup/", formData);
  saveAuthResponse(response.data);
  return response.data;
}

export async function logoutRequest() {
  const refresh = getRefreshToken();
  try {
    if (refresh) {
      await axiosInstance.post("auth/logout/", { refresh });
    }
  } finally {
    clearSession();
  }
}

export async function forgotPasswordRequest(values: ForgotPasswordValues) {
  await wait(700);
  return { ok: true as const, identifier: values.identifier };
}
