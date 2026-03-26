import { query } from "@/db/index.js";
import { Booking, BookedSlot } from "@/types/index.js";
import { IBookingRepository } from "@/repositories/interfaces.js";

export class BookingRepository implements IBookingRepository {
  async findByBusiness(businessId: string): Promise<Booking[]> {
    return query<Booking>(
      "SELECT * FROM booking WHERE business_id = $1 AND is_break = false ORDER BY time",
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

  async createBreak(staffId: string, businessId: string, date: string, start: string, end: string): Promise<Booking> {
    const [row] = await query<Booking>(
      `INSERT INTO booking (staff_id, business_id, duration, date, time, is_break, cancelled)
       VALUES (
         $1, $2,
         tstzrange(($3 || ' ' || $4)::timestamptz, ($3 || ' ' || $5)::timestamptz, '[)'),
         $3::date,
         $4::time,
         true,
         false
       )
       RETURNING *`,
      [staffId, businessId, date, start, end],
    );
    return row;
  }

  async findBreakById(id: string): Promise<Booking | null> {
    const [row] = await query<Booking>(
      "SELECT * FROM booking WHERE id = $1 AND is_break = true",
      [id],
    );
    return row ?? null;
  }

  async deleteBreak(id: string): Promise<void> {
    await query("DELETE FROM booking WHERE id = $1 AND is_break = true", [id]);
  }
}
