import { OTP_EXPIRY_MS, type OtpPurpose } from "../config/otp.js";
import type { EmailTheme } from "./email-theme.js";

const TEMPLATES: Record<
  OtpPurpose,
  { subject: string; title: string; text: string; ignore: string }
> = {
  EMAIL_VERIFICATION: {
    subject: "Your CommerceFlow code",
    title: "Verify your email",
    text: "Enter this code to finish creating your account.",
    ignore: "If you did not create an account, you can ignore this email.",
  },
  PASSWORD_RESET: {
    subject: "Reset your password",
    title: "Reset your password",
    text: "Enter this code to choose a new password.",
    ignore:
      "If you did not ask for this, you can ignore this email. Your password stays the same.",
  },
};

const toRgb = (hex: string) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

/** Mixes some of one color into another. Email apps do not know color-mix(). */
const mix = (color: string, into: string, amount: number) => {
  const base = toRgb(into);
  const channels = toRgb(color).map((value, index) =>
    Math.round(value * amount + base[index]! * (1 - amount))
      .toString(16)
      .padStart(2, "0"),
  );
  return `#${channels.join("")}`;
};

/** Black or white, whichever is easier to read on the color. */
const textOn = (hex: string) => {
  const [r, g, b] = toRgb(hex).map((value) => {
    const channel = value / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000000" : "#ffffff";
};

/** The email with a 6 digit code, in the colors of the site. */
export const createCodeEmail = (
  purpose: OtpPurpose,
  code: string,
  theme: EmailTheme,
) => {
  const { subject, title, text, ignore } = TEMPLATES[purpose];
  const expiry = `This code works for ${OTP_EXPIRY_MS / 60_000} minutes. Do not share it with anyone.`;

  const { primaryColor, backgroundColor, textColor, fontFamily } = theme;
  const page = mix(textColor, backgroundColor, 0.06);
  const muted = mix(textColor, backgroundColor, 0.75);
  const border = mix(textColor, backgroundColor, 0.18);
  const logo = theme.logoUrl
    ? `<img src="${theme.logoUrl}" alt="CommerceFlow" height="36" style="display:block;height:36px;border:0;">`
    : "CommerceFlow";

  // Tables and inline styles, because email apps ignore most other CSS.
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:${page};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${page}">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${backgroundColor}" style="max-width:480px;border-radius:${theme.borderRadius + 12}px;font-family:${fontFamily};color:${textColor};">
<tr><td style="padding:32px 32px 0;font-size:22px;font-weight:700;color:${primaryColor};">${logo}</td></tr>
<tr><td style="padding:28px 32px 0;">
<h1 style="margin:0;font-size:24px;line-height:32px;">${title}</h1>
<p style="margin:8px 0 0;font-size:16px;line-height:24px;color:${muted};">${text}</p>
</td></tr>
<tr><td style="padding:24px 32px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr><td align="center" bgcolor="${primaryColor}" style="padding:18px 8px;border-radius:${theme.borderRadius + 8}px;font-size:32px;line-height:40px;font-weight:700;letter-spacing:8px;color:${textOn(primaryColor)};">${code}</td></tr>
</table>
<p style="margin:20px 0 0;font-size:14px;line-height:22px;color:${muted};">${expiry}</p>
</td></tr>
<tr><td style="padding:20px 32px 28px;border-top:1px solid ${border};font-size:13px;line-height:20px;color:${muted};">${ignore}</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return {
    subject,
    html,
    text: `${title}\n\n${text}\n\n${code}\n\n${expiry}\n\n${ignore}\n\nCommerceFlow`,
  };
};
