import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";
import { generalLimiter } from "./middlewares/rate-limit.middleware.js";
import {
  rejectUnsafePaths,
  requestId,
  requestLogger,
} from "./middlewares/request.middleware.js";
import docsRoutes from "./routes/docs.js";
import routes from "./routes/index.js";

const app = express();
app.set("trust proxy", env.TRUSTED_PROXIES);

app.use(requestId, requestLogger);
app.use(helmet());

app.get("/health", (_req, res) => {
  res.status(200).json({ success: true, message: "API Gateway is running" });
});

app.use(
  cors({
    origin: env.CORS_ORIGINS,
    credentials: true, // allows the refresh token cookie
    exposedHeaders: ["X-Request-Id", "Retry-After"],
  }),
);
app.use(generalLimiter);
app.use(rejectUnsafePaths);

if (env.NODE_ENV !== "production") {
  app.use("/api-docs", docsRoutes);
}

// Do not add express.json(): request bodies are streamed to the services.
app.use("/api/v1", routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
