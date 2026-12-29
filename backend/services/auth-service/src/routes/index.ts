import { Router } from "express";
import authRoute from "./auth.routes.js";
import otpRoutes from "./otp.routes.js";

const router = Router();
//auths
router.use("/", authRoute)
// otp
router.use("/", otpRoutes)
router.get("/test", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Test API working"
    });
});

export default router;
