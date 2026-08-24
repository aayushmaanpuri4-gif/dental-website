import { z } from "zod";

/**
 * Known clinic setting keys. The settings table is a flexible key/value
 * store (see ClinicSetting model) so new keys can be introduced by the
 * admin UI without a migration, but we whitelist the keys we know about
 * so the public site can render them predictably.
 */
export const CLINIC_SETTING_KEYS = [
  "clinicName",
  "dentistName",
  "dentistExperience",
  "dentistPastPosition",
  "dentistBio",
  "heroHeadline",
  "phone",
  "email",
  "address",
  "openingHours",
  "mapEmbedUrl",
] as const;

export type ClinicSettingKey = (typeof CLINIC_SETTING_KEYS)[number];

export const updateClinicSettingSchema = z.object({
  key: z.enum(CLINIC_SETTING_KEYS),
  value: z.string().trim().max(5000),
});

export const bulkUpdateClinicSettingsSchema = z.object({
  settings: z.array(updateClinicSettingSchema).min(1),
});
