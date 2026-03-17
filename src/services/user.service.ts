import { User } from "@/types/index.js";
import { CreateUserDto } from "@/dtos/user.js";
import { IUserRepository } from "@/repositories/interfaces.js";

export interface IUserService {
  create(data: CreateUserDto): Promise<User>;
}

export class UserService implements IUserService {
  constructor(private users: IUserRepository) {}

  async create(data: CreateUserDto): Promise<User> {
    return this.users.create(data);
  }
}
