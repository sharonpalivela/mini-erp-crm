import { Router } from "express";
import { getStats } from "./dashboard.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.get(
  "/stats",
  authMiddleware,
  getStats
);

export default router;