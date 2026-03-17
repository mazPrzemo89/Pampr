import { TreatmentCategory } from "@/types/index.js";
import { CreateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { ITreatmentCategoryRepository } from "@/repositories/interfaces.js";

export interface ITreatmentCategoryService {
  listByBusiness(businessId: string): Promise<TreatmentCategory[]>;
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

  async createForBusiness(
    businessId: string,
    data: CreateTreatmentCategoryDto,
  ): Promise<TreatmentCategory> {
    return this.categories.create(businessId, data);
  }
}
