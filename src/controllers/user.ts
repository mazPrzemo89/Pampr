import { Request, Response, NextFunction } from "express";
import { IBusinessService } from "@/services/business.service.js";
import { IStaffService } from "@/services/staff.service.js";
import { ITreatmentCategoryService } from "@/services/treatmentCategory.service.js";
import { ITreatmentService } from "@/services/treatment.service.js";
import { ok } from "@/utils/success.js";

export function makeUserController(
  businessService: IBusinessService,
  staffService: IStaffService,
  categoryService: ITreatmentCategoryService,
  treatmentService: ITreatmentService,
) {
  return {
    listBusinesses: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const businesses = await businessService.listAll();
        ok(res, businesses);
      } catch (err) {
        next(err);
      }
    },

    listStaffForBusiness: async (
      req: Request<{ business_id: string }>,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const staff = await staffService.listByBusiness(req.params.business_id);
        ok(res, staff);
      } catch (err) {
        next(err);
      }
    },

    listCategoriesForBusiness: async (
      req: Request<{ business_id: string }>,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const categories = await categoryService.listByBusiness(
          req.params.business_id,
        );
        ok(res, categories);
      } catch (err) {
        next(err);
      }
    },

    listTreatmentsForCategory: async (
      req: Request<{ category_id: string }>,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const treatments = await treatmentService.listByCategory(
          req.params.category_id,
        );
        ok(res, treatments);
      } catch (err) {
        next(err);
      }
    },
  };
}
