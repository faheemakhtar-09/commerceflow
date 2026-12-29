import { ForeignKeyConstraintError, type Transaction } from "sequelize";
import type { ProductStatus } from "../config/product.js";
import { sequelize } from "../database/connection.js";
import { AppError } from "../errors/app-error.js";
import type { AuthUser } from "../middlewares/auth.middleware.js";
import type { Product } from "../models/index.js";
import * as productRepository from "../repositories/product.repository.js";
import type {
  ListProductsQuery,
  ProductInput,
} from "../validators/product.validator.js";

const toProductResponse = (product: Product) => ({
  id: product.id,
  vendorId: product.vendorId,
  name: product.name,
  description: product.description,
  price: Number(product.price),
  status: product.status,
  category: { id: product.category.id, name: product.category.name },
  brand: product.brand && { id: product.brand.id, name: product.brand.name },
  images: product.images.map(({ url, altText }) => ({ url, altText })),
  createdAt: product.createdAt,
  updatedAt: product.updatedAt,
});

const productNotFound = () =>
  new AppError(404, "PRODUCT_NOT_FOUND", "Product not found");

// Vendors manage their own products; admins manage all of them.
const canManage = (user: AuthUser | undefined, product: Product): boolean =>
  user?.role === "ADMIN" ||
  (user?.role === "VENDOR" && user.id === product.vendorId);

const findManagedProduct = async (
  user: AuthUser,
  id: string,
  transaction: Transaction,
) => {
  const product = await productRepository.findByIdForUpdate(id, transaction);
  if (!product) throw productNotFound();

  if (!canManage(user, product)) {
    // Only admit that the product exists if this user can already see it.
    if (product.status !== "ACTIVE") throw productNotFound();
    throw new AppError(
      403,
      "NOT_PRODUCT_OWNER",
      "You can only manage your own products",
    );
  }
  return product;
};

const loadResponse = async (id: string, transaction: Transaction) => {
  const product = await productRepository.findByIdWithDetails(id, transaction);
  if (!product) throw productNotFound();
  return toProductResponse(product);
};

// The foreign keys check that the category and brand exist.
const rethrowUnknownReference = (error: unknown): never => {
  if (error instanceof ForeignKeyConstraintError) {
    throw error.index === "products_brand_id_fkey"
      ? new AppError(400, "BRAND_NOT_FOUND", "This brand does not exist")
      : new AppError(400, "CATEGORY_NOT_FOUND", "This category does not exist");
  }
  throw error;
};

export const createProduct = async (
  vendorId: string,
  { images, ...fields }: ProductInput,
) =>
  sequelize.transaction(async (transaction) => {
    const { id } = await productRepository
      .createProduct({ ...fields, vendorId }, transaction)
      .catch(rethrowUnknownReference);
    await productRepository.replaceImages(id, images, transaction);
    return loadResponse(id, transaction);
  });

export const listProducts = async (
  user: AuthUser | undefined,
  query: ListProductsQuery,
) => {
  const filters = { ...query };

  // Customers only see active products. Vendors also see their own others.
  if (query.status !== "ACTIVE" && user?.role !== "ADMIN") {
    if (
      user?.role !== "VENDOR" ||
      (query.vendorId && query.vendorId !== user.id)
    ) {
      throw new AppError(
        403,
        "FORBIDDEN",
        "You can only list active products",
      );
    }
    filters.vendorId = user.id;
  }

  const { rows, count } = await productRepository.findPage(filters);
  return {
    products: rows.map(toProductResponse),
    pagination: {
      page: query.page,
      limit: query.limit,
      total: count,
      totalPages: Math.ceil(count / query.limit),
    },
  };
};

export const getProduct = async (user: AuthUser | undefined, id: string) => {
  const product = await productRepository.findByIdWithDetails(id);
  if (!product || (product.status !== "ACTIVE" && !canManage(user, product))) {
    throw productNotFound();
  }
  return toProductResponse(product);
};

export const updateProduct = async (
  user: AuthUser,
  id: string,
  { images, ...fields }: ProductInput,
) =>
  sequelize.transaction(async (transaction) => {
    const product = await findManagedProduct(user, id, transaction);
    await product
      .update(fields, { transaction })
      .catch(rethrowUnknownReference);
    await productRepository.replaceImages(id, images, transaction);
    return loadResponse(id, transaction);
  });

export const updateStatus = async (
  user: AuthUser,
  id: string,
  status: ProductStatus,
) =>
  sequelize.transaction(async (transaction) => {
    const product = await findManagedProduct(user, id, transaction);
    await product.update({ status }, { transaction });
    return loadResponse(id, transaction);
  });

export const deleteProduct = async (
  user: AuthUser,
  id: string,
): Promise<void> => {
  await sequelize.transaction(async (transaction) => {
    const product = await findManagedProduct(user, id, transaction);
    await product.destroy({ transaction }); // its images are deleted with it
  });
};
