import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";

class Category extends Model {
  declare id: string;
  declare name: string;
  declare nameHi: string | null;
  /** Used in page addresses, such as /category/shoes. */
  declare slug: string;
  declare description: string | null;
  declare imageUrl: string | null;
  declare sortOrder: number;
  declare showInMenu: boolean;
}

Category.init(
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
    description: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    nameHi: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    slug: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    imageUrl: {
      type: DataTypes.STRING(2048),
      allowNull: true,
    },
    sortOrder: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 100,
    },
    showInMenu: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "categories",
    timestamps: true,
    underscored: true,
  },
);

export default Category;
