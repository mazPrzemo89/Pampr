import { Admin } from "@/types/index.js";
import { IAdminRepository } from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";

export interface IAdminService {
  getById(id: string): Promise<Admin>;
  linkToBusiness(adminId: string, businessId: string): Promise<void>;
  verifyBusinessAccess(adminId: string, businessId: string): Promise<void>;
  checkBusinessLimit(adminId: string): Promise<void>;
  getBusinessIds(adminId: string): Promise<string[]>;
}

export class AdminService implements IAdminService {
  constructor(private admins: IAdminRepository) {}

  async getById(id: string): Promise<Admin> {
    const admin = await this.admins.findById(id);
    if (!admin) throw new Error("Admin not found");
    return admin;
  }

  async linkToBusiness(adminId: string, businessId: string): Promise<void> {
    await this.admins.linkToBusiness(adminId, businessId);
  }

  async verifyBusinessAccess(adminId: string, businessId: string): Promise<void> {
    const linked = await this.admins.isLinkedToBusiness(adminId, businessId);
    if (!linked) throw new AppError(403, "Forbidden");
  }

  async getBusinessIds(adminId: string): Promise<string[]> {
    return this.admins.findBusinessIds(adminId);
  }

  async checkBusinessLimit(adminId: string): Promise<void> {
    const admin = await this.getById(adminId);
    const count = await this.admins.countBusinesses(adminId);
    if (count >= admin.business_limit) {
      throw new AppError(422, `Business limit reached: your account allows a maximum of ${admin.business_limit} business`);
    }
  }
}
