import type { z } from "zod";
import type { apiCountrySchema } from "@/lib/validations";

export type ApiCountryPayload = z.output<ReturnType<typeof apiCountrySchema>>;

export type CountryWriteInput = Pick<
  ApiCountryPayload,
  "name_en" | "name_ar" | "flag_url"
>;
