import { z } from "zod";

export const CreateStaffDto = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
});

export type CreateStaffDto = z.infer<typeof CreateStaffDto>;
