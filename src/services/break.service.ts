import { StaffBreak } from "@/types/index.js";
import { IBreakRepository } from "@/repositories/interfaces.js";
import { IStaffRepository } from "@/repositories/interfaces.js";
import { IAdminService } from "@/services/admin.service.js";
import { AppError } from "@/middleware/error.js";
import { CreateBreakDto } from "@/dtos/staff.js";

export interface IBreakService {
  createForStaff(staffId: string, data: CreateBreakDto): Promise<StaffBreak>;
  deleteForStaff(staffId: string, breakId: string): Promise<void>;
  createForStaffByAdmin(adminId: string, staffId: string, data: CreateBreakDto): Promise<StaffBreak>;
  deleteForStaffByAdmin(adminId: string, staffId: string, breakId: string): Promise<void>;
}

export class BreakService implements IBreakService {
  constructor(
    private breaks: IBreakRepository,
    private staffRepo: IStaffRepository,
    private adminService: IAdminService,
  ) {}

  async createForStaff(staffId: string, data: CreateBreakDto): Promise<StaffBreak> {
    return this.breaks.create(staffId, data.date, data.start, data.end);
  }

  async deleteForStaff(staffId: string, breakId: string): Promise<void> {
    const brk = await this.breaks.findById(breakId);
    if (!brk) throw new AppError(404, "Break not found");
    if (brk.staff_id !== staffId) throw new AppError(403, "Forbidden");
    await this.breaks.deleteById(breakId);
  }

  async createForStaffByAdmin(adminId: string, staffId: string, data: CreateBreakDto): Promise<StaffBreak> {
    const staff = await this.staffRepo.findById(staffId);
    if (!staff) throw new AppError(404, "Staff not found");
    await this.adminService.verifyBusinessAccess(adminId, staff.business_id);
    return this.breaks.create(staffId, data.date, data.start, data.end);
  }

  async deleteForStaffByAdmin(adminId: string, staffId: string, breakId: string): Promise<void> {
    const [staff, brk] = await Promise.all([
      this.staffRepo.findById(staffId),
      this.breaks.findById(breakId),
    ]);
    if (!staff) throw new AppError(404, "Staff not found");
    if (!brk) throw new AppError(404, "Break not found");
    if (brk.staff_id !== staffId) throw new AppError(404, "Break not found");
    await this.adminService.verifyBusinessAccess(adminId, staff.business_id);
    await this.breaks.deleteById(breakId);
  }
}
