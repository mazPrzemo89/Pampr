import { Booking } from "@/types/index.js";
import { IBookingRepository } from "@/repositories/interfaces.js";
import { IStaffRepository } from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";

export interface IBookingService {
  listForBusinessForStaff(staffId: string, businessId: string): Promise<Booking[]>;
  listByBusiness(businessId: string): Promise<Booking[]>;
}

export class BookingService implements IBookingService {
  constructor(
    private bookings: IBookingRepository,
    private staffRepo: IStaffRepository,
  ) {}

  async listByBusiness(businessId: string): Promise<Booking[]> {
    return this.bookings.findByBusiness(businessId);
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
}
