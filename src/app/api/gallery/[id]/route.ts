import { NextRequest } from "next/server";
import { galleryService } from "@/lib/services/gallery.service";
import { handleApiError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const admin = await requireAdminSession();
    const { id } = await params;
    const body = await request.json();
    const updated = await galleryService.update(id, body, admin.id);
    return jsonOk(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/gallery/[id]");
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  try {
    const admin = await requireAdminSession();
    const { id } = await params;
    await galleryService.delete(id, admin.id);
    return jsonOk({ deleted: true });
  } catch (error) {
    return handleApiError(error, "DELETE /api/gallery/[id]");
  }
}
