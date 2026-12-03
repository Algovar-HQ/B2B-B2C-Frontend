// coding-standard: maintained
import { z } from "zod";
import { emailText, requiredText } from "@/schemas/fields.schema";

export const signInSchema = z.object({
  email: emailText,
  password: z.string().min(1, "Enter your password."),
});

export const forgotPasswordSchema = z.object({ email: emailText });

export const registerSchema = z
  .object({
    accountType: z.enum(["customer", "business"], "Choose an account type."),
    fullName: requiredText("Enter your name."),
    company: z.string().trim().max(200, "Use 200 characters or fewer."),
    email: emailText,
    password: z
      .string()
      .min(8, "Use at least 8 characters.")
      .max(128, "Use 128 characters or fewer."),
    confirmPassword: z.string().min(1, "Enter the password again."),
  })
  .superRefine((details, context) => {
    if (details.accountType === "business" && !details.company) {
      context.addIssue({
        code: "custom",
        path: ["company"],
        message: "Enter your company name.",
      });
    }
    if (details.confirmPassword && details.confirmPassword !== details.password) {
      context.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "The passwords do not match.",
      });
    }
  });

export type SignInDetails = z.infer<typeof signInSchema>;
export type ForgotPasswordDetails = z.infer<typeof forgotPasswordSchema>;
export type RegisterDetails = z.infer<typeof registerSchema>;
