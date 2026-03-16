import { Request, Response, NextFunction } from "express";
import { IFundService } from "@/services/funds.service.js";
import { CreateFundDto, UpdateFundDto, toFundResponse } from "@/dtos/funds.js";
import { ok, created } from "@/utils/success.js";

export function makeFundController(service: IFundService) {
  return {
    listFunds: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const funds = await service.listAll();
        ok(res, funds.map(toFundResponse));
      } catch (err) {
        next(err);
      }
    },

    getFund: async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
      try {
        const fund = await service.getById(req.params.id);
        ok(res, toFundResponse(fund));
      } catch (err) {
        next(err);
      }
    },

    createFund: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const fund = await service.create(req.body as CreateFundDto);
        created(res, toFundResponse(fund));
      } catch (err) {
        next(err);
      }
    },

    updateFund: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { id, ...data } = req.body as UpdateFundDto;
        const fund = await service.update(id, data);
        ok(res, toFundResponse(fund));
      } catch (err) {
        next(err);
      }
    },
  };
}
