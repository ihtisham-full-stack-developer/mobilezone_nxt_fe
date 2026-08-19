import type { Metadata } from "next";
import AuthCard from "@/components/auth/AuthCard";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login — MobileZone",
};

export default function LoginPage() {
  return (
    <AuthCard title="Welcome back" subtitle="Manage your shop, anywhere.">
      <LoginForm />
    </AuthCard>
  );
}
