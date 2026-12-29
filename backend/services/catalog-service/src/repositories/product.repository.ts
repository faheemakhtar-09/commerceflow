import {
  Op,
  type Includeable,
  type OrderItem,
  type Transaction,
  type WhereOptions,
} from "sequelize";
import type { ProductSort } from "../config/product.js";
import { Product, ProductImage } from "../models/index.js";
import type {
  ListProductsQuery,
  ProductInput,
} from "../validators/product.validator.js";

type ProductFields = Omit<ProductInput, "images">;

const details: Includeable[] = [
  { association: "category", required: true },
  { association: "brand" },
  // Loaded in a second query, so that LIMIT counts products and not images.
  { association: "images", separate: true, order: [["position", "ASC"]] },
];

const orders: Record<ProductSort, OrderItem> = {
  newest: ["createdAt", "DESC"],
  price_asc: ["price", "ASC"],
  price_desc: ["price", "DESC"],
  name_asc: ["name", "ASC"],
};

// In LIKE, % and _ are wildcards. Escaping them searches for the characters.
const containsPattern = (search: string) =>
  `%${search.replace(/[\\%_]/g, "\\$&")}%`;

const toWhere = (query: ListProductsQuery): WhereOptions => {
  const { search, categoryId, brandId, vendorId, minPrice, maxPrice, status } =
    query;
  const pattern = search && { [Op.iLike]: containsPattern(search) };

  return {
    ...(status !== "ALL" && { status }),
    ...(categoryId && { categoryId }),
    ...(brandId && { brandId }),
    ...(vendorId && { vendorId }),
    price: {
      [Op.gte]: minPrice ?? 0,
      ...(maxPrice !== undefined && { [Op.lte]: maxPrice }),
    },
    ...(pattern && {
      [Op.or]: [{ name: pattern }, { description: pattern }],
    }),
  };
};

export const findPage = async (query: ListProductsQuery) => {
  return Product.findAndCountAll({
    where: toWhere(query),
    include: details,
    // The ID keeps the order stable between pages when values are equal.
    order: [orders[query.sort], ["id", "ASC"]],
    limit: query.limit,
    offset: (query.page - 1) * query.limit,
  });
};

export const findByIdWithDetails = async (
  id: string,
  transaction?: Transaction,
) => {
  return Product.findByPk(id, {
    include: details,
    ...(transaction && { transaction }),
  });
};

export const findByIdForUpdate = async (
  id: string,
  transaction: Transaction,
) => {
  return Product.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE });
};

export const createProduct = async (
  data: ProductFields & { vendorId: string },
  transaction: Transaction,
) => {
  return Product.create(data, { transaction });
};

export const replaceImages = async (
  productId: string,
  images: ProductInput["images"],
  transaction: Transaction,
) => {
  await ProductImage.destroy({ where: { productId }, transaction });
  await ProductImage.bulkCreate(
    images.map((image, position) => ({ ...image, productId, position })),
    { transaction },
  );
};
