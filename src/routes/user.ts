import { Router } from "express";
import { requireRole } from "@/middleware/auth.js";
import { validateBody, validateParams } from "@/middleware/validate.js";
import { BusinessIdParam, CategoryIdParam, AvailabilityParams } from "@/dtos/params.js";
import { CreateUserDto } from "@/dtos/user.js";
import { userController } from "@/container.js";

const router = Router();

// All user routes require user role and valid x-user-id
// router.use(requireRole("user"));

router.post("/", validateBody(CreateUserDto), userController.createUser);
//router.get("/business", userController.listBusinesses);
router.get(
  "/staff/:business_id",
  validateParams(BusinessIdParam),
  userController.listStaffForBusiness,
);
router.get(
  "/treatment-category/:business_id",
  validateParams(BusinessIdParam),
  userController.listCategoriesForBusiness,
);
router.get(
  "/treatments/:category_id",
  validateParams(CategoryIdParam),
  userController.listTreatmentsForCategory,
);
router.get(
  "/available-times/:staff_id/:treatment_id/:date",
  validateParams(AvailabilityParams),
  userController.getAvailableTimes,
);

export default router;
