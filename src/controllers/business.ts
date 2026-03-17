import { Request, Response, NextFunction } from "express";
import { IBusinessService } from "@/services/business.service.js";
import { CreateBusinessDto } from "@/dtos/business.js";
import { ok, created } from "@/utils/success.js";

export function makeBusinessController(service: IBusinessService) {
  return {
    listBusinesses: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const businesses = await service.listAll();
        ok(res, businesses);
      } catch (err) {
        next(err);
      }
    },

    createBusiness: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const business = await service.create(req.body as CreateBusinessDto);
        created(res, business);
      } catch (err) {
        next(err);
      }
    },
  };
}
