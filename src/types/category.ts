import type { z } from "zod";
import type {
  apiCategorySchema,
  apiCategoryReorderSchema,
} from "@/lib/validations";

export type ApiCategoryPayload = z.output<ReturnType<typeof apiCategorySchema>>;
export type ApiCategoryReorderPayload = z.output<
  ReturnType<typeof apiCategoryReorderSchema>
>;
