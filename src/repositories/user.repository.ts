import { query } from "@/db/index.js";
import { User } from "@/types/index.js";
import { IUserRepository } from "@/repositories/interfaces.js";

export class UserRepository implements IUserRepository {
  async findById(id: string): Promise<User | null> {
    const [user] = await query<User>("SELECT * FROM users WHERE id = $1", [id]);
    return user ?? null;
  }
}
