import { FundRepository } from "@/repositories/funds.repository.js";
import { InvestorRepository } from "@/repositories/investors.repository.js";
import { InvestmentRepository } from "@/repositories/investments.repository.js";
import { FundService } from "@/services/funds.service.js";
import { InvestorService } from "@/services/investors.service.js";
import { InvestmentService } from "@/services/investments.service.js";
import { makeFundController } from "@/controllers/funds.js";
import { makeInvestorController } from "@/controllers/investors.js";
import { makeInvestmentController } from "@/controllers/investments.js";

const fundRepo = new FundRepository();
const investorRepo = new InvestorRepository();
const investmentRepo = new InvestmentRepository();

const fundService = new FundService(fundRepo);
const investorService = new InvestorService(investorRepo);
const investmentService = new InvestmentService(investmentRepo, fundRepo, investorRepo);

export const fundController = makeFundController(fundService);
export const investorController = makeInvestorController(investorService);
export const investmentController = makeInvestmentController(investmentService);
