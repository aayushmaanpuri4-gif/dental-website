import { clinicSettingService } from "@/lib/services/clinic-setting.service";
import { CLINIC_SETTING_KEYS, type ClinicSettingKey } from "@/lib/validations/clinic-setting";

export const PLACEHOLDER_VALUE = "TO BE PROVIDED";

export type ClinicSettings = Record<ClinicSettingKey, string>;

/** Fetches all clinic settings, guaranteeing every known key is present. */
export async function getSiteSettings(): Promise<ClinicSettings> {
  const stored = await clinicSettingService.getAll();
  const result = {} as ClinicSettings;
  for (const key of CLINIC_SETTING_KEYS) {
    result[key] = stored[key] ?? PLACEHOLDER_VALUE;
  }
  return result;
}

export function isPlaceholder(value: string | undefined | null): boolean {
  return !value || value.trim() === "" || value.trim() === PLACEHOLDER_VALUE;
}
