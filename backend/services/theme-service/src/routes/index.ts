import { Router } from "express";
import menuRoutes from "./menu.routes.js";
import themeRoutes from "./theme.routes.js";

const router = Router();
router.use("/themes", themeRoutes);
router.use(menuRoutes);

export default router;
