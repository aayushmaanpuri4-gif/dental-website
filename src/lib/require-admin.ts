import { auth } from "@/lib/auth";
import { ApiError } from "@/lib/api-utils";

export async function requireAdminSession() {
  const session = await auth();
  if (!session?.user) {
    throw new ApiError(401, "Authentication required.");
  }
  return session.user;
}
