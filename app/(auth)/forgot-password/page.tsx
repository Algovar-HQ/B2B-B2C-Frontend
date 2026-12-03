// coding-standard: maintained
import type { Metadata } from "next";
import { AuthLink, AuthPanel, ForgotPasswordForm } from "@/components/auth";

export const metadata: Metadata = { title: "Reset your password — B2B / B2C" };

export default function ForgotPasswordPage() {
  return (
    <AuthPanel title="Reset your password" description="Enter the email address of your account.">
      <ForgotPasswordForm />
      <AuthLink label="Back to sign in" href="/sign-in" />
    </AuthPanel>
  );
}
