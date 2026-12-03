// coding-standard: maintained
import type { Metadata } from "next";
import { AuthLink, AuthPanel, SignInForm } from "@/components/auth";

export const metadata: Metadata = { title: "Sign in — B2B / B2C" };

export default function SignInPage() {
  return (
    <AuthPanel title="Sign in" description="Use your customer or business account.">
      <SignInForm />
      <div className="flex flex-col gap-2">
        <AuthLink label="Forgot your password?" href="/forgot-password" />
        <AuthLink question="New here?" label="Create an account" href="/register" />
      </div>
    </AuthPanel>
  );
}
