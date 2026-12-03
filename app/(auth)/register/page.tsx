// coding-standard: maintained
import type { Metadata } from "next";
import { AuthLink, AuthPanel, RegisterForm } from "@/components/auth";

export const metadata: Metadata = { title: "Create an account — B2B / B2C" };

export default function RegisterPage() {
  return (
    <AuthPanel title="Create an account" description="Buy for yourself, or source and sell as a business.">
      <RegisterForm />
      <AuthLink question="Already have an account?" label="Sign in" href="/sign-in" />
    </AuthPanel>
  );
}
