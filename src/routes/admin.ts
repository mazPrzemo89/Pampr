import { Router } from "express";
import { validateBody, validateParams } from "@/middleware/validate.js";
import { requireRole } from "@/middleware/auth.js";
import { CreateBusinessDto } from "@/dtos/business.js";
import { CreateStaffDto } from "@/dtos/staff.js";
import { CreateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { CreateTreatmentDto } from "@/dtos/treatment.js";
import {
  BusinessIdParam,
  StaffIdParam,
  BusinessAndCategoryParams,
  BusinessCategoryAndTreatmentParams,
  StaffAndBreakParams,
} from "@/dtos/params.js";
import { UpdateBusinessDto, SetOpeningTimesDto } from "@/dtos/business.js";
import { SetWorkingTimesDto, CreateBreakDto } from "@/dtos/staff.js";
import { UpdateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { UpdateTreatmentDto } from "@/dtos/treatment.js";
import { adminController } from "@/container.js";

const router = Router();

// All admin routes require admin role and valid x-admin-id
router.use(requireRole("admin"));

// Business
//router.get("/business", adminController.listBusinesses);
router.post(
  "/business",
  validateBody(CreateBusinessDto),
  adminController.createBusiness,
);
router.put(
  "/business/:business_id",
  validateParams(BusinessIdParam),
  validateBody(UpdateBusinessDto),
  adminController.updateBusiness,
);
router.put(
  "/business/:business_id/opening-times",
  validateParams(BusinessIdParam),
  validateBody(SetOpeningTimesDto),
  adminController.setOpeningTimes,
);

// Staff working times
router.put(
  "/staff/:staff_id/working-times",
  validateParams(StaffIdParam),
  validateBody(SetWorkingTimesDto),
  adminController.setStaffWorkingTimes,
);

// Staff
router.delete(
  "/staff/:staff_id",
  validateParams(StaffIdParam),
  adminController.deleteStaff,
);
router.get("/staff", adminController.listStaff);
router.get(
  "/business/:business_id/staff",
  validateParams(BusinessIdParam),
  adminController.listStaffForBusiness,
);
router.get(
  "/business/:business_id/bookings",
  validateParams(BusinessIdParam),
  adminController.listBookingsForBusiness,
);
router.post(
  "/business/:business_id/staff",
  validateParams(BusinessIdParam),
  validateBody(CreateStaffDto),
  adminController.createStaff,
);

// Treatment categories
router.post(
  "/business/:business_id/treatment-category",
  validateParams(BusinessIdParam),
  validateBody(CreateTreatmentCategoryDto),
  adminController.createTreatmentCategory,
);
router.put(
  "/business/:business_id/treatment-category/:category_id",
  validateParams(BusinessAndCategoryParams),
  validateBody(UpdateTreatmentCategoryDto),
  adminController.updateTreatmentCategory,
);

// Treatments
router.post(
  "/business/:business_id/:category_id/treatment",
  validateParams(BusinessAndCategoryParams),
  validateBody(CreateTreatmentDto),
  adminController.createTreatment,
);
router.put(
  "/business/:business_id/:category_id/:treatment_id",
  validateParams(BusinessCategoryAndTreatmentParams),
  validateBody(UpdateTreatmentDto),
  adminController.updateTreatment,
);

// Staff breaks
router.post(
  "/staff/:staff_id/break",
  validateParams(StaffIdParam),
  validateBody(CreateBreakDto),
  adminController.createStaffBreak,
);
router.delete(
  "/staff/:staff_id/break/:break_id",
  validateParams(StaffAndBreakParams),
  adminController.deleteStaffBreak,
);

export default router;
