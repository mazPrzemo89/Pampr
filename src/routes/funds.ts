import { Router } from "express";
import { fundController } from "@/container.js";
import { validateBody } from "@/middleware/validate.js";
import { CreateFundDto, UpdateFundDto } from "@/dtos/funds.js";

const router = Router();

router.get("/", fundController.listFunds);
router.post("/", validateBody(CreateFundDto), fundController.createFund);
router.put("/", validateBody(UpdateFundDto), fundController.updateFund);
router.get("/:id", fundController.getFund);

export default router;
