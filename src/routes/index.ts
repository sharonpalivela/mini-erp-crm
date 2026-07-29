import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import customerRoutes from "../modules/customer/customer.routes";
import customerFollowUpRoutes from "../modules/customerFollowUp/customerFollowUp.routes";
import dashboardRoutes from "../modules/dashboard/dashboard.routes";
import productRoutes from "../modules/product/product.routes";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Mini ERP + CRM API is running",
  });
});

router.use("/auth", authRoutes);

router.use("/customers", customerRoutes);

router.use("/customers", customerFollowUpRoutes);

router.use("/dashboard", dashboardRoutes);

router.use("/products", productRoutes);

export default router;