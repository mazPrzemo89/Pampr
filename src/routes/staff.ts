import { Router } from "express";
import { requireRole } from "@/middleware/auth.js";
import { validateParams, validateBody } from "@/middleware/validate.js";
import { BusinessIdParam, BreakIdParam } from "@/dtos/params.js";
import { SetWorkingTimesDto, CreateBreakDto } from "@/dtos/staff.js";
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
router.put(
  "/working-times",
  validateBody(SetWorkingTimesDto),
  staffController.setWorkingTimes,
);
router.post("/break", validateBody(CreateBreakDto), staffController.createBreak);
router.delete("/break/:break_id", validateParams(BreakIdParam), staffController.deleteBreak);

export default router;
