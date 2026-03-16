import { z } from "zod";
import { Fund } from "@/types/index.js";

export const CreateFundDto = z.object({
  name: z.string().min(1),
  vintage_year: z.number().int().min(1900).max(new Date().getFullYear()),
  target_size_usd: z.number().positive(),
  status: z.enum(["Fundraising", "Investing", "Closed"]),
});

export const UpdateFundDto = CreateFundDto.extend({
  id: z.string().uuid(),
});

export type CreateFundDto = z.infer<typeof CreateFundDto>;
export type UpdateFundDto = z.infer<typeof UpdateFundDto>;

export function toFundResponse(fund: Fund) {
  return {
    ...fund,
    vintage_year: Number(fund.vintage_year),
    target_size_usd: parseFloat(fund.target_size_usd),
  };
}
