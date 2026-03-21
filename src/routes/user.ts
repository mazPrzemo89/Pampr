import { Router } from "express";
import { requireRole } from "@/middleware/auth.js";
import { validateBody, validateParams } from "@/middleware/validate.js";
import { BusinessIdParamSnake, CategoryIdParamSnake } from "@/dtos/params.js";
import { CreateUserDto } from "@/dtos/user.js";
import { userController } from "@/container.js";

const router = Router();

// All user routes require user role and valid x-user-id
// router.use(requireRole("user"));

router.post("/", validateBody(CreateUserDto), userController.createUser);
router.get("/business", userController.listBusinesses);
router.get("/staff/:business_id", validateParams(BusinessIdParamSnake), userController.listStaffForBusiness);
router.get(
  "/treatment-category/:business_id",
  validateParams(BusinessIdParamSnake),
  userController.listCategoriesForBusiness,
);
router.get(
  "/treatments/:category_id",
  validateParams(CategoryIdParamSnake),
  userController.listTreatmentsForCategory,
);

export default router;
