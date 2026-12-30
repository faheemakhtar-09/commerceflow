import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";
import type Role from "./role.model.js";

class User extends Model {
  declare id: string;
  /** Null until someone who signed up by phone sets it. */
  declare name: string | null;
  /** Every user has an email, a phone number, or both. */
  declare email: string | null;
  /** In the form +919876543210. */
  declare phone: string | null;
  /** Null for someone who signed up by phone. */
  declare passwordHash: string | null;
  declare whatsappUpdates: boolean;
  declare roleId: string;
  declare status: string;
  declare emailVerified: boolean;
  declare emailVerifiedAt: Date | null;
  declare readonly createdAt: Date;
  /** Only loaded by queries that include it. */
  declare role: Role;
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true,
      unique: true,
    },
    phone: {
      type: DataTypes.STRING(16),
      allowNull: true,
      unique: true,
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "password_hash",
    },
    whatsappUpdates: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "whatsapp_updates",
    },
    roleId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "role_id",
    },
    emailVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "email_verified",
    },
    emailVerifiedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "email_verified_at",
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE", "SUSPENDED"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    tableName: "users",
    timestamps: true,
    underscored: true,
  },
);

export default User;
