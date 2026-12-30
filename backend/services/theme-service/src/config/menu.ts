// HEADER links follow the categories in the top menu. The others are columns
// in the footer.
export const MENU_SECTIONS = ["HEADER", "HELP", "COMPANY", "LEGAL"] as const;
export type MenuSection = (typeof MENU_SECTIONS)[number];
