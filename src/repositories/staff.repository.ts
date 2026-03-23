import { query } from "@/db/index.js";
import { Staff } from "@/types/index.js";
import { CreateStaffDto, SetWorkingTimesDto } from "@/dtos/staff.js";
import { IStaffRepository } from "@/repositories/interfaces.js";

export class StaffRepository implements IStaffRepository {
  async findByBusiness(businessId: string): Promise<Staff[]> {
    return query<Staff>("SELECT * FROM staff WHERE business_id = $1 ORDER BY name", [
      businessId,
    ]);
  }

  async findByBusinessIds(businessIds: string[]): Promise<Staff[]> {
    if (businessIds.length === 0) return [];
    return query<Staff>(
      "SELECT * FROM staff WHERE business_id = ANY($1) ORDER BY name",
      [businessIds],
    );
  }

  async findById(id: string): Promise<Staff | null> {
    const [staff] = await query<Staff>("SELECT * FROM staff WHERE id = $1", [id]);
    return staff ?? null;
  }

  async create(businessId: string, data: CreateStaffDto): Promise<Staff> {
    const [staff] = await query<Staff>(
      `INSERT INTO staff (name, email, phone, business_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [data.name, data.email, data.phone ?? null, businessId],
    );
    return staff;
  }

  async deleteById(id: string): Promise<void> {
    await query("DELETE FROM staff WHERE id = $1", [id]);
  }

  async setWorkingTimes(id: string, data: SetWorkingTimesDto): Promise<Staff> {
    const [staff] = await query<Staff>(
      `UPDATE staff SET working_times = $1 WHERE id = $2 RETURNING *`,
      [JSON.stringify(data), id],
    );
    return staff;
  }
}
