import { query } from "@/db/index.js";
import { Booking } from "@/types/index.js";
import { IBookingRepository } from "@/repositories/interfaces.js";

export class BookingRepository implements IBookingRepository {
  async findByBusiness(businessId: string): Promise<Booking[]> {
    return query<Booking>(
      "SELECT * FROM booking WHERE business_id = $1 ORDER BY date, time",
      [businessId],
    );
  }
}
