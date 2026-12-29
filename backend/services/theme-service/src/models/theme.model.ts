import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";

class Theme extends Model {
  declare id: string;
  declare name: string;
  declare mode: "light" | "dark";
  declare primaryColor: string;
  declare secondaryColor: string;
  declare backgroundColor: string;
  declare textColor: string;
  declare fontFamily: string;
  declare borderRadius: number;
  declare logoUrl: string | null;
  declare isActive: boolean;
}

Theme.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    mode: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    primaryColor: {
      type: DataTypes.STRING(7),
      allowNull: false,
    },
    secondaryColor: {
      type: DataTypes.STRING(7),
      allowNull: false,
    },
    backgroundColor: {
      type: DataTypes.STRING(7),
      allowNull: false,
    },
    textColor: {
      type: DataTypes.STRING(7),
      allowNull: false,
    },
    fontFamily: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    borderRadius: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    logoUrl: {
      type: DataTypes.STRING(2048),
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: "themes",
    timestamps: true,
    underscored: true,
  },
);

export default Theme;
