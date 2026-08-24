import { NextRequest } from "next/server";
import { dentalServiceService } from "@/lib/services/service.service";
import { handleApiError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

interface RouteParams {
  params: Promise<{ id: string; imageId: string }>;
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  try {
    const admin = await requireAdminSession();
    const { imageId } = await params;
    await dentalServiceService.deleteImage(imageId, admin.id);
    return jsonOk({ deleted: true });
  } catch (error) {
    return handleApiError(error, "DELETE /api/services/[id]/images/[imageId]");
  }
}
