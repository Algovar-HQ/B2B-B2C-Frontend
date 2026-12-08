// coding-standard: maintained
import "server-only";
import { api } from "@/lib/api-client";

/** The signed-in person as the backend sends it (`UserProfileDto`). */
export type ApiUser = {
  email: string | null;
  phone: string | null;
  email_verified_at: string | null;
  phone_verified_at: string | null;
  full_name: string;
  country_code: string | null;
  marketing_opt_in: boolean;
};

type UpdateProfileBody = Partial<{ full_name: string; phone: string; marketing_opt_in: boolean }>;

export const usersApi = {
  me: () => api.get<ApiUser>("/users/me"),

  updateMe: (body: UpdateProfileBody) => api.patch<ApiUser>("/users/me", body),
};
