import { query } from "@/db/index.js";
import { Treatment } from "@/types/index.js";
import { CreateTreatmentDto } from "@/dtos/treatment.js";
import { ITreatmentRepository } from "@/repositories/interfaces.js";

export class TreatmentRepository implements ITreatmentRepository {
  async findByCategory(categoryId: string): Promise<Treatment[]> {
    return query<Treatment>(
      "SELECT * FROM treatment WHERE category_id = $1 ORDER BY type",
      [categoryId],
    );
  }

  async findByBusiness(businessId: string): Promise<Treatment[]> {
    return query<Treatment>(
      "SELECT * FROM treatment WHERE business_id = $1 ORDER BY type",
      [businessId],
    );
  }

  async create(businessId: string, data: CreateTreatmentDto): Promise<Treatment> {
    const [treatment] = await query<Treatment>(
      `INSERT INTO treatment (type, business_id, price, duration, category_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        data.type,
        businessId,
        data.price,
        data.duration,
        data.category_id,
      ],
    );
    return treatment;
  }
}
