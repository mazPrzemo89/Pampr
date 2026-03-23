import { query } from "@/db/index.js";
import { Business } from "@/types/index.js";
import { CreateBusinessDto, UpdateBusinessDto, SetOpeningTimesDto } from "@/dtos/business.js";
import { IBusinessRepository } from "@/repositories/interfaces.js";

export class BusinessRepository implements IBusinessRepository {
  async findAll(): Promise<Business[]> {
    return query<Business>("SELECT * FROM business ORDER BY name");
  }

  async findByAdminId(adminId: string): Promise<Business[]> {
    return query<Business>(
      `SELECT b.* FROM business_admin ba
       RIGHT JOIN business b ON b.id = ba.business_id
       WHERE ba.admin_id = $1
       ORDER BY b.name`,
      [adminId],
    );
  }

  async findById(id: string): Promise<Business | null> {
    const [business] = await query<Business>(
      "SELECT * FROM business WHERE id = $1",
      [id],
    );
    return business ?? null;
  }

  async create(data: CreateBusinessDto): Promise<Business> {
    const [business] = await query<Business>(
      `INSERT INTO business (name, email, phone, address)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [data.name, data.email, data.phone ?? null, data.address ?? null],
    );
    return business;
  }

  async setOpeningTimes(id: string, data: SetOpeningTimesDto): Promise<Business> {
    const [business] = await query<Business>(
      `UPDATE business SET opening_times = $1 WHERE id = $2 RETURNING *`,
      [JSON.stringify(data), id],
    );
    return business;
  }

  async update(id: string, data: UpdateBusinessDto): Promise<Business> {
    const [business] = await query<Business>(
      `UPDATE business
       SET name = COALESCE($1, name),
           email = COALESCE($2, email),
           phone = COALESCE($3, phone),
           address = COALESCE($4, address),
           opening_times = COALESCE($5, opening_times)
       WHERE id = $6 RETURNING *`,
      [
        data.name ?? null,
        data.email ?? null,
        data.phone ?? null,
        data.address ?? null,
        data.opening_times ?? null,
        id,
      ],
    );
    return business;
  }
}
