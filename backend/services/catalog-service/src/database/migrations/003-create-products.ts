import { QueryInterface, DataTypes } from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.createTable("products", {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
    },
    // The vendor's user ID. Users are in the Auth Service's database, so this
    // cannot be a foreign key.
    vendor_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    category_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "categories", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
    brand_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: "brands", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("DRAFT", "ACTIVE", "INACTIVE"),
      allowNull: false,
      defaultValue: "DRAFT",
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

  await queryInterface.addIndex("products", ["vendor_id"]);
  await queryInterface.addIndex("products", ["category_id"]);
  await queryInterface.addIndex("products", ["brand_id"]);
  await queryInterface.addIndex("products", ["status", "created_at"]);
  await queryInterface.addIndex("products", ["status", "price"]);
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.dropTable("products");
  // PostgreSQL keeps the enum type when the table is dropped.
  await queryInterface.sequelize.query(
    'DROP TYPE IF EXISTS "enum_products_status"',
  );
}
