import { DataTypes, Model } from "sequelize";
import { PRODUCT_STATUSES, type ProductStatus } from "../config/product.js";
import { sequelize } from "../database/connection.js";
import type Brand from "./brand.model.js";
import type Category from "./category.model.js";
import type ProductImage from "./product-image.model.js";

class Product extends Model {
  declare id: string;
  /** The vendor's user ID in the Auth Service. */
  declare vendorId: string;
  declare categoryId: string;
  declare brandId: string | null;
  declare name: string;
  declare description: string | null;
  /** A string, because PostgreSQL decimals can be too precise for a number. */
  declare price: string;
  declare status: ProductStatus;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
  /** Only loaded by queries that include them. */
  declare category: Category;
  declare brand: Brand | null;
  declare images: ProductImage[];
}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    vendorId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    brandId: {
      type: DataTypes.UUID,
      allowNull: true,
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
      type: DataTypes.ENUM(...PRODUCT_STATUSES),
      allowNull: false,
      defaultValue: "DRAFT",
    },
  },
  {
    sequelize,
    tableName: "products",
    timestamps: true,
    underscored: true,
  },
);

export default Product;
