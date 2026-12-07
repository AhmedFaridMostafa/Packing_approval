import type { z } from "zod";
import type { apiCountrySchema } from "@/lib/validations";

export type ApiCountryPayload = z.output<ReturnType<typeof apiCountrySchema>>;
