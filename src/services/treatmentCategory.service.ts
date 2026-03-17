import { TreatmentCategory } from "@/types/index.js";
import { CreateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { ITreatmentCategoryRepository } from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";

export interface ITreatmentCategoryService {
  listByBusiness(businessId: string): Promise<TreatmentCategory[]>;
  getById(id: string): Promise<TreatmentCategory>;
  createForBusiness(
    businessId: string,
    data: CreateTreatmentCategoryDto,
  ): Promise<TreatmentCategory>;
}

export class TreatmentCategoryService implements ITreatmentCategoryService {
  constructor(private categories: ITreatmentCategoryRepository) {}

  async listByBusiness(businessId: string): Promise<TreatmentCategory[]> {
    return this.categories.findByBusiness(businessId);
  }

  async getById(id: string): Promise<TreatmentCategory> {
    const category = await this.categories.findById(id);
    if (!category) throw new AppError(404, "Treatment category not found");
    return category;
  }

  async createForBusiness(
    businessId: string,
    data: CreateTreatmentCategoryDto,
  ): Promise<TreatmentCategory> {
    return this.categories.create(businessId, data);
  }
}
