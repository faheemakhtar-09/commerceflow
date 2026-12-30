import type { MenuSection } from "../config/menu.js";
import { AppError } from "../errors/app-error.js";
import type MenuItem from "../models/menu-item.model.js";
import * as menuItemRepository from "../repositories/menu-item.repository.js";
import type {
  CreateMenuItemInput,
  UpdateMenuItemInput,
} from "../validators/menu-item.validator.js";

const toLinkResponse = (item: MenuItem) => ({
  id: item.id,
  label: item.label,
  labelHi: item.labelHi,
  url: item.url,
});

const toMenuItemResponse = (item: MenuItem) => ({
  ...toLinkResponse(item),
  section: item.section,
  sortOrder: item.sortOrder,
  isActive: item.isActive,
});

const findMenuItem = async (id: string) => {
  const item = await menuItemRepository.findById(id);
  if (!item) {
    throw new AppError(404, "MENU_ITEM_NOT_FOUND", "Menu link not found");
  }
  return item;
};

/** The visible links, grouped the way the site shows them. */
export const getMenus = async () => {
  const items = await menuItemRepository.findActive();
  const linksIn = (section: MenuSection) =>
    items.filter((item) => item.section === section).map(toLinkResponse);

  return {
    header: linksIn("HEADER"),
    footer: {
      help: linksIn("HELP"),
      company: linksIn("COMPANY"),
      legal: linksIn("LEGAL"),
    },
  };
};

export const listMenuItems = async () =>
  (await menuItemRepository.findAll()).map(toMenuItemResponse);

export const createMenuItem = async (data: CreateMenuItemInput) =>
  toMenuItemResponse(await menuItemRepository.createMenuItem(data));

export const updateMenuItem = async (id: string, data: UpdateMenuItemInput) => {
  const item = await findMenuItem(id);
  return toMenuItemResponse(await item.update(data));
};

export const deleteMenuItem = async (id: string): Promise<void> => {
  const item = await findMenuItem(id);
  await item.destroy();
};
