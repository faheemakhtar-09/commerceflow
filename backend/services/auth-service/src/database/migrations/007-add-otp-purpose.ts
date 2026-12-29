import { QueryInterface, DataTypes } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.renameTable("email_verification_otps", "otps");

  // The default labels the existing rows, which are all email verifications.
  await queryInterface.addColumn("otps", "purpose", {
    type: DataTypes.STRING(30),
    allowNull: false,
    defaultValue: "EMAIL_VERIFICATION",
  });
  await queryInterface.addColumn("otps", "reset_token_hash", {
    type: DataTypes.STRING(64),
    allowNull: true,
  });
  await queryInterface.addColumn("otps", "reset_token_expires_at", {
    type: DataTypes.DATE,
    allowNull: true,
  });

  await queryInterface.addIndex("otps", ["reset_token_hash"], {
    unique: true,
  });
}

export async function down(queryInterface: QueryInterface) {
  // The old table can only hold email verification codes.
  await queryInterface.bulkDelete("otps", { purpose: "PASSWORD_RESET" });
  await queryInterface.removeIndex("otps", ["reset_token_hash"]);
  await queryInterface.removeColumn("otps", "reset_token_expires_at");
  await queryInterface.removeColumn("otps", "reset_token_hash");
  await queryInterface.removeColumn("otps", "purpose");
  await queryInterface.renameTable("otps", "email_verification_otps");
}
