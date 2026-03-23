import { Treatment } from "@/types/index.js";
import { CreateTreatmentDto, UpdateTreatmentDto } from "@/dtos/treatment.js";
import { ITreatmentRepository } from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";

export interface ITreatmentService {
  listByCategory(categoryId: string): Promise<Treatment[]>;
  listByBusiness(businessId: string): Promise<Treatment[]>;
  getById(id: string): Promise<Treatment>;
  createForBusiness(businessId: string, categoryId: string, data: CreateTreatmentDto): Promise<Treatment>;
  update(id: string, data: UpdateTreatmentDto): Promise<Treatment>;
}

export class TreatmentService implements ITreatmentService {
  constructor(private treatments: ITreatmentRepository) {}

  async listByCategory(categoryId: string): Promise<Treatment[]> {
    return this.treatments.findByCategory(categoryId);
  }

  async listByBusiness(businessId: string): Promise<Treatment[]> {
    return this.treatments.findByBusiness(businessId);
  }

  async getById(id: string): Promise<Treatment> {
    const treatment = await this.treatments.findById(id);
    if (!treatment) throw new AppError(404, "Treatment not found");
    return treatment;
  }

  async createForBusiness(
    businessId: string,
    categoryId: string,
    data: CreateTreatmentDto,
  ): Promise<Treatment> {
    return this.treatments.create(businessId, categoryId, data);
  }

  async update(id: string, data: UpdateTreatmentDto): Promise<Treatment> {
    return this.treatments.update(id, data);
  }
}
