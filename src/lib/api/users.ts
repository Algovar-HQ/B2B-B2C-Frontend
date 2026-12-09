// coding-standard: maintained
import { api } from "@/lib/api-client";

/** The signed-in user, as `GET /users/me` answers. */
export type UserProfile = {
  email?: string | null;
  phone?: string | null;
  email_verified_at?: string | null;
  phone_verified_at?: string | null;
  mfa_enabled?: boolean;
  full_name?: string;
  country_code?: string | null;
  phone_country_code?: string | null;
  timezone?: string | null;
  marketing_opt_in?: boolean;
  /** Such as "customer", "b2b_buyer" or "seller". */
  roles?: string[];
};

export type ProfileChanges = Partial<{
  full_name: string;
  phone: string | null;
  country_code: string | null;
  phone_country_code: string | null;
  timezone: string | null;
  marketing_opt_in: boolean;
}>;

export const usersApi = {
  me: () => api.get<UserProfile>("/users/me"),

  updateMe: (data: ProfileChanges) =>
    api.patch<UserProfile>("/users/me", data, {
      country_code: "country",
      phone_country_code: "phoneCountry",
      timezone: "timeZone",
      marketing_opt_in: "offers",
    }),
};
