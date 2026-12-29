import { z } from "zod";
import {
  MAX_PRICE,
  MAX_PRODUCT_IMAGES,
  PRODUCT_SORTS,
  PRODUCT_STATUSES,
} from "../config/product.js";
import { textSchema } from "./common.validator.js";

const imageSchema = z.strictObject({
  url: z.url({ protocol: /^https?$/ }).max(2048),
  altText: textSchema.max(255).nullable().default(null),
});

// Strict, so sending a stock quantity (owned by the Inventory Service), status
// or vendor fails instead of being ignored.
export const productSchema = z.strictObject({
  name: textSchema.min(2).max(200),
  description: textSchema.max(5000).nullable().default(null),
  price: z.number().positive().max(MAX_PRICE).multipleOf(0.01),
  categoryId: z.uuid(),
  brandId: z.uuid().nullable().default(null),
  images: z.array(imageSchema).max(MAX_PRODUCT_IMAGES).default([]),
});

export const productStatusSchema = z.strictObject({
  status: z.enum(PRODUCT_STATUSES),
});

export const listProductsSchema = z
  .object({
    page: z.coerce.number().int().min(1).max(1_000_000).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    search: textSchema.max(100).optional(),
    categoryId: z.uuid().optional(),
    brandId: z.uuid().optional(),
    vendorId: z.uuid().optional(),
    minPrice: z.coerce.number().min(0).max(MAX_PRICE).optional(),
    maxPrice: z.coerce.number().min(0).max(MAX_PRICE).optional(),
    status: z.enum([...PRODUCT_STATUSES, "ALL"]).default("ACTIVE"),
    sort: z.enum(PRODUCT_SORTS).default("newest"),
  })
  .refine(
    ({ minPrice, maxPrice }) =>
      minPrice === undefined || maxPrice === undefined || minPrice <= maxPrice,
    { path: ["maxPrice"], message: "Must not be less than minPrice" },
  );

export type ProductInput = z.infer<typeof productSchema>;
export type ListProductsQuery = z.infer<typeof listProductsSchema>;
