import { auth } from "@/lib/auth/auth";

type BetterAuthSession = NonNullable<
  Awaited<ReturnType<typeof auth.api.getSession>>
>;

// `user.role` is normalized to the global Role alias ("admin" | "user") —
// never null/undefined like better-auth's raw UserWithRole.
export type ApiAuthSession = Omit<BetterAuthSession, "user"> & {
  user: Omit<BetterAuthSession["user"], "role"> & {
    role: Role;
  };
};

type ApiAuthCheckResult =
  | { authorized: false; session: null }
  | { authorized: true; session: ApiAuthSession };

export const getApiAuthSession = (headers: Headers) => {
  return auth.api.getSession({ headers });
};

export const checkApiAuth = async (
  headers: Headers,
): Promise<ApiAuthCheckResult> => {
  const session = await getApiAuthSession(headers);
  if (!session?.user) return { authorized: false, session: null };
  return { authorized: true, session: session as ApiAuthSession };
};

export const checkApiAdmin = async (headers: Headers) => {
  const authCheck = await checkApiAuth(headers);
  if (!authCheck.authorized) return { authorized: false, session: null };
  if (authCheck.session.user.role !== "admin")
    return { authorized: false, session: authCheck.session };
  return { authorized: true, session: authCheck.session };
};
