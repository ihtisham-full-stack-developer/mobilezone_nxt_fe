/** Login uses email OR phone in one field (matches the design). */
export type LoginFormValues = {
  identifier: string;
  password: string;
  rememberMe: boolean;
};

export type SignupFormValues = {
  fullName: string;
  shopName: string;
  identifier: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
};

export type ForgotPasswordValues = {
  identifier: string;
};
