import { sequelize } from "../database/connection.js";
import Theme from "../models/theme.model.js";
import type { CreateThemeInput } from "../validators/theme.validator.js";

export const findAll = async () => {
  return Theme.findAll({ order: [["name", "ASC"]] });
};

export const findById = async (id: string) => {
  return Theme.findByPk(id);
};

export const findActive = async () => {
  return Theme.findOne({ where: { isActive: true } });
};

export const createTheme = async (data: CreateThemeInput) => {
  return Theme.create({ ...data });
};

// Checks isActive in the same query, so a theme that is being activated at the
// same moment cannot be deleted. Returns false if nothing was deleted.
export const deleteInactive = async (id: string) => {
  return (await Theme.destroy({ where: { id, isActive: false } })) > 0;
};

// Returns null, and changes nothing, if the theme does not exist.
export const activate = async (id: string) => {
  return sequelize.transaction(async (transaction) => {
    // Other changes wait, so two activations cannot collide. Reads still work.
    await sequelize.query("LOCK TABLE themes IN SHARE ROW EXCLUSIVE MODE", {
      transaction,
    });

    const theme = await Theme.findByPk(id, { transaction });
    if (!theme || theme.isActive) return theme;

    await Theme.update(
      { isActive: false },
      { where: { isActive: true }, transaction },
    );
    return theme.update({ isActive: true }, { transaction });
  });
};
