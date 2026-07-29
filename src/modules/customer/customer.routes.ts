import { Router } from "express";

import {
  addCustomer,
  getCustomers,
  editCustomer,
  removeCustomer,
  searchCustomerList,
} from "./customer.controller";

import { authMiddleware } from "../../middleware/auth.middleware";
import { roleMiddleware } from "../../middleware/role.middleware";


const router = Router();


// Create customer
router.post(
  "/",
  authMiddleware,
  addCustomer
);


// Search customers
router.get(
  "/search",
  authMiddleware,
  searchCustomerList
);


// Get all customers
router.get(
  "/",
  authMiddleware,
  getCustomers
);


// Update customer
router.put(
  "/:id",
  authMiddleware,
  editCustomer
);


// Delete customer (ADMIN only)
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["ADMIN"]),
  removeCustomer
);


export default router;