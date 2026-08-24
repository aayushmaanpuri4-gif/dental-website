import { NextRequest } from "next/server";
import { dentalServiceService } from "@/lib/services/service.service";
import { handleApiError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

// GET /api/services — public: published only, unless admin (?all=true)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    if (searchParams.get("all") === "true") {
      await requireAdminSession();
      return jsonOk(await dentalServiceService.listAll());
    }
    return jsonOk(await dentalServiceService.listPublished());
  } catch (error) {
    return handleApiError(error, "GET /api/services");
  }
}

// POST /api/services — admin only
export async function POST(request: NextRequest) {
  try {
    const admin = await requireAdminSession();
    const body = await request.json();
    const service = await dentalServiceService.create(body, admin.id);
    return jsonOk(service, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/services");
  }
}
