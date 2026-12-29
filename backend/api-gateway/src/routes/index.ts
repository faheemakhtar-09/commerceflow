import { Router } from "express";
import {
  PUBLIC_PATHS,
  PUBLIC_READ_PATHS,
  SENSITIVE_PATHS,
  services,
} from "../config/services.js";
import {
  authenticateUnlessPublic,
  markPublic,
  markReadsPublic,
} from "../middlewares/auth.middleware.js";
import { forwardTo } from "../middlewares/proxy.middleware.js";
import { sensitiveLimiter } from "../middlewares/rate-limit.middleware.js";

const router = Router();

router.use(SENSITIVE_PATHS, sensitiveLimiter);
router.use(PUBLIC_PATHS, markPublic);
router.use(PUBLIC_READ_PATHS, markReadsPublic);

for (const { name, url, paths } of services) {
  router.use(paths, authenticateUnlessPublic, forwardTo(name, url));
}

export default router;
