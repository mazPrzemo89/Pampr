import { query } from "@/db/index.js";
import { User } from "@/types/index.js";
import { CreateUserDto } from "@/dtos/user.js";
import { IUserRepository } from "@/repositories/interfaces.js";

export class UserRepository implements IUserRepository {
  async findById(id: string): Promise<User | null> {
    const [user] = await query<User>("SELECT * FROM users WHERE id = $1", [id]);
    return user ?? null;
  }

  async create(data: CreateUserDto): Promise<User> {
    const [user] = await query<User>(
      `INSERT INTO users (name, email, phone)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [data.name, data.email, data.phone ?? null],
    );
    return user;
  }
}
