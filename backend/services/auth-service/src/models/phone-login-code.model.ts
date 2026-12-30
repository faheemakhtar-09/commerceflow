import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";

class PhoneLoginCode extends Model {
  declare id: string;
  declare phone: string;
  declare otpHash: string;
  declare expiresAt: Date;
  declare attempts: number;
  declare verifiedAt: Date | null;
  declare readonly createdAt: Date;
}

PhoneLoginCode.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    phone: {
      type: DataTypes.STRING(16),
      allowNull: false,
    },
    otpHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    attempts: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    verifiedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "phone_login_codes",
    timestamps: true,
    underscored: true,
  },
);

export default PhoneLoginCode;
