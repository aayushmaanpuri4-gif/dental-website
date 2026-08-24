import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { logger } from "@/lib/logger";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function jsonOk<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function jsonError(message: string, status = 400, details?: unknown) {
  return NextResponse.json({ success: false, error: message, details }, { status });
}

export async function handleApiError(error: unknown, context: string) {
  if (error instanceof ZodError) {
    return jsonError("Validation failed.", 422, error.flatten());
  }
  if (error instanceof ApiError) {
    return jsonError(error.message, error.status);
  }
  logger.error(`Unhandled error in ${context}`, {
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
  });
  return jsonError("An unexpected error occurred. Please try again.", 500);
}
