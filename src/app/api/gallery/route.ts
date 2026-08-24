import { NextRequest } from "next/server";
import { galleryService } from "@/lib/services/gallery.service";
import { handleApiError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";

// GET /api/gallery — public: published only (optional ?category=), admin: ?all=true
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    if (searchParams.get("all") === "true") {
      await requireAdminSession();
      return jsonOk(await galleryService.listAll());
    }
    const category = searchParams.get("category") ?? undefined;
    return jsonOk(await galleryService.listPublished(category));
  } catch (error) {
    return handleApiError(error, "GET /api/gallery");
  }
}

// POST /api/gallery — admin only
export async function POST(request: NextRequest) {
  try {
    const admin = await requireAdminSession();
    const body = await request.json();
    const image = await galleryService.create(body, admin.id);
    return jsonOk(image, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/gallery");
  }
}
