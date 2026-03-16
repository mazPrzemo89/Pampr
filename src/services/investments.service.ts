import { Investment } from "@/types/index.js";
import { CreateInvestmentDto } from "@/dtos/investments.js";
import {
  IFundRepository,
  IInvestorRepository,
  IInvestmentRepository,
} from "@/repositories/interfaces.js";
import { AppError } from "@/middleware/error.js";

export interface IInvestmentService {
  listForFund(fundId: string): Promise<Investment[]>;
  create(fundId: string, data: CreateInvestmentDto): Promise<Investment>;
}

export class InvestmentService implements IInvestmentService {
  constructor(
    private investments: IInvestmentRepository,
    private funds: IFundRepository,
    private investors: IInvestorRepository,
  ) {}

  async listForFund(fundId: string): Promise<Investment[]> {
    const fund = await this.funds.findById(fundId);
    if (!fund) throw new AppError(404, "Fund not found");
    return this.investments.findByFund(fundId);
  }

  async create(fundId: string, data: CreateInvestmentDto): Promise<Investment> {
    const fund = await this.funds.findById(fundId);
    if (!fund) throw new AppError(404, "Fund not found");

    const investor = await this.investors.findById(data.investor_id);
    if (!investor) throw new AppError(404, "Investor not found");

    return this.investments.create(fundId, data);
  }
}
