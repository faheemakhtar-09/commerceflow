import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";
import type { OtpPurpose } from "../config/otp.js";

class Otp extends Model {
  declare id: string;
  declare userId: string;
  declare purpose: OtpPurpose;
  declare otpHash: string;
  declare expiresAt: Date;
  declare attempts: number;
  declare verifiedAt: Date | null;
  /** SHA-256 of the token that allows one password reset. */
  declare resetTokenHash: string | null;
  declare resetTokenExpiresAt: Date | null;
  declare readonly createdAt: Date;
}

Otp.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "user_id",
    },
    purpose: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    otpHash: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "otp_hash",
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "expires_at",
    },
    attempts: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    verifiedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "verified_at",
    },
    resetTokenHash: {
      type: DataTypes.STRING(64),
      allowNull: true,
      field: "reset_token_hash",
    },
    resetTokenExpiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "reset_token_expires_at",
    },
  },
  {
    sequelize,
    tableName: "otps",
    timestamps: true,
    underscored: true,
  }
);

export default Otp;