import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().default(4000),

  JWT_ACCESS_SECRET: z.string().min(32),

  CORS_ORIGINS: z
    .string()
    .default("http://localhost:5173")
    .transform((value) => value.split(",").map((origin) => origin.trim())),

  TRUSTED_PROXIES: z.coerce.number().int().min(0).default(0),

  AUTH_SERVICE_URL: z.url({ protocol: /^https?$/ }),
  CATALOG_SERVICE_URL: z.url({ protocol: /^https?$/ }),
  THEME_SERVICE_URL: z.url({ protocol: /^https?$/ }),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment configuration:");
  console.error(z.flattenError(parsedEnv.error).fieldErrors);
  process.exit(1);
}

export const env = parsedEnv.data;
