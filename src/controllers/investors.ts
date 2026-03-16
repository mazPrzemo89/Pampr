import { Request, Response, NextFunction } from "express";
import { IInvestorService } from "@/services/investors.service.js";
import { CreateInvestorDto } from "@/dtos/investors.js";
import { ok, created } from "@/utils/success.js";

export function makeInvestorController(service: IInvestorService) {
  return {
    listInvestors: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const investors = await service.listAll();
        ok(res, investors);
      } catch (err) {
        next(err);
      }
    },

    createInvestor: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const investor = await service.create(req.body as CreateInvestorDto);
        created(res, investor);
      } catch (err) {
        next(err);
      }
    },
  };
}
