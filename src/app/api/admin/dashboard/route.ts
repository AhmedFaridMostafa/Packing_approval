import { checkApiAdmin } from "@/lib/auth-helpers";
import { getAdminDashboardData } from "@/server/services/admin.service";
import {
  apiSuccess,
  apiUnauthorized,
  handleApiError,
} from "@/lib/api-response";
import { getTranslations } from "next-intl/server";

export async function GET(request: Request) {
  const t = await getTranslations("api.errors");
  try {
    const authResult = await checkApiAdmin(request.headers);
    if (!authResult.authorized) {
      return apiUnauthorized(t);
    }

    const data = await getAdminDashboardData(request.headers);
    return apiSuccess(data);
  } catch (error: unknown) {
    return handleApiError(error, t);
  }
}
