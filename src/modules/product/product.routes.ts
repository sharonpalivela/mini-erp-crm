import { Router } from "express";
import {
  addProduct,
  getProducts,
  editProduct,
  removeProduct,
} from "./product.controller";

import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();


router.post(
  "/",
  authMiddleware,
  addProduct
);


router.get(
  "/",
  authMiddleware,
  getProducts
);


router.put(
  "/:id",
  authMiddleware,
  editProduct
);


router.delete(
  "/:id",
  authMiddleware,
  removeProduct
);


export default router;