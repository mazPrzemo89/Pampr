import { Business } from "@/types/index.js";
import { CreateBusinessDto, UpdateBusinessDto, SetOpeningTimesDto } from "@/dtos/business.js";
import { IBusinessRepository } from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";

export interface IBusinessService {
  listAll(): Promise<Business[]>;
  listByAdmin(adminId: string): Promise<Business[]>;
  getById(id: string): Promise<Business>;
  create(data: CreateBusinessDto): Promise<Business>;
  update(id: string, data: UpdateBusinessDto): Promise<Business>;
  setOpeningTimes(id: string, data: SetOpeningTimesDto): Promise<Business>;
}

export class BusinessService implements IBusinessService {
  constructor(private businesses: IBusinessRepository) {}

  async listAll(): Promise<Business[]> {
    return this.businesses.findAll();
  }

  async listByAdmin(adminId: string): Promise<Business[]> {
    return this.businesses.findByAdminId(adminId);
  }

  async getById(id: string): Promise<Business> {
    const business = await this.businesses.findById(id);
    if (!business) throw new AppError(404, "Business not found");
    return business;
  }

  async create(data: CreateBusinessDto): Promise<Business> {
    return this.businesses.create(data);
  }

  async update(id: string, data: UpdateBusinessDto): Promise<Business> {
    return this.businesses.update(id, data);
  }

  async setOpeningTimes(id: string, data: SetOpeningTimesDto): Promise<Business> {
    return this.businesses.setOpeningTimes(id, data);
  }
}
