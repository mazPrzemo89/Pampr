import { randomUUID } from "node:crypto";
import { query } from "@/db/index.js";
import { Investment } from "@/types/index.js";
import { CreateInvestmentDto } from "@/dtos/investments.js";
import { IInvestmentRepository } from "@/repositories/interfaces.js";

export class InvestmentRepository implements IInvestmentRepository {
  async findByFund(fundId: string): Promise<Investment[]> {
    return query<Investment>(
      "SELECT * FROM investments WHERE fund_id = $1",
      [fundId],
    );
  }

  async create(fundId: string, data: CreateInvestmentDto): Promise<Investment> {
    const [investment] = await query<Investment>(
      `INSERT INTO investments (id, investor_id, fund_id, amount_usd, investment_date)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        randomUUID(),
        data.investor_id,
        fundId,
        data.amount_usd,
        data.investment_date,
      ],
    );
    return investment;
  }
}
