import { NextRequest } from "next/server";
import { clinicSettingService } from "@/lib/services/clinic-setting.service";
import { handleApiError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

// GET /api/clinic-settings — public
export async function GET() {
  try {
    return jsonOk(await clinicSettingService.getAll());
  } catch (error) {
    return handleApiError(error, "GET /api/clinic-settings");
  }
}

// PATCH /api/clinic-settings — admin only, bulk upsert
export async function PATCH(request: NextRequest) {
  try {
    const admin = await requireAdminSession();
    const body = await request.json();
    const updated = await clinicSettingService.update(body, admin.id);
    return jsonOk(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/clinic-settings");
  }
}
