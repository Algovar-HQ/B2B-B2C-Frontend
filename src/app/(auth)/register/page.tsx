// coding-standard: maintained
import type { Metadata } from "next";
import { AuthLink, AuthPanel, RegisterForm } from "@/features/auth";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <AuthPanel title="Create an account" description="Buy for yourself, or source and sell as a business.">
      <RegisterForm />
      <div className="flex flex-col gap-2">
        <AuthLink question="Already have an account?" label="Sign in" href="/sign-in" />
        <AuthLink
          question="Buying or selling for a company?"
          label="Apply for a business account"
          href="/business-account"
        />
      </div>
    </AuthPanel>
  );
}
