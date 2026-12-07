import type { z } from "zod";
import type {
  apiRegionSchema,
  apiRegionUpdateSchema,
  regionsParamsSchema,
} from "@/lib/validations";

export type ApiRegionPayload = z.output<ReturnType<typeof apiRegionSchema>>;
export type ApiRegionUpdatePayload = z.output<
  ReturnType<typeof apiRegionUpdateSchema>
>;
export type RegionsParamsOutput = z.output<
  ReturnType<typeof regionsParamsSchema>
>;
