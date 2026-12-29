import { Router } from "express";
import brandRoutes from "./brand.routes.js";
import categoryRoutes from "./category.routes.js";
import productRoutes from "./product.routes.js";

const router = Router();
router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);
router.use("/brands", brandRoutes);

export default router;
