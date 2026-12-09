// coding-standard: maintained
import type { Metadata } from "next";
import { AuthLink, AuthPanel, ForgotPasswordForm } from "@/features/auth";

export const metadata: Metadata = { title: "Reset your password" };

export default function ForgotPasswordPage() {
  return (
    <AuthPanel title="Reset your password" description="Enter the email address of your account. We send a 6-digit code to it.">
      <ForgotPasswordForm />
      <AuthLink label="Back to sign in" href="/sign-in" />
    </AuthPanel>
  );
}
