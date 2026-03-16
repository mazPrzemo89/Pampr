import { Fund } from "@/types/index.js";
import { CreateFundDto, UpdateFundDto } from "@/dtos/funds.js";
import { IFundRepository } from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";

export interface IFundService {
  listAll(): Promise<Fund[]>;
  getById(id: string): Promise<Fund>;
  create(data: CreateFundDto): Promise<Fund>;
  update(id: string, data: CreateFundDto): Promise<Fund>;
}

export class FundService implements IFundService {
  constructor(private funds: IFundRepository) {}

  async listAll(): Promise<Fund[]> {
    return this.funds.findAll();
  }

  async getById(id: string): Promise<Fund> {
    const fund = await this.funds.findById(id);
    if (!fund) throw new AppError(404, "Fund not found");
    return fund;
  }

  async create(data: CreateFundDto): Promise<Fund> {
    return this.funds.create(data);
  }

  async update(id: string, data: UpdateFundDto): Promise<Fund> {
    const fund = await this.funds.update(id, data);
    if (!fund) throw new AppError(404, "Fund not found");
    return fund;
  }
}
