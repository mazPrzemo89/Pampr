import { query } from "@/db/index.js";
import { Treatment } from "@/types/index.js";
import { CreateTreatmentDto, UpdateTreatmentDto } from "@/dtos/treatment.js";
import { ITreatmentRepository } from "@/repositories/interfaces.js";

export class TreatmentRepository implements ITreatmentRepository {
  async findByCategory(categoryId: string): Promise<Treatment[]> {
    return query<Treatment>(
      "SELECT * FROM treatment WHERE category_id = $1",
      [categoryId],
    );
  }

  async findByBusiness(businessId: string): Promise<Treatment[]> {
    return query<Treatment>(
      "SELECT * FROM treatment WHERE business_id = $1",
      [businessId],
    );
  }

  async findById(id: string): Promise<Treatment | null> {
    const [treatment] = await query<Treatment>(
      "SELECT * FROM treatment WHERE id = $1",
      [id],
    );
    return treatment ?? null;
  }

  async create(businessId: string, categoryId: string, data: CreateTreatmentDto): Promise<Treatment> {
    const [treatment] = await query<Treatment>(
      `INSERT INTO treatment (name, business_id, price, duration, category_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [data.name, businessId, data.price, data.duration, categoryId],
    );
    return treatment;
  }

  async update(id: string, data: UpdateTreatmentDto): Promise<Treatment> {
    const [treatment] = await query<Treatment>(
      `UPDATE treatment
       SET name = COALESCE($1, name),
           price = COALESCE($2, price),
           duration = COALESCE($3, duration)
       WHERE id = $4 RETURNING *`,
      [data.name ?? null, data.price ?? null, data.duration ?? null, id],
    );
    return treatment;
  }
}
