import { query } from "@/db/index.js";
import { TreatmentCategory } from "@/types/index.js";
import { CreateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { ITreatmentCategoryRepository } from "@/repositories/interfaces.js";

export class TreatmentCategoryRepository implements ITreatmentCategoryRepository {
  async findByBusiness(businessId: string): Promise<TreatmentCategory[]> {
    return query<TreatmentCategory>(
      "SELECT * FROM treatment_category WHERE business_id = $1 ORDER BY name",
      [businessId],
    );
  }

  async create(
    businessId: string,
    data: CreateTreatmentCategoryDto,
  ): Promise<TreatmentCategory> {
    const [category] = await query<TreatmentCategory>(
      `INSERT INTO treatment_category (name, business_id)
       VALUES ($1, $2)
       RETURNING *`,
      [data.name, businessId],
    );
    return category;
  }
}
