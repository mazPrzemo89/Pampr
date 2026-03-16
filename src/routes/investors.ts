import { Router } from "express";
import { investorController } from "@/container.js";
import { validateBody } from "@/middleware/validate.js";
import { CreateInvestorDto } from "@/dtos/investors.js";

const router = Router();

router.get("/", investorController.listInvestors);
router.post("/", validateBody(CreateInvestorDto), investorController.createInvestor);

export default router;
