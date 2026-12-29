import { randomUUID } from "node:crypto";
import { QueryInterface, DataTypes, col, fn } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  // All or nothing, so a failure never leaves the table without its indexes.
  await queryInterface.sequelize.transaction(async (transaction) => {
    await queryInterface.createTable(
      "themes",
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
        },
        name: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        mode: {
          type: DataTypes.STRING(10),
          allowNull: false,
        },
        primary_color: {
          type: DataTypes.STRING(7),
          allowNull: false,
        },
        secondary_color: {
          type: DataTypes.STRING(7),
          allowNull: false,
        },
        background_color: {
          type: DataTypes.STRING(7),
          allowNull: false,
        },
        text_color: {
          type: DataTypes.STRING(7),
          allowNull: false,
        },
        font_family: {
          type: DataTypes.STRING(200),
          allowNull: false,
        },
        border_radius: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        logo_url: {
          type: DataTypes.STRING(2048),
          allowNull: true,
        },
        is_active: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
        created_at: {
          type: DataTypes.DATE,
          allowNull: false,
        },
        updated_at: {
          type: DataTypes.DATE,
          allowNull: false,
        },
      },
      { transaction },
    );

    // Ignores case, so "Summer" and "summer" cannot both exist.
    await queryInterface.addIndex("themes", {
      name: "themes_name_unique",
      unique: true,
      fields: [fn("lower", col("name"))],
      transaction,
    });

    // Only one theme can be active.
    await queryInterface.addIndex("themes", {
      name: "themes_one_active",
      unique: true,
      fields: ["is_active"],
      where: { is_active: true },
      transaction,
    });

    // The site always needs an active theme, so it starts with this one.
    const now = new Date();
    await queryInterface.bulkInsert(
      "themes",
      [
        {
          id: randomUUID(),
          name: "Default",
          mode: "light",
          primary_color: "#1976d2",
          secondary_color: "#9c27b0",
          background_color: "#ffffff",
          text_color: "#212121",
          font_family: "Roboto, Arial, sans-serif",
          border_radius: 4,
          logo_url: null,
          is_active: true,
          created_at: now,
          updated_at: now,
        },
      ],
      { transaction },
    );
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("themes");
}
