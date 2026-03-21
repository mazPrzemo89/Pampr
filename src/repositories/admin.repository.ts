import { query } from "@/db/index.js";
import { Admin } from "@/types/index.js";
import { IAdminRepository } from "@/repositories/interfaces.js";

export class AdminRepository implements IAdminRepository {
  async findById(id: string): Promise<Admin | null> {
    const [admin] = await query<Admin>("SELECT * FROM admins WHERE id = $1", [
      id,
    ]);
    return admin ?? null;
  }

  async linkToBusiness(adminId: string, businessId: string): Promise<void> {
    await query(
      "INSERT INTO business_admin (admin_id, business_id) VALUES ($1, $2)",
      [adminId, businessId],
    );
  }

  async isLinkedToBusiness(adminId: string, businessId: string): Promise<boolean> {
    const [row] = await query<{ exists: boolean }>(
      "SELECT EXISTS (SELECT 1 FROM business_admin WHERE admin_id = $1 AND business_id = $2)",
      [adminId, businessId],
    );
    return row.exists;
  }

  async countBusinesses(adminId: string): Promise<number> {
    const [row] = await query<{ count: string }>(
      "SELECT COUNT(*) AS count FROM business_admin WHERE admin_id = $1",
      [adminId],
    );
    return parseInt(row.count, 10);
  }

  async findBusinessIds(adminId: string): Promise<string[]> {
    const rows = await query<{ business_id: string }>(
      "SELECT business_id FROM business_admin WHERE admin_id = $1",
      [adminId],
    );
    return rows.map((r) => r.business_id);
  }
}
