import type { Request, RequestHandler, Response } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { SERVICE_TIMEOUT_MS } from "../config/limits.js";
import { AppError } from "../errors/app-error.js";
import { sendError } from "./error.middleware.js";

export const forwardTo = (
  name: string,
  url: string,
  // Express removes the matched prefix from the path, but services expect it.
  pathRewrite: (path: string, req: Request) => string = (_path, req) =>
    req.originalUrl,
): RequestHandler => {
  const proxy = createProxyMiddleware<Request, Response>({
    target: url,
    changeOrigin: true,
    proxyTimeout: SERVICE_TIMEOUT_MS,
    pathRewrite,
    on: {
      // Also covers services that are down or time out. The library does not
      // pass these errors to next(), so the response is sent here.
      error: (error, _req, res) => {
        if (res.destroyed) return; // the client has already disconnected

        console.error(`${name} request failed:`, error);
        if (!("status" in res) || res.headersSent) {
          res.destroy();
          return;
        }
        sendError(
          res,
          new AppError(
            503,
            "SERVICE_UNAVAILABLE",
            "This service is temporarily unavailable. Please try again later",
          ),
        );
      },
      proxyRes: (proxyRes) => {
        delete proxyRes.headers["x-powered-by"];
      },
    },
  });

  return (req, res, next) => {
    // Overwritten, because a client could send fake values.
    req.headers["x-forwarded-for"] = req.ip;
    req.headers["x-forwarded-proto"] = req.protocol;
    req.headers["x-forwarded-host"] = req.host;

    void proxy(req, res, next);
  };
};
