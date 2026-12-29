import { Router } from "express";
import { services } from "../config/services.js";
import { forwardTo } from "../middlewares/proxy.middleware.js";

const router = Router();

for (const { name, url, docsPath } of services) {
  router.use(
    docsPath,
    (req, res, next) => {
      // Swagger loads its files relative to the page, so the slash is needed.
      if (req.originalUrl.split("?")[0] === req.baseUrl) {
        res.redirect(`${req.baseUrl}/`);
        return;
      }
      next();
    },
    // /api-docs/catalog/... on the gateway is /api-docs/... on the service.
    forwardTo(name, url, (path) => `/api-docs${path}`),
  );
}

export default router;
