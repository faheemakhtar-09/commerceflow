import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";

class Brand extends Model {
  declare id: string;
  declare name: string;
  declare description: string | null;
}

Brand.init(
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
  },
  {
    sequelize,
    tableName: "brands",
    timestamps: true,
    underscored: true,
  },
);

export default Brand;
