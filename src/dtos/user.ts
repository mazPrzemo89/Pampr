import { z } from "zod";

export const CreateUserDto = z
  .object({
    name: z.string().min(1),
    email: z.email(),
    phone: z.string().optional(),
  })
  .strict();

export type CreateUserDto = z.infer<typeof CreateUserDto>;
