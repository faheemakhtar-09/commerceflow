import {
  DataTypes,
  QueryInterface,
  type ModelAttributeColumnOptions,
} from "sequelize";

export async function up(queryInterface: QueryInterface) {
  await queryInterface.sequelize.transaction(async (transaction) => {
    const add = (name: string, column: ModelAttributeColumnOptions) =>
      queryInterface.addColumn("categories", name, column, {
        transaction,
      });

    await add("name_hi", { type: DataTypes.STRING(100), allowNull: true });
    await add("image_url", { type: DataTypes.STRING(2048), allowNull: true });
    await add("sort_order", {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 100,
    });
    await add("show_in_menu", {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    });
    await add("slug", { type: DataTypes.STRING(120), allowNull: true });

    // Existing categories get a slug from their name. If that is empty or
    // already taken, part of the id makes it unique.
    await queryInterface.sequelize.query(
      `UPDATE categories
         SET slug = trim(BOTH '-' FROM regexp_replace(lower(name), '[^a-z0-9]+', '-', 'g'));
       UPDATE categories AS c
         SET slug = trim(LEADING '-' FROM c.slug || '-' || left(c.id::text, 8))
         WHERE c.slug = '' OR EXISTS (
           SELECT 1 FROM categories AS other
           WHERE other.slug = c.slug AND other.id < c.id
         );
       ALTER TABLE categories ALTER COLUMN slug SET NOT NULL`,
      { transaction },
    );
    await queryInterface.addIndex("categories", ["slug"], {
      name: "categories_slug_unique",
      unique: true,
      transaction,
    });
  });
}

export async function down(queryInterface: QueryInterface) {
  await queryInterface.sequelize.transaction(async (transaction) => {
    for (const column of [
      "slug",
      "show_in_menu",
      "sort_order",
      "image_url",
      "name_hi",
    ]) {
      await queryInterface.removeColumn("categories", column, { transaction });
    }
  });
}
