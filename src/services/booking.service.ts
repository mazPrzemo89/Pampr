import { Booking, BookedSlot } from "@/types/index.js";
import { IBookingRepository, IBreakRepository } from "@/repositories/interfaces.js";
import { IStaffRepository } from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";

export interface IBookingService {
  listForBusinessForStaff(staffId: string, businessId: string): Promise<Booking[]>;
  listByBusiness(businessId: string): Promise<Booking[]>;
  getBookedSlots(staffId: string, date: string): Promise<BookedSlot[]>;
}

export class BookingService implements IBookingService {
  constructor(
    private bookings: IBookingRepository,
    private staffRepo: IStaffRepository,
    private breakRepo: IBreakRepository,
  ) {}

  async listByBusiness(businessId: string): Promise<Booking[]> {
    return this.bookings.findByBusiness(businessId);
  }

  async getBookedSlots(staffId: string, date: string): Promise<BookedSlot[]> {
    const [bookings, breaks] = await Promise.all([
      this.bookings.findBookedSlots(staffId, date),
      this.breakRepo.findByStaffAndDate(staffId, date),
    ]);
    return [...bookings, ...breaks];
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
