import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/connection.js";

class ProductImage extends Model {
  declare id: string;
  declare productId: string;
  declare url: string;
  declare altText: string | null;
  /** 0 is the main image. */
  declare position: number;
}

ProductImage.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING(2048),
      allowNull: false,
    },
    altText: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "product_images",
    timestamps: true,
    underscored: true,
  },
);

export default ProductImage;
