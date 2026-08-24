import { clinicSettingRepository } from "@/lib/repositories/clinic-setting.repository";
import { bulkUpdateClinicSettingsSchema } from "@/lib/validations/clinic-setting";
import { recordAuditLog } from "@/lib/audit";

export const clinicSettingService = {
  getAll() {
    return clinicSettingRepository.findAll();
  },

  async update(rawInput: unknown, adminUserId: string) {
    const input = bulkUpdateClinicSettingsSchema.parse(rawInput);
    await clinicSettingRepository.upsertMany(input.settings);
    await recordAuditLog({
      userId: adminUserId,
      action: "CLINIC_SETTINGS_UPDATED",
      entityType: "ClinicSetting",
      metadata: { keys: input.settings.map((s) => s.key) },
    });
    return clinicSettingRepository.findAll();
  },
};
