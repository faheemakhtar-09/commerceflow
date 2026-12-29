import Brand from "./brand.model.js";
import Category from "./category.model.js";
import ProductImage from "./product-image.model.js";
import Product from "./product.model.js";

Product.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
Product.belongsTo(Brand, { foreignKey: "brandId", as: "brand" });
Product.hasMany(ProductImage, { foreignKey: "productId", as: "images" });

export { Brand, Category, Product, ProductImage };
