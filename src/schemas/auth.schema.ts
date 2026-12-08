// coding-standard: maintained
import { z } from "zod";
import { emailText, phoneText, requiredText, verificationCode } from "@/schemas/fields.schema";

export const signInSchema = z.object({
  email: emailText,
  password: z.string().min(1, "Enter your password."),
});

export const forgotPasswordSchema = z.object({ email: emailText });

export const newPassword = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(128, "Use 128 characters or fewer.")
  .regex(/^(?=.*[A-Za-z])(?=.*\d)/, "Use at least one letter and one number.");

/** Puts an error on `confirmPassword` when it differs from `password`. */
export function checkPasswordsMatch(
  { password, confirmPassword }: { password: string; confirmPassword: string },
  context: z.RefinementCtx,
) {
  if (confirmPassword && confirmPassword !== password) {
    context.addIssue({
      code: "custom",
      path: ["confirmPassword"],
      message: "The passwords do not match.",
    });
  }
}

export const confirmPassword = z.string().min(1, "Enter the password again.");

export const registerSchema = z
  .object({
    fullName: requiredText("Enter your name."),
    email: emailText,
    password: newPassword,
    confirmPassword,
    terms: z.boolean().refine((accepted) => accepted, "Accept the terms to create an account."),
    news: z.boolean(),
  })
  .superRefine(checkPasswordsMatch);

/** The code from the email that finishes registering. */
export const verifyEmailSchema = z.object({ email: emailText, code: verificationCode });

export const resetPasswordSchema = z
  .object({
    email: emailText,
    code: verificationCode,
    password: newPassword,
    confirmPassword,
  })
  .superRefine(checkPasswordsMatch);

const codeRecipient = z.object({
  channel: z.enum(["email", "phone"]),
  identifier: z.string().trim(),
});

/** The identifier is an email address or a phone number, by the channel. */
function checkIdentifier(
  { channel, identifier }: z.infer<typeof codeRecipient>,
  context: z.RefinementCtx,
) {
  const rule = channel === "email" ? emailText : phoneText;
  const issue = rule.safeParse(identifier).error?.issues[0];
  if (issue) context.addIssue({ code: "custom", path: ["identifier"], message: issue.message });
}

/** Where the sign-in code goes. */
export const codeRecipientSchema = codeRecipient.superRefine(checkIdentifier);

export const codeSignInSchema = codeRecipient
  .extend({ code: verificationCode })
  .superRefine(checkIdentifier);

export type SignInDetails = z.infer<typeof signInSchema>;
export type ForgotPasswordDetails = z.infer<typeof forgotPasswordSchema>;
export type RegisterDetails = z.infer<typeof registerSchema>;
export type VerifyEmailDetails = z.infer<typeof verifyEmailSchema>;
export type ResetPasswordDetails = z.infer<typeof resetPasswordSchema>;
export type CodeRecipient = z.infer<typeof codeRecipientSchema>;
export type CodeSignInDetails = z.infer<typeof codeSignInSchema>;
