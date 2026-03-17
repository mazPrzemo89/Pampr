import { z } from "zod";

export const CreateTreatmentCategoryDto = z.object({
  name: z.string().min(1),
});

export type CreateTreatmentCategoryDto = z.infer<
  typeof CreateTreatmentCategoryDto
>;
