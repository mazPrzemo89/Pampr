import { Router } from "express";
import { investmentController } from "@/container.js";
import { validateBody } from "@/middleware/validate.js";
import { CreateInvestmentDto } from "@/dtos/investments.js";

const router = Router({ mergeParams: true }); // ← mergeParams is important!

router.get("/:fund_id/investments", investmentController.listInvestmentsForFund);
router.post(
  "/:fund_id/investments",
  validateBody(CreateInvestmentDto),
  investmentController.createInvestment,
);

export default router;
