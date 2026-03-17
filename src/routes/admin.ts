import { Router } from "express";
import { makeBusinessController } from "@/controllers/business.js";
import { makeAdminController } from "@/controllers/admin.js";
import { validateBody } from "@/middleware/validate.js";
import { requireRole } from "@/middleware/auth.js";
import { CreateBusinessDto } from "@/dtos/business.js";
import { CreateStaffDto } from "@/dtos/staff.js";
import { CreateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { CreateTreatmentDto } from "@/dtos/treatment.js";
import { businessController, adminController } from "@/container.js";

const router = Router();

// All admin routes require admin role and valid x-admin-id
router.use(requireRole("admin"));

// Business
router.get("/business", businessController.listBusinesses);
router.post(
  "/business",
  validateBody(CreateBusinessDto),
  adminController.createBusiness,
);

// Staff
router.delete("/staff/:staffId", adminController.deleteStaff);
router.get("/staff", adminController.listStaff);
router.post(
  "/business/:businessId/staff",
  validateBody(CreateStaffDto),
  adminController.createStaff,
);

// Treatment categories
router.post(
  "/business/:businessId/treatment-category",
  validateBody(CreateTreatmentCategoryDto),
  adminController.createTreatmentCategory,
);

// Treatments
router.post(
  "/business/:businessId/:categoryId/treatment",
  validateBody(CreateTreatmentDto),
  adminController.createTreatment,
);

export default router;
