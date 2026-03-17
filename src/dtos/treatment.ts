import { z } from "zod";

export const CreateTreatmentDto = z.object({
  type: z.string().min(1),
  price: z.number().nonnegative(),
  duration: z.number().int().positive(),
  category_id: z.string().uuid("Invalid category ID format"),
});

export type CreateTreatmentDto = z.infer<typeof CreateTreatmentDto>;
