import { z } from "zod";

export const CreateInvestorDto = z.object({
  name: z.string().min(1, "Name is required"),
  investor_type: z.enum(["Individual", "Institution", "Family Office"]),
  email: z.email("Invalid email format"),
});

export type CreateInvestorDto = z.infer<typeof CreateInvestorDto>;
