import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";

class RefreshToken extends Model {
  /** Same value as the JWT's jti claim. */
  declare id: string;
  declare userId: string;
  /** Shared by every token that descends from the same login. */
  declare familyId: string;
  declare expiresAt: Date;
  declare revokedAt: Date | null;
}

RefreshToken.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "user_id",
    },
    familyId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "family_id",
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "expires_at",
    },
    revokedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "revoked_at",
    },
  },
  {
    sequelize,
    tableName: "refresh_tokens",
    timestamps: true,
    underscored: true,
  },
);

export default RefreshToken;
