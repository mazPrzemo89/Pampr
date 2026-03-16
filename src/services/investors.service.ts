import { Investor } from "@/types/index.js";
import { CreateInvestorDto } from "@/dtos/investors.js";
import { IInvestorRepository } from "@/repositories/interfaces.js";

export interface IInvestorService {
  listAll(): Promise<Investor[]>;
  create(data: CreateInvestorDto): Promise<Investor>;
}

export class InvestorService implements IInvestorService {
  constructor(private investors: IInvestorRepository) {}

  async listAll(): Promise<Investor[]> {
    return this.investors.findAll();
  }

  async create(data: CreateInvestorDto): Promise<Investor> {
    return this.investors.create(data);
  }
}
