import type { z } from "zod";
import type {
  apiAdminCreateUserSchema,
  apiBanUserSchema,
  apiProfileSchema,
  roleUpdateSchema,
} from "@/lib/validations";

export type ApiAdminCreateUserPayload = z.output<
  ReturnType<typeof apiAdminCreateUserSchema>
>;
export type ApiProfilePayload = z.output<ReturnType<typeof apiProfileSchema>>;
export type ApiBanUserPayload = z.output<ReturnType<typeof apiBanUserSchema>>;
export type RoleUpdatePayload = z.output<ReturnType<typeof roleUpdateSchema>>;
