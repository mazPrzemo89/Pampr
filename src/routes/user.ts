import { Router } from "express";
import { validateBody, validateParams } from "@/middleware/validate.js";
import { BusinessIdParam, AvailabilityParams } from "@/dtos/params.js";
import { CreateUserDto } from "@/dtos/user.js";
import { userController } from "@/container.js";

const router = Router();

// All user routes require user role and valid x-user-id
// router.use(requireRole("user"));

router.post("/", validateBody(CreateUserDto), userController.createUser);
router.get("/business", userController.listBusinesses);
router.get(
  "/staff/:business_id",
  validateParams(BusinessIdParam),
  userController.listStaffForBusiness,
);
router.get(
  "/treatment-category/:business_id",
  validateParams(BusinessIdParam),
  userController.listCategoriesWithTreatments,
);
router.get(
  "/available-times/:staff_id/:treatment_id/:date",
  validateParams(AvailabilityParams),
  userController.getAvailableTimes,
);

export default router;
