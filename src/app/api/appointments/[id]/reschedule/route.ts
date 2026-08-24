import { NextRequest } from "next/server";
import { appointmentService } from "@/lib/services/appointment.service";
import { handleApiError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// PATCH /api/appointments/:id/reschedule — admin only
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const admin = await requireAdminSession();
    const { id } = await params;
    const body = await request.json();
    const updated = await appointmentService.reschedule(id, body, admin.id);
    return jsonOk(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/appointments/[id]/reschedule");
  }
}
