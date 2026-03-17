import { Treatment } from "@/types/index.js";
import { CreateTreatmentDto } from "@/dtos/treatment.js";
import { ITreatmentRepository } from "@/repositories/interfaces.js";

export interface ITreatmentService {
  listByCategory(categoryId: string): Promise<Treatment[]>;
  listByBusiness(businessId: string): Promise<Treatment[]>;
  createForBusiness(businessId: string, categoryId: string, data: CreateTreatmentDto): Promise<Treatment>;
}

export class TreatmentService implements ITreatmentService {
  constructor(private treatments: ITreatmentRepository) {}

  async listByCategory(categoryId: string): Promise<Treatment[]> {
    return this.treatments.findByCategory(categoryId);
  }

  async listByBusiness(businessId: string): Promise<Treatment[]> {
    return this.treatments.findByBusiness(businessId);
  }

  async createForBusiness(
    businessId: string,
    categoryId: string,
    data: CreateTreatmentDto,
  ): Promise<Treatment> {
    return this.treatments.create(businessId, categoryId, data);
  }
}
