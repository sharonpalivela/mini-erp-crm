import { Router } from "express";
import {
  addFollowUp,
  getFollowUps,
  getUpcoming,
} from "./customerFollowUp.controller";

import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post(
  "/:customerId/followups",
  authMiddleware,
  addFollowUp
);

router.get(
  "/:customerId/followups",
  authMiddleware,
  getFollowUps
);

router.get(
  "/upcoming",
  authMiddleware,
  getUpcoming
);

export default router;