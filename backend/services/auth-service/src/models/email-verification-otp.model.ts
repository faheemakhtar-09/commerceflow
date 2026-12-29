import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";

class EmailVerificationOtp extends Model {
  declare id: string;
  declare userId: string;
  declare otpHash: string;
  declare expiresAt: Date;
  declare attempts: number;
  declare verifiedAt: Date | null;
  declare readonly createdAt: Date;
}

EmailVerificationOtp.init(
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
  },
  {
    sequelize,
    tableName: "email_verification_otps",
    timestamps: true,
    underscored: true,
  }
);

export default EmailVerificationOtp;