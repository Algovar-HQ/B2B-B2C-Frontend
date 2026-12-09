// coding-standard: maintained
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useClearReads } from "@/hooks/queries/use-auth";
import { authApi } from "@/lib/api/auth";
import { usersApi, type UserProfile } from "@/lib/api/users";
import { ApiError, endSession, hasSession } from "@/lib/api-client";
import { queryKeys } from "@/lib/queryKeys";
import { sanitize } from "@/lib/utils";
import type {
  ChangePasswordDetails,
  ContactCodeDetails,
  ContactKind,
  NotificationsDetails,
  ProfileDetails,
  TwoStepOffDetails,
  TwoStepOnDetails,
} from "@/schemas/account.schema";
import type { Profile, Session } from "@/types/account";
import type { FormResult } from "@/types/form";

function toProfile(user: UserProfile): Profile {
  const profile = sanitize(user);
  return {
    fullName: profile?.full_name ?? "",
    email: profile?.email ?? "",
    phone: profile?.phone ?? "",
    country: profile?.country_code ?? "",
    phoneCountry: profile?.phone_country_code ?? "",
    timeZone: profile?.timezone ?? "",
    emailVerified: Boolean(profile?.email_verified_at),
    phoneVerified: Boolean(profile?.phone_verified_at),
    twoStep: Boolean(profile?.mfa_enabled),
    marketingOptIn: Boolean(profile?.marketing_opt_in),
    roles: sanitize(profile?.roles, "array"),
  };
}

/** The signed-in user, or `null` when this browser has no session or it ended. */
export const useProfile = () =>
  useQuery({
    queryKey: queryKeys.profile,
    queryFn: async (): Promise<Profile | null> => {
      if (!hasSession()) return null;
      try {
        return toProfile(await usersApi.me());
      } catch (error) {
        if (!(error instanceof ApiError && error.status === 401)) throw error;
        endSession();
        return null;
      }
    },
  });

/** Devices where the account is signed in. None once the session of this browser ended. */
export const useSessions = () =>
  useQuery({
    queryKey: queryKeys.sessions,
    queryFn: async (): Promise<Session[]> =>
      sanitize(hasSession() ? await authApi.sessions() : [], "array").map((session) => ({
        id: session?.id ?? "",
        userAgent: session?.user_agent ?? "",
        ipAddress: session?.ip_address ?? "",
        lastUsedAt: session?.last_used_at ?? "",
        current: Boolean(session?.is_current),
      })),
  });

/** An empty choice clears the value. */
export const useSaveProfile = () => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, ProfileDetails>({
    mutationFn: async ({ fullName, phone, country, phoneCountry, timeZone }) => {
      await usersApi.updateMe({
        full_name: fullName,
        phone: phone || null,
        country_code: country || null,
        phone_country_code: phoneCountry || null,
        timezone: timeZone || null,
      });
      return { message: "Profile saved" };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.profile }),
  });
};

/** The other devices are signed out after it. */
export const useChangePassword = () => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, ChangePasswordDetails>({
    mutationFn: ({ currentPassword, password }) =>
      authApi.changePassword({ current_password: currentPassword, new_password: password }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.sessions }),
  });
};

export const useRequestContactCode = () =>
  useMutation<FormResult, Error, ContactKind>({
    mutationFn: ({ contact }) => authApi.requestContactCode(contact),
  });

export const useVerifyContact = () => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, ContactCodeDetails>({
    mutationFn: ({ contact, code }) => authApi.confirmContact(contact, code),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.profile }),
  });
};

/** A new secret for the authenticator app. Nothing changes until `useTurnOnTwoStep` gets its first code. */
export const useSetUpTwoStep = () =>
  useMutation<{ secret: string; uri: string }, Error, void>({
    mutationFn: async () => {
      const setup = sanitize(await authApi.setUpTwoStep());
      return { secret: setup?.secret ?? "", uri: setup?.otpauth_uri ?? "" };
    },
  });

/** Answers with the backup codes, which the backend shows this once. */
export const useTurnOnTwoStep = () => {
  const queryClient = useQueryClient();
  return useMutation<FormResult & { backupCodes: string[] }, Error, TwoStepOnDetails>({
    mutationFn: async ({ code }) => {
      const answer = sanitize(await authApi.enableTwoStep(code));
      return {
        message: "Two-step sign-in is on",
        backupCodes: sanitize(answer?.backup_codes, "array"),
      };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.profile }),
  });
};

export const useTurnOffTwoStep = () => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, TwoStepOffDetails>({
    mutationFn: async ({ code, currentPassword }) => {
      await authApi.disableTwoStep({ code, password: currentPassword });
      return { message: "Two-step sign-in is off" };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.profile }),
  });
};

/** Only offers have a setting in the backend; emails about messages and quotes always come. */
export const useSaveNotifications = () => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, NotificationsDetails>({
    mutationFn: async ({ messages, quotes, offers }) => {
      await usersApi.updateMe({ marketing_opt_in: offers });
      return {
        message:
          messages && quotes
            ? "Notification settings saved"
            : "Offers saved. Emails about messages and quotes cannot be turned off yet.",
      };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.profile }),
  });
};

export const useRevokeSession = () => {
  const queryClient = useQueryClient();
  return useMutation<FormResult, Error, string>({
    mutationFn: authApi.revokeSession,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.sessions }),
  });
};

/** Every device, this one too. */
export const useSignOutEverywhere = () => {
  const clearReads = useClearReads();
  return useMutation<FormResult, Error, void>({
    mutationFn: () => authApi.logoutAll(),
    onSuccess: () => {
      endSession();
      clearReads();
    },
  });
};
