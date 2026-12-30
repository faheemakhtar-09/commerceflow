import { env } from "./env.js";

interface Service {
  name: string;
  url: string;
  /** Paths under /api/v1 that this service handles. */
  paths: string[];
  /** Swagger page path under /api-docs, in development only. */
  docsPath: string;
}

// To add a service, add it here and add its URL to env.ts.
export const services: Service[] = [
  {
    name: "auth-service",
    url: env.AUTH_SERVICE_URL,
    paths: ["/auth", "/otp", "/password", "/users", "/roles"],
    docsPath: "/auth",
  },
  {
    name: "catalog-service",
    url: env.CATALOG_SERVICE_URL,
    paths: ["/products", "/categories", "/brands"],
    docsPath: "/catalog",
  },
  {
    name: "theme-service",
    url: env.THEME_SERVICE_URL,
    paths: ["/themes", "/menus", "/menu-items"],
    docsPath: "/themes",
  },
];

// Every other path needs a valid access token.
export const PUBLIC_PATHS = [
  "/auth/register",
  "/auth/login",
  "/auth/phone",
  "/auth/logout",
  "/auth/refresh-token",
  "/otp",
  "/password/forgot",
  "/password/reset",
];

// Anyone can read these, but changing them needs a valid access token.
export const PUBLIC_READ_PATHS = [
  "/products",
  "/categories",
  "/brands",
  "/themes/active",
  "/menus",
];

// Paths where passwords or codes could be guessed, or messages sent in bulk.
export const SENSITIVE_PATHS = [
  "/auth/register",
  "/auth/login",
  "/auth/phone",
  "/otp",
  "/password",
];
