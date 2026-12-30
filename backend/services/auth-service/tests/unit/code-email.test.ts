import { createCodeEmail } from "../../src/emails/code-email.js";
import { DEFAULT_EMAIL_THEME } from "../../src/emails/email-theme.js";

test("each purpose has its own text and shows the code", () => {
  const verify = createCodeEmail("EMAIL_VERIFICATION", "123456", DEFAULT_EMAIL_THEME);
  const reset = createCodeEmail("PASSWORD_RESET", "654321", DEFAULT_EMAIL_THEME);

  expect(verify.subject).toBe("Your CommerceFlow code");
  expect(verify.html).toContain("123456");
  expect(verify.text).toContain("123456");
  expect(reset.subject).toBe("Reset your password");
  expect(reset.html).toContain("654321");
  expect(reset.text).toContain("Your password stays the same.");
});

test("uses the theme, with readable text on the main color", () => {
  const create = (primaryColor: string) =>
    createCodeEmail("EMAIL_VERIFICATION", "123456", {
      ...DEFAULT_EMAIL_THEME,
      primaryColor,
      logoUrl: "https://example.com/logo.png",
    }).html;

  expect(create("#2b6777")).toContain('bgcolor="#2b6777"');
  expect(create("#2b6777")).toMatch(/letter-spacing:8px;color:#ffffff/);
  expect(create("#90caf9")).toMatch(/letter-spacing:8px;color:#000000/);
  expect(create("#2b6777")).toContain('src="https://example.com/logo.png"');
});
