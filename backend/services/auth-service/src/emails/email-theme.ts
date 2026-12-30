import { z } from "zod";
import { env } from "../config/env.js";

const color = z.string().regex(/^#[0-9a-f]{6}$/i);

const emailThemeSchema = z.object({
  primaryColor: color,
  backgroundColor: color,
  textColor: color,
  // Goes into HTML, so characters that could end the attribute are refused.
  fontFamily: z.string().regex(/^[\w ,-]+$/).catch("Arial, sans-serif"),
  borderRadius: z.number().int().min(0).max(50),
  logoUrl: z
    .url({ protocol: /^https?$/ })
    .regex(/^[^"'<>\s]+$/)
    .nullable()
    .catch(null),
});

export type EmailTheme = z.infer<typeof emailThemeSchema>;

// Used when the Theme Service is down. The same as its "Default" theme.
export const DEFAULT_EMAIL_THEME: EmailTheme = {
  primaryColor: "#d63c25",
  backgroundColor: "#ffffff",
  textColor: "#222326",
  fontFamily: "Poppins, Arial, sans-serif",
  borderRadius: 4,
  logoUrl: null,
};

const CACHE_MS = 60 * 1000;
let cached: { theme: EmailTheme; expiresAt: number } | null = null;

/** The active theme of the site. An email is never held back by a theme. */
export const getEmailTheme = async (): Promise<EmailTheme> => {
  if (cached && cached.expiresAt > Date.now()) return cached.theme;
  try {
    const response = await fetch(
      `${env.THEME_SERVICE_URL}/api/v1/themes/active`,
      { signal: AbortSignal.timeout(2000) },
    );
    const body = (await response.json()) as { data?: { theme?: unknown } };
    const theme = emailThemeSchema.parse(body.data?.theme);
    cached = { theme, expiresAt: Date.now() + CACHE_MS };
    return theme;
  } catch {
    console.warn("Could not load the active theme for an email");
    return cached?.theme ?? DEFAULT_EMAIL_THEME;
  }
};
