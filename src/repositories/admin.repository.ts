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
}
