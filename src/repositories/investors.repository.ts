import { randomUUID } from "node:crypto";
import { query } from "@/db/index.js";
import { Investor } from "@/types/index.js";
import { CreateInvestorDto } from "@/dtos/investors.js";
import { IInvestorRepository } from "@/repositories/interfaces.js";

export class InvestorRepository implements IInvestorRepository {
  async findAll(): Promise<Investor[]> {
    return query<Investor>("SELECT * FROM investors ORDER BY created_at DESC");
  }

  async findById(id: string): Promise<Investor | null> {
    const [investor] = await query<Investor>(
      "SELECT * FROM investors WHERE id = $1",
      [id],
    );
    return investor ?? null;
  }

  async create(data: CreateInvestorDto): Promise<Investor> {
    const [investor] = await query<Investor>(
      `INSERT INTO investors (id, name, investor_type, email)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [randomUUID(), data.name, data.investor_type, data.email],
    );
    return investor;
  }
}
