import { Admin } from "@/types/index.js";
import { IAdminRepository } from "@/repositories/interfaces.js";

export interface IAdminService {
  getById(id: string): Promise<Admin>;
}

export class AdminService implements IAdminService {
  constructor(private admins: IAdminRepository) {}

  async getById(id: string): Promise<Admin> {
    const admin = await this.admins.findById(id);
    if (!admin) throw new Error("Admin not found");
    return admin;
  }
}
