import { QueryInterface, DataTypes } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.addColumn(
      "users",
      "phone",
      { type: DataTypes.STRING(16), allowNull: true },
      { transaction },
    );
    await queryInterface.addIndex("users", ["phone"], {
      name: "users_phone_unique",
      unique: true,
      transaction,
    });
    await queryInterface.addColumn(
      "users",
      "whatsapp_updates",
      { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      { transaction },
    );

    // Someone who signs up by phone has no email, password or name yet.
    await queryInterface.sequelize.query(
      `ALTER TABLE users
         ALTER COLUMN email DROP NOT NULL,
         ALTER COLUMN password_hash DROP NOT NULL,
         ALTER COLUMN name DROP NOT NULL,
         ADD CONSTRAINT users_email_or_phone
           CHECK (email IS NOT NULL OR phone IS NOT NULL)`,
      { transaction },
    );

    // Separate from otps, because a new phone number has no user yet.
    await queryInterface.createTable(
      "phone_login_codes",
      {
        id: { type: DataTypes.UUID, primaryKey: true, allowNull: false },
        phone: { type: DataTypes.STRING(16), allowNull: false },
        otp_hash: { type: DataTypes.STRING(255), allowNull: false },
        expires_at: { type: DataTypes.DATE, allowNull: false },
        attempts: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 0,
        },
        verified_at: { type: DataTypes.DATE, allowNull: true },
        created_at: { type: DataTypes.DATE, allowNull: false },
        updated_at: { type: DataTypes.DATE, allowNull: false },
      },
      { transaction },
    );
    await queryInterface.addIndex(
      "phone_login_codes",
      ["phone", "created_at"],
      { transaction },
    );
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.dropTable("phone_login_codes", { transaction });
    // The old table cannot hold accounts without an email or password.
    await queryInterface.sequelize.query(
      `DELETE FROM users WHERE email IS NULL OR password_hash IS NULL;
       UPDATE users SET name = 'Customer' WHERE name IS NULL;
       ALTER TABLE users
         DROP CONSTRAINT users_email_or_phone,
         ALTER COLUMN email SET NOT NULL,
         ALTER COLUMN password_hash SET NOT NULL,
         ALTER COLUMN name SET NOT NULL`,
      { transaction },
    );
    await queryInterface.removeColumn("users", "whatsapp_updates", {
      transaction,
    });
    await queryInterface.removeColumn("users", "phone", { transaction });
  });
}
