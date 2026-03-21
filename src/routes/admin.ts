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
} from "@/dtos/params.js";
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

// Treatments
router.post(
  "/business/:business_id/:category_id/treatment",
  validateParams(BusinessAndCategoryParams),
  validateBody(CreateTreatmentDto),
  adminController.createTreatment,
);

export default router;
