import { Router } from "express";
import authRoute from "./auth.routes.js";
import otpRoutes from "./otp.routes.js";
import passwordRoutes from "./password.routes.js";
import phoneLoginRoutes from "./phone-login.routes.js";
import roleRoutes from "./role.routes.js";
import userRoutes from "./user.routes.js";

const router = Router();
router.use("/auth/phone", phoneLoginRoutes);
router.use("/auth", authRoute);
router.use("/otp", otpRoutes);
router.use("/password", passwordRoutes);
router.use("/users", userRoutes);
router.use("/roles", roleRoutes);
router.get("/test", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Test API working"
    });
});

export default router;
