import { Router } from "express";
import { requireRole } from "@/middleware/auth.js";
import { validateParams } from "@/middleware/validate.js";
import { BusinessIdParam } from "@/dtos/params.js";
import { staffController } from "@/container.js";

const router = Router();

// All staff routes require staff role and valid x-staff-id
router.use(requireRole("staff"));

//router.get("/business", staffController.listBusinesses);
router.get("/treatment-category", staffController.listCategories);
router.get("/treatment", staffController.listTreatments);
router.get(
  "/bookings/:business_id",
  validateParams(BusinessIdParam),
  staffController.listBookingsForBusiness,
);

export default router;
