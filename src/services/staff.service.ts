import { Staff } from "@/types/index.js";
import { CreateStaffDto, SetWorkingTimesDto } from "@/dtos/staff.js";
import { IStaffRepository } from "@/repositories/interfaces.js";

export interface IStaffService {
  listByBusiness(businessId: string): Promise<Staff[]>;
  listByBusinessIds(businessIds: string[]): Promise<Staff[]>;
  createForBusiness(businessId: string, data: CreateStaffDto): Promise<Staff>;
  getById(id: string): Promise<Staff>;
  deleteById(id: string): Promise<void>;
  setWorkingTimes(id: string, data: SetWorkingTimesDto): Promise<Staff>;
}

export class StaffService implements IStaffService {
  constructor(private staff: IStaffRepository) {}

  async listByBusiness(businessId: string): Promise<Staff[]> {
    return this.staff.findByBusiness(businessId);
  }

  async listByBusinessIds(businessIds: string[]): Promise<Staff[]> {
    return this.staff.findByBusinessIds(businessIds);
  }

  async createForBusiness(
    businessId: string,
    data: CreateStaffDto,
  ): Promise<Staff> {
    return this.staff.create(businessId, data);
  }

  async getById(id: string): Promise<Staff> {
    const staff = await this.staff.findById(id);
    if (!staff) throw new Error("Staff not found");
    return staff;
  }

  async deleteById(id: string): Promise<void> {
    await this.staff.deleteById(id);
  }

  async setWorkingTimes(id: string, data: SetWorkingTimesDto): Promise<Staff> {
    return this.staff.setWorkingTimes(id, data);
  }
}
