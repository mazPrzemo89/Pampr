import { query } from "@/db/index.js";
import { BookedSlot, StaffBreak } from "@/types/index.js";
import { IBreakRepository } from "@/repositories/interfaces.js";

export class BreakRepository implements IBreakRepository {
  async create(staffId: string, date: string, start: string, end: string): Promise<StaffBreak> {
    const [row] = await query<StaffBreak>(
      `INSERT INTO staff_break (staff_id, duration)
       VALUES ($1, tstzrange(($2 || ' ' || $3)::timestamptz, ($2 || ' ' || $4)::timestamptz, '[)'))
       RETURNING *`,
      [staffId, date, start, end],
    );
    return row;
  }

  async deleteById(id: string): Promise<void> {
    await query(`DELETE FROM staff_break WHERE id = $1`, [id]);
  }

  async findById(id: string): Promise<StaffBreak | null> {
    const [row] = await query<StaffBreak>(
      `SELECT * FROM staff_break WHERE id = $1`,
      [id],
    );
    return row ?? null;
  }

  async findByStaffAndDate(staffId: string, date: string): Promise<BookedSlot[]> {
    return query<BookedSlot>(
      `SELECT lower(duration) AS start, upper(duration) AS end
       FROM staff_break
       WHERE staff_id = $1
         AND lower(duration)::date = $2::date`,
      [staffId, date],
    );
  }
}
