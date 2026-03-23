import { z } from "zod";

export const CreateTreatmentDto = z
  .object({
    name: z.string().min(1),
    price: z.number().nonnegative(),
    duration: z.number().int().positive(),
  })
  .strict();

export type CreateTreatmentDto = z.infer<typeof CreateTreatmentDto>;

export const UpdateTreatmentDto = CreateTreatmentDto;
export type UpdateTreatmentDto = CreateTreatmentDto;
