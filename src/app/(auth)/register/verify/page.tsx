// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AuthLink, AuthPanel, EmailCodeStep, VerifyEmailForm } from "@/features/auth";

export const metadata: Metadata = { title: "Verify your email", robots: { index: false } };

export default function VerifyEmailPage({ searchParams }: PageProps<"/register/verify">) {
  return (
    <AuthPanel title="Verify your email" description="Enter the code to create your account.">
      <Suspense fallback={<LoadingText>Loading the form</LoadingText>}>
        <EmailCodeStep
          searchParams={searchParams}
          startHref="/register"
          form={(email) => <VerifyEmailForm email={email} />}
        />
      </Suspense>
      <AuthLink question="Wrong email?" label="Start again" href="/register" />
    </AuthPanel>
  );
}
