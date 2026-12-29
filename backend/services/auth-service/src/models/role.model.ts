import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";

class Role extends Model {
  declare id: string;
  declare name: string;
  declare description: string | null;
}

Role.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "roles",
    timestamps: true,
    underscored: true,
  },
);

export default Role;
