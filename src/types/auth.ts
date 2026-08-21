/** Auth form types — inferred from Zod schemas in lib/validations/auth.ts */
export type {
  LoginFormValues,
  SignupFormValues,
  ForgotPasswordValues,
} from "@/lib/validations/auth";

export type ShopOwner = {
  id: number;
  username: string;
  email: string;
  shop_name: string;
  city: string;
  shop_address: string;
  shop_picture: string | null;
  created_at: string;
};

export type AuthResponse = {
  message: string;
  access: string;
  refresh: string;
  shop_owner: ShopOwner;
};
