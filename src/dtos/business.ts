import { z } from "zod";

export const CreateBusinessDto = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  address: z.string().optional(),
});

export type CreateBusinessDto = z.infer<typeof CreateBusinessDto>;
