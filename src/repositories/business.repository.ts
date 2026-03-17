import { query } from "@/db/index.js";
import { Business } from "@/types/index.js";
import { CreateBusinessDto } from "@/dtos/business.js";
import { IBusinessRepository } from "@/repositories/interfaces.js";

export class BusinessRepository implements IBusinessRepository {
  async findAll(): Promise<Business[]> {
    return query<Business>("SELECT * FROM business ORDER BY name");
  }

  async findById(id: string): Promise<Business | null> {
    const [business] = await query<Business>(
      "SELECT * FROM business WHERE id = $1",
      [id],
    );
    return business ?? null;
  }

  async create(data: CreateBusinessDto): Promise<Business> {
    const [business] = await query<Business>(
      `INSERT INTO business (name, email, phone, address)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        data.name,
        data.email,
        data.phone ?? null,
        data.address ?? null,
      ],
    );
    return business;
  }
}
