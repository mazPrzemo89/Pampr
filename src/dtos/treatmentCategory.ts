import { z } from "zod";

export const CreateTreatmentCategoryDto = z
  .object({
    name: z.string().min(1),
  })
  .strict();

export type CreateTreatmentCategoryDto = z.infer<
  typeof CreateTreatmentCategoryDto
>;

export const UpdateTreatmentCategoryDto = CreateTreatmentCategoryDto;
export type UpdateTreatmentCategoryDto = CreateTreatmentCategoryDto;
