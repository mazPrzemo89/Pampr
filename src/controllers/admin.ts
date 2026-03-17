import { Request, Response, NextFunction } from "express";
import { AppError } from "@/middleware/error.js";
import { IAdminService } from "@/services/admin.service.js";
import { IStaffService } from "@/services/staff.service.js";
import { ITreatmentCategoryService } from "@/services/treatmentCategory.service.js";
import { ITreatmentService } from "@/services/treatment.service.js";
import { CreateStaffDto } from "@/dtos/staff.js";
import { CreateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { CreateTreatmentDto } from "@/dtos/treatment.js";
import { ok, created } from "@/utils/success.js";

export function makeAdminController(
  adminService: IAdminService,
  staffService: IStaffService,
  categoryService: ITreatmentCategoryService,
  treatmentService: ITreatmentService,
) {
  function getAdminId(req: Request): string {
    const adminId = req.auth?.id;
    if (!adminId) {
      throw new AppError(401, "Unauthorized");
    }
    return adminId;
  }

  return {
    createStaff: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const adminId = getAdminId(req);
        const admin = await adminService.getById(adminId);
        const staff = await staffService.createForBusiness(
          admin.business_id,
          req.body as CreateStaffDto,
        );
        created(res, staff);
      } catch (err) {
        next(err);
      }
    },

    listStaff: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const adminId = getAdminId(_req);
        const admin = await adminService.getById(adminId);
        const staff = await staffService.listByBusiness(admin.business_id);
        ok(res, staff);
      } catch (err) {
        next(err);
      }
    },

    createTreatmentCategory: async (
      req: Request,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const adminId = getAdminId(req);
        const admin = await adminService.getById(adminId);
        const category = await categoryService.createForBusiness(
          admin.business_id,
          req.body as CreateTreatmentCategoryDto,
        );
        created(res, category);
      } catch (err) {
        next(err);
      }
    },

    createTreatment: async (
      req: Request,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const adminId = getAdminId(req);
        const admin = await adminService.getById(adminId);
        const treatment = await treatmentService.createForBusiness(
          admin.business_id,
          req.body as CreateTreatmentDto,
        );
        created(res, treatment);
      } catch (err) {
        next(err);
      }
    },
  };
}
