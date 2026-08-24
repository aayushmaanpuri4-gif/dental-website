import { NextRequest } from "next/server";
import { appointmentService } from "@/lib/services/appointment.service";
import { handleApiError, jsonError, jsonOk } from "@/lib/api-utils";
import { requireAdminSession } from "@/lib/require-admin";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

// POST /api/appointments — public appointment booking
export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const limit = rateLimit(`appointments:create:${ip}`, { limit: 5, windowMs: 15 * 60 * 1000 });
    if (!limit.success) {
      return jsonError("Too many booking attempts. Please try again later.", 429);
    }

    const body = await request.json();
    const appointment = await appointmentService.book(body);

    logger.info("Appointment booked", { id: appointment.id });
    return jsonOk(
      {
        id: appointment.id,
        status: appointment.status,
        message: "Your appointment request has been received. The clinic will contact you to confirm.",
      },
      201
    );
  } catch (error) {
    return handleApiError(error, "POST /api/appointments");
  }
}

// GET /api/appointments — admin only, list with filters
export async function GET(request: NextRequest) {
  try {
    await requireAdminSession();

    const { searchParams } = new URL(request.url);
    const query = Object.fromEntries(searchParams.entries());
    const result = await appointmentService.list(query);

    return jsonOk(result);
  } catch (error) {
    return handleApiError(error, "GET /api/appointments");
  }
}
