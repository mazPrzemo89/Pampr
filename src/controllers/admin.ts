import { Request, Response, NextFunction } from "express";
import { AppError } from "@/middleware/error.js";
import { IAdminService } from "@/services/admin.service.js";
import { IStaffService } from "@/services/staff.service.js";
import { ITreatmentCategoryService } from "@/services/treatmentCategory.service.js";
import { ITreatmentService } from "@/services/treatment.service.js";
import { CreateBusinessDto } from "@/dtos/business.js";
import { CreateStaffDto } from "@/dtos/staff.js";
import { CreateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { CreateTreatmentDto } from "@/dtos/treatment.js";
import { ok, created } from "@/utils/success.js";
import { IBusinessService } from "@/services/business.service.js";

export function makeAdminController(
  adminService: IAdminService,
  businessService: IBusinessService,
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
    listBusinesses: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const adminId = getAdminId(req);
        const businesses = await businessService.listByAdmin(adminId);
        ok(res, businesses);
      } catch (err) {
        next(err);
      }
    },

    listStaffForBusiness: async (
      req: Request,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const adminId = getAdminId(req);
        const businessId = req.params.business_id as string;
        await adminService.verifyBusinessAccess(adminId, businessId);
        const staff = await staffService.listByBusiness(businessId);
        ok(res, staff);
      } catch (err) {
        next(err);
      }
    },

    createBusiness: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const adminId = getAdminId(req);
        await adminService.checkBusinessLimit(adminId);
        const business = await businessService.create(
          req.body as CreateBusinessDto,
        );
        await adminService.linkToBusiness(adminId, business.id);
        created(res, business);
      } catch (err) {
        next(err);
      }
    },

    createStaff: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const adminId = getAdminId(req);
        const businessId = req.params.business_id as string;
        await adminService.verifyBusinessAccess(adminId, businessId);
        const staff = await staffService.createForBusiness(
          businessId,
          req.body as CreateStaffDto,
        );
        created(res, staff);
      } catch (err) {
        next(err);
      }
    },

    deleteStaff: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const adminId = getAdminId(req);
        const staff = await staffService.getById(req.params.staff_id as string);
        await adminService.verifyBusinessAccess(adminId, staff.business_id);
        await staffService.deleteById(staff.id);
        res.status(204).send();
      } catch (err) {
        next(err);
      }
    },

    listStaff: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const adminId = getAdminId(_req);
        const businessIds = await adminService.getBusinessIds(adminId);
        const staff = await staffService.listByBusinessIds(businessIds);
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
        const businessId = req.params.business_id as string;
        await adminService.verifyBusinessAccess(adminId, businessId);
        const category = await categoryService.createForBusiness(
          businessId,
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
        const businessId = req.params.business_id as string;
        const categoryId = req.params.category_id as string;
        await adminService.verifyBusinessAccess(adminId, businessId);
        const category = await categoryService.getById(categoryId);
        if (category.business_id !== businessId) {
          throw new AppError(403, "Forbidden");
        }
        const treatment = await treatmentService.createForBusiness(
          businessId,
          categoryId,
          req.body as CreateTreatmentDto,
        );
        created(res, treatment);
      } catch (err) {
        next(err);
      }
    },
  };
}
