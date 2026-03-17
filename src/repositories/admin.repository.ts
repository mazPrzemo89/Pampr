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
}
