import { z } from "zod";

export const CreateStaffDto = z.object({
  name: z.string().min(1),
  email: z.email(),
  phone: z.string(),
}).strict();

export type CreateStaffDto = z.infer<typeof CreateStaffDto>;
