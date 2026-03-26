import { Booking, BookedSlot } from "@/types/index.js";
import { IBookingRepository } from "@/repositories/interfaces.js";
import { IStaffRepository } from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";
import { CreateBreakDto } from "@/dtos/staff.js";

export interface IBookingService {
  listForBusinessForStaff(staffId: string, businessId: string): Promise<Booking[]>;
  listByBusiness(businessId: string): Promise<Booking[]>;
  getBookedSlots(staffId: string, date: string): Promise<BookedSlot[]>;
  createBreakForStaff(staffId: string, data: CreateBreakDto): Promise<Booking>;
  deleteBreakForStaff(staffId: string, breakId: string): Promise<void>;
  createBreakForAdmin(staffId: string, data: CreateBreakDto): Promise<Booking>;
  deleteBreakForAdmin(breakId: string): Promise<void>;
  findBreakById(id: string): Promise<Booking | null>;
}

export class BookingService implements IBookingService {
  constructor(
    private bookings: IBookingRepository,
    private staffRepo: IStaffRepository,
  ) {}

  async listByBusiness(businessId: string): Promise<Booking[]> {
    return this.bookings.findByBusiness(businessId);
  }

  async getBookedSlots(staffId: string, date: string): Promise<BookedSlot[]> {
    return this.bookings.findBookedSlots(staffId, date);
  }

  async listForBusinessForStaff(
    staffId: string,
    businessId: string,
  ): Promise<Booking[]> {
    const staff = await this.staffRepo.findById(staffId);
    if (!staff) throw new AppError(404, "Staff not found");
    if (staff.business_id !== businessId) {
      throw new AppError(403, "Forbidden");
    }
    return this.bookings.findByBusiness(businessId);
  }

  async createBreakForStaff(staffId: string, data: CreateBreakDto): Promise<Booking> {
    const staff = await this.staffRepo.findById(staffId);
    if (!staff) throw new AppError(404, "Staff not found");
    return this.bookings.createBreak(staffId, staff.business_id, data.date, data.start, data.end);
  }

  async deleteBreakForStaff(staffId: string, breakId: string): Promise<void> {
    const brk = await this.bookings.findBreakById(breakId);
    if (!brk) throw new AppError(404, "Break not found");
    if (brk.staff_id !== staffId) throw new AppError(403, "Forbidden");
    await this.bookings.deleteBreak(breakId);
  }

  async createBreakForAdmin(staffId: string, data: CreateBreakDto): Promise<Booking> {
    const staff = await this.staffRepo.findById(staffId);
    if (!staff) throw new AppError(404, "Staff not found");
    return this.bookings.createBreak(staffId, staff.business_id, data.date, data.start, data.end);
  }

  async deleteBreakForAdmin(breakId: string): Promise<void> {
    const brk = await this.bookings.findBreakById(breakId);
    if (!brk) throw new AppError(404, "Break not found");
    await this.bookings.deleteBreak(breakId);
  }

  async findBreakById(id: string): Promise<Booking | null> {
    return this.bookings.findBreakById(id);
  }
}
