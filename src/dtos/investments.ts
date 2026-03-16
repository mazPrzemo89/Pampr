import { z } from "zod";
import { Investment } from "@/types/index.js";

export const CreateInvestmentDto = z.object({
  investor_id: z.string().uuid("Invalid investor ID format"),
  amount_usd: z.number().positive("Amount must be positive"),
  investment_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
});

export type CreateInvestmentDto = z.infer<typeof CreateInvestmentDto>;

export function toInvestmentResponse(investment: Investment) {
  return {
    ...investment,
    amount_usd: parseFloat(investment.amount_usd),
  };
}
