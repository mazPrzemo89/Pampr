import { randomUUID } from "node:crypto";
import { query } from "@/db/index.js";
import { Fund } from "@/types/index.js";
import { CreateFundDto } from "@/dtos/funds.js";
import { IFundRepository } from "@/repositories/interfaces.js";

export class FundRepository implements IFundRepository {
  async findAll(): Promise<Fund[]> {
    return query<Fund>("SELECT * FROM funds ORDER BY created_at DESC");
  }

  async findById(id: string): Promise<Fund | null> {
    const [fund] = await query<Fund>("SELECT * FROM funds WHERE id = $1", [id]);
    return fund ?? null;
  }

  async create(data: CreateFundDto): Promise<Fund> {
    const [fund] = await query<Fund>(
      `INSERT INTO funds (id, name, vintage_year, target_size_usd, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        randomUUID(),
        data.name,
        data.vintage_year,
        data.target_size_usd,
        data.status,
      ],
    );
    return fund;
  }

  async update(id: string, data: CreateFundDto): Promise<Fund | null> {
    const [fund] = await query<Fund>(
      `UPDATE funds
       SET name = $1, vintage_year = $2, target_size_usd = $3, status = $4
       WHERE id = $5
       RETURNING *`,
      [data.name, data.vintage_year, data.target_size_usd, data.status, id],
    );
    return fund ?? null;
  }
}
