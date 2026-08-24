import { NextRequest } from "next/server";
import { dentalServiceService } from "@/lib/services/service.service";
import { handleApiError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const admin = await requireAdminSession();
    const { id } = await params;
    const body = await request.json();
    const image = await dentalServiceService.addImage(id, body, admin.id);
    return jsonOk(image, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/services/[id]/images");
  }
}
