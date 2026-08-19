import type { Metadata } from "next";
import AuthCard from "@/components/auth/AuthCard";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Sign up — MobileZone",
};

export default function SignupPage() {
  return (
    <AuthCard
      title="Create your account"
      subtitle="Start managing your shop in minutes."
    >
      <SignupForm />
    </AuthCard>
  );
}
