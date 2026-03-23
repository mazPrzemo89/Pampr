import { z } from "zod";

export const CreateBusinessDto = z
  .object({
    name: z.string().min(1),
    email: z.email(),
    phone: z.string(),
    address: z.string(),
    opening_times: z.string(),
  })
  .strict();

export type CreateBusinessDto = z.infer<typeof CreateBusinessDto>;

export const UpdateBusinessDto = CreateBusinessDto.partial();
export type UpdateBusinessDto = z.infer<typeof UpdateBusinessDto>;
