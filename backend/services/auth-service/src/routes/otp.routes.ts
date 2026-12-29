import { Router } from "express";
import { sendOtp } from "../controllers/otp.controller.js";

const router = Router();

router.post("/email-verification/send", sendOtp);

export default router;
