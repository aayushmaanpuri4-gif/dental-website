import { NextRequest } from "next/server";
import { dentalServiceService } from "@/lib/services/service.service";
import { serviceRepository } from "@/lib/repositories/service.repository";
import { handleApiError, jsonError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    await requireAdminSession();
    const { id } = await params;
    const service = await serviceRepository.findById(id);
    if (!service) return jsonError("Service not found.", 404);
    return jsonOk(service);
  } catch (error) {
    return handleApiError(error, "GET /api/services/[id]");
  }
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const admin = await requireAdminSession();
    const { id } = await params;
    const body = await request.json();
    const updated = await dentalServiceService.update(id, body, admin.id);
    return jsonOk(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/services/[id]");
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  try {
    const admin = await requireAdminSession();
    const { id } = await params;
    await dentalServiceService.delete(id, admin.id);
    return jsonOk({ deleted: true });
  } catch (error) {
    return handleApiError(error, "DELETE /api/services/[id]");
  }
}
