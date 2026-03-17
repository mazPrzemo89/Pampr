import { z } from "zod";

export const CreateUserDto = z
  .object({
    name: z.string().regex(/^[a-zA-Z '-]+$/, "Name may only contain letters, spaces, hyphens, and apostrophes").min(1),
    email: z.email(),
    phone: z.string().optional(),
  })
  .strict();

export type CreateUserDto = z.infer<typeof CreateUserDto>;
