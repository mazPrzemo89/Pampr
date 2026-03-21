import { Business } from "@/types/index.js";
import { CreateBusinessDto } from "@/dtos/business.js";
import { IBusinessRepository } from "@/repositories/interfaces.js";

export interface IBusinessService {
  listAll(): Promise<Business[]>;
  listByAdmin(adminId: string): Promise<Business[]>;
  create(data: CreateBusinessDto): Promise<Business>;
}

export class BusinessService implements IBusinessService {
  constructor(private businesses: IBusinessRepository) {}

  async listAll(): Promise<Business[]> {
    return this.businesses.findAll();
  }

  async listByAdmin(adminId: string): Promise<Business[]> {
    return this.businesses.findByAdminId(adminId);
  }

  async create(data: CreateBusinessDto): Promise<Business> {
    return this.businesses.create(data);
  }
}
