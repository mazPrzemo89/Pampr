import { Request, Response, NextFunction } from "express";
import { AppError } from "@/middleware/error.js";
import { IBusinessService } from "@/services/business.service.js";
import { IStaffService } from "@/services/staff.service.js";
import { ITreatmentCategoryService } from "@/services/treatmentCategory.service.js";
import { ITreatmentService } from "@/services/treatment.service.js";
import { IBookingService } from "@/services/booking.service.js";
import { IBreakService } from "@/services/break.service.js";
import { ok, created } from "@/utils/success.js";
import { SetWorkingTimesDto, CreateBreakDto } from "@/dtos/staff.js";

export function makeStaffController(
  businessService: IBusinessService,
  staffService: IStaffService,
  categoryService: ITreatmentCategoryService,
  treatmentService: ITreatmentService,
  bookingService: IBookingService,
  breakService: IBreakService,
) {
  function getStaffId(req: Request): string {
    const staffId = req.auth?.id;
    if (!staffId) {
      throw new AppError(401, "Unauthorized");
    }
    return staffId;
  }

  return {
    listBusinesses: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const businesses = await businessService.listAll();
        ok(res, businesses);
      } catch (err) {
        next(err);
      }
    },

    listCategories: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const staffId = getStaffId(_req);
        const staff = await staffService.getById(staffId);
        const categories = await categoryService.listByBusiness(staff.business_id);
        ok(res, categories);
      } catch (err) {
        next(err);
      }
    },

    listTreatments: async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const staffId = getStaffId(_req);
        const staff = await staffService.getById(staffId);
        const treatments = await treatmentService.listByBusiness(staff.business_id);
        ok(res, treatments);
      } catch (err) {
        next(err);
      }
    },

    setWorkingTimes: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const staffId = getStaffId(req);
        const staff = await staffService.setWorkingTimes(staffId, req.body as SetWorkingTimesDto);
        ok(res, staff);
      } catch (err) {
        next(err);
      }
    },

    listBookingsForBusiness: async (
      req: Request<{ business_id: string }>,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const staffId = getStaffId(req);
        const bookings = await bookingService.listForBusinessForStaff(
          staffId,
          req.params.business_id,
        );
        ok(res, bookings);
      } catch (err) {
        next(err);
      }
    },

    createBreak: async (req: Request, res: Response, next: NextFunction) => {
      try {
        const staffId = getStaffId(req);
        const brk = await breakService.createForStaff(staffId, req.body as CreateBreakDto);
        created(res, brk);
      } catch (err) {
        next(err);
      }
    },

    deleteBreak: async (
      req: Request<{ break_id: string }>,
      res: Response,
      next: NextFunction,
    ) => {
      try {
        const staffId = getStaffId(req);
        await breakService.deleteForStaff(staffId, req.params.break_id);
        ok(res, null);
      } catch (err) {
        next(err);
      }
    },
  };
}
