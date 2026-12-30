/** "Home & Kitchen" becomes "home-kitchen". Empty if there is no a-z or 0-9. */
export const slugify = (text: string): string =>
  text
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "") // é becomes e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
