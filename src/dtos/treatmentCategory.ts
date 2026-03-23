import { z } from "zod";

export const CreateTreatmentCategoryDto = z
  .object({
    name: z.string().min(1),
  })
  .strict();

export type CreateTreatmentCategoryDto = z.infer<
  typeof CreateTreatmentCategoryDto
>;

export const UpdateTreatmentCategoryDto = CreateTreatmentCategoryDto.partial();
export type UpdateTreatmentCategoryDto = z.infer<typeof UpdateTreatmentCategoryDto>;
