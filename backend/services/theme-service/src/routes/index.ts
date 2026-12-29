import { Router } from "express";
import themeRoutes from "./theme.routes.js";

const router = Router();
router.use("/themes", themeRoutes);

export default router;
