import { NextRequest } from "next/server";
import { appointmentService } from "@/lib/services/appointment.service";
import { appointmentRepository } from "@/lib/repositories/appointment.repository";
import { handleApiError, jsonError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/appointments/:id — admin only
export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    await requireAdminSession();
    const { id } = await params;
    const appointment = await appointmentRepository.findById(id);
    if (!appointment) return jsonError("Appointment not found.", 404);
    return jsonOk(appointment);
  } catch (error) {
    return handleApiError(error, "GET /api/appointments/[id]");
  }
}

// PATCH /api/appointments/:id — admin only, update status/notes
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const admin = await requireAdminSession();
    const { id } = await params;
    const body = await request.json();
    const updated = await appointmentService.updateStatus(id, body, admin.id);
    return jsonOk(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/appointments/[id]");
  }
}
