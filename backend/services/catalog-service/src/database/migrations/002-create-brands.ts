import { QueryInterface, DataTypes, col, fn } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("brands", {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });

  // Ignores case, so "Acme" and "acme" cannot both exist.
  await queryInterface.addIndex("brands", {
    name: "brands_name_unique",
    unique: true,
    fields: [fn("lower", col("name"))],
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("brands");
}
