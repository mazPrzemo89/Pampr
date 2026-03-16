import { Fund, Investor, Investment } from "@/types/index.js";
import { CreateFundDto } from "@/dtos/funds.js";
import { CreateInvestorDto } from "@/dtos/investors.js";
import { CreateInvestmentDto } from "@/dtos/investments.js";

export interface IFundRepository {
  findAll(): Promise<Fund[]>;
  findById(id: string): Promise<Fund | null>;
  create(data: CreateFundDto): Promise<Fund>;
  update(id: string, data: CreateFundDto): Promise<Fund | null>;
}

export interface IInvestorRepository {
  findAll(): Promise<Investor[]>;
  findById(id: string): Promise<Investor | null>;
  create(data: CreateInvestorDto): Promise<Investor>;
}

export interface IInvestmentRepository {
  findByFund(fundId: string): Promise<Investment[]>;
  create(fundId: string, data: CreateInvestmentDto): Promise<Investment>;
}
