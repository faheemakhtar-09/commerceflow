import { DataTypes, Model } from "sequelize";
import type { MenuSection } from "../config/menu.js";
import { sequelize } from "../database/connection.js";

class MenuItem extends Model {
  declare id: string;
  declare section: MenuSection;
  declare label: string;
  declare labelHi: string | null;
  /** A page on this site, such as /sale, or a full link to another site. */
  declare url: string;
  declare sortOrder: number;
  declare isActive: boolean;
}

MenuItem.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    section: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    label: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    labelHi: {
      type: DataTypes.STRING(60),
      allowNull: true,
    },
    url: {
      type: DataTypes.STRING(2048),
      allowNull: false,
    },
    sortOrder: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 100,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "menu_items",
    timestamps: true,
    underscored: true,
  },
);

export default MenuItem;
