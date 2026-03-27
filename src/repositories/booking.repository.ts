import { query } from "@/db/index.js";
import { Booking, BookedSlot } from "@/types/index.js";
import { IBookingRepository } from "@/repositories/interfaces.js";

export class BookingRepository implements IBookingRepository {
  async findByBusiness(businessId: string): Promise<Booking[]> {
    return query<Booking>(
      "SELECT * FROM booking WHERE business_id = $1 ORDER BY date",
      [businessId],
    );
  }

  async findBookedSlots(staffId: string, date: string): Promise<BookedSlot[]> {
    return query<BookedSlot>(
      `SELECT lower(duration) AS start, upper(duration) AS end
       FROM booking
       WHERE staff_id = $1
         AND cancelled = false
         AND lower(duration)::date = $2::date`,
      [staffId, date],
    );
  }
}
