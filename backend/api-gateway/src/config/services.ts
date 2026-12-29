import { env } from "./env.js";

interface Service {
  name: string;
  url: string;
  /** Paths under /api/v1 that this service handles. */
  paths: string[];
}

// To add a service, add it here and add its URL to env.ts.
export const services: Service[] = [
  {
    name: "auth-service",
    url: env.AUTH_SERVICE_URL,
    paths: ["/auth", "/otp", "/password", "/users", "/roles"],
  },
];

// Every other path needs a valid access token.
export const PUBLIC_PATHS = [
  "/auth/register",
  "/auth/login",
  "/auth/logout",
  "/auth/refresh-token",
  "/otp",
  "/password/forgot",
  "/password/reset",
];

// Paths where passwords or codes could be guessed, or messages sent in bulk.
export const SENSITIVE_PATHS = [
  "/auth/register",
  "/auth/login",
  "/otp",
  "/password",
];
