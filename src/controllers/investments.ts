import { Request, Response, NextFunction } from "express";
import { IInvestmentService } from "@/services/investments.service.js";
import { CreateInvestmentDto, toInvestmentResponse } from "@/dtos/investments.js";
import { ok, created } from "@/utils/success.js";

export function makeInvestmentController(service: IInvestmentService) {
  return {
    listInvestmentsForFund: async (
      req: Request<{ fund_id: string }>,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const investments = await service.listForFund(req.params.fund_id);
        ok(res, investments.map(toInvestmentResponse));
      } catch (err) {
        next(err);
      }
    },

    createInvestment: async (
      req: Request<{ fund_id: string }>,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const investment = await service.create(
          req.params.fund_id,
          req.body as CreateInvestmentDto,
        );
        created(res, toInvestmentResponse(investment));
      } catch (err) {
        next(err);
      }
    },
  };
}
