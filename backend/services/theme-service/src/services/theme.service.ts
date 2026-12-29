import { UniqueConstraintError } from "sequelize";
import { AppError } from "../errors/app-error.js";
import type Theme from "../models/theme.model.js";
import * as themeRepository from "../repositories/theme.repository.js";
import type {
  CreateThemeInput,
  UpdateThemeInput,
} from "../validators/theme.validator.js";

const toThemeResponse = (theme: Theme) => ({
  id: theme.id,
  name: theme.name,
  mode: theme.mode,
  primaryColor: theme.primaryColor,
  secondaryColor: theme.secondaryColor,
  backgroundColor: theme.backgroundColor,
  textColor: theme.textColor,
  fontFamily: theme.fontFamily,
  borderRadius: theme.borderRadius,
  logoUrl: theme.logoUrl,
  isActive: theme.isActive,
});

const requireTheme = (theme: Theme | null): Theme => {
  if (!theme) {
    throw new AppError(404, "THEME_NOT_FOUND", "Theme not found");
  }
  return theme;
};

const rethrowDuplicateName = (error: unknown): never => {
  if (error instanceof UniqueConstraintError) {
    throw new AppError(
      409,
      "THEME_ALREADY_EXISTS",
      "A theme with this name already exists",
    );
  }
  throw error;
};

export const createTheme = async (data: CreateThemeInput) =>
  toThemeResponse(
    await themeRepository.createTheme(data).catch(rethrowDuplicateName),
  );

export const listThemes = async () =>
  (await themeRepository.findAll()).map(toThemeResponse);

export const getTheme = async (id: string) =>
  toThemeResponse(requireTheme(await themeRepository.findById(id)));

export const getActiveTheme = async () =>
  toThemeResponse(requireTheme(await themeRepository.findActive()));

export const updateTheme = async (id: string, data: UpdateThemeInput) => {
  const theme = requireTheme(await themeRepository.findById(id));
  return toThemeResponse(await theme.update(data).catch(rethrowDuplicateName));
};

export const activateTheme = async (id: string) =>
  toThemeResponse(requireTheme(await themeRepository.activate(id)));

export const deleteTheme = async (id: string): Promise<void> => {
  if (await themeRepository.deleteInactive(id)) return;

  requireTheme(await themeRepository.findById(id));
  throw new AppError(
    409,
    "THEME_ACTIVE",
    "The active theme cannot be deleted. Activate another theme first",
  );
};
