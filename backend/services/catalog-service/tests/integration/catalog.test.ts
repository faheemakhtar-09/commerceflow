import { randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import request from "supertest";
import app from "../../src/app.js";
import { env } from "../../src/config/env.js";
import { sequelize } from "../../src/database/connection.js";
import { Brand, Category, Product, ProductImage } from "../../src/models/index.js";

const api = "/api/v1";
const tokenFor = (role: string, id: string = randomUUID()) =>
  `Bearer ${jwt.sign({ role }, env.JWT_ACCESS_SECRET, { subject: id, expiresIn: 60 })}`;

const vendorId = randomUUID();
const vendor = tokenFor("VENDOR", vendorId);
const otherVendor = tokenFor("VENDOR");
const admin = tokenFor("ADMIN");
const customer = tokenFor("CUSTOMER");

let categoryId: string;
let brandId: string;

const createProduct = async (data: object = {}, status = "ACTIVE") => {
  const res = await request(app)
    .post(`${api}/products`)
    .set("Authorization", vendor)
    .send({ name: "Running Shoes", price: 59.99, categoryId, ...data })
    .expect(201);
  const { id } = res.body.data.product;
  await Product.update({ status }, { where: { id } });
  return id as string;
};

const listNames = async (query: object, token?: string) => {
  const req = request(app).get(`${api}/products`).query(query);
  if (token) req.set("Authorization", token);
  const res = await req.expect(200);
  return res.body.data.products.map((p: { name: string }) => p.name);
};

beforeEach(async () => {
  await Product.destroy({ where: {} });
  await Category.destroy({ where: {} });
  await Brand.destroy({ where: {} });
  categoryId = (await Category.create({ name: "Shoes", slug: "shoes" })).id;
  brandId = (await Brand.create({ name: "Acme" })).id;
});

afterAll(() => sequelize.close());

describe.each([
  ["categories", "category", "CATEGORY"],
  ["brands", "brand", "BRAND"],
])("%s", (path, key, code) => {
  const url = `${api}/${path}`;

  test("an admin can create, update and delete; anyone can read", async () => {
    const created = await request(app)
      .post(url)
      .set("Authorization", admin)
      .send({ name: " Garden " })
      .expect(201);
    const { id } = created.body.data[key];

    await request(app)
      .put(`${url}/${id}`)
      .set("Authorization", admin)
      .send({ name: "Outdoor", description: "Outside" })
      .expect(200);
    const read = await request(app).get(`${url}/${id}`).expect(200);
    expect(read.body.data[key]).toMatchObject({
      id,
      name: "Outdoor",
      description: "Outside",
    });
    const list = await request(app).get(url).expect(200);
    expect(list.body.data[path]).toHaveLength(2);

    await request(app).delete(`${url}/${id}`).set("Authorization", admin).expect(200);
    await request(app).get(`${url}/${id}`).expect(404);
  });

  test("only admins can write", async () => {
    await request(app).post(url).send({ name: "Garden" }).expect(401);
    await request(app)
      .post(url)
      .set("Authorization", vendor)
      .send({ name: "Garden" })
      .expect(403);
  });

  test("names are unique, ignoring case", async () => {
    const name = path === "brands" ? "ACME" : "SHOES";
    const res = await request(app)
      .post(url)
      .set("Authorization", admin)
      .send({ name })
      .expect(409);
    expect(res.body.code).toBe(`${code}_ALREADY_EXISTS`);
  });

  test("cannot be deleted while products use it", async () => {
    await createProduct({ brandId });
    const id = path === "brands" ? brandId : categoryId;
    const res = await request(app)
      .delete(`${url}/${id}`)
      .set("Authorization", admin)
      .expect(409);
    expect(res.body.code).toBe(`${code}_IN_USE`);
  });
});

describe("category menu fields", () => {
  const url = `${api}/categories`;
  const create = (data: object) =>
    request(app).post(url).set("Authorization", admin).send(data);

  test("are saved, with a slug made from the name", async () => {
    const res = await create({ name: "Home & Kitchen" }).expect(201);
    expect(res.body.data.category).toMatchObject({
      nameHi: null,
      slug: "home-kitchen",
      imageUrl: null,
      sortOrder: 100,
      showInMenu: true,
    });
    const fields = {
      name: "Toys",
      nameHi: "खिलौने",
      slug: "kids-toys",
      imageUrl: "https://example.com/toys.jpg",
      sortOrder: 1,
      showInMenu: false,
    };
    const toys = await create(fields).expect(201);
    expect(toys.body.data.category).toMatchObject(fields);
  });

  test("the list is in menu order, then by name", async () => {
    await create({ name: "Books" }).expect(201);
    await create({ name: "Toys", sortOrder: 1 }).expect(201);
    const res = await request(app).get(url).expect(200);
    expect(
      res.body.data.categories.map((c: { name: string }) => c.name),
    ).toEqual(["Toys", "Books", "Shoes"]);
  });

  test("renaming keeps the slug, so links still work", async () => {
    const res = await request(app)
      .put(`${url}/${categoryId}`)
      .set("Authorization", admin)
      .send({ name: "Footwear" })
      .expect(200);
    expect(res.body.data.category.slug).toBe("shoes");
  });

  test("slugs are unique, valid and required", async () => {
    const taken = await create({ name: "Boots", slug: "shoes" }).expect(409);
    expect(taken.body.code).toBe("CATEGORY_SLUG_TAKEN");
    const missing = await create({ name: "खिलौने" }).expect(400);
    expect(missing.body.code).toBe("CATEGORY_SLUG_REQUIRED");
    for (const slug of ["", "Big Shoes", "a--b", "-a", "a/b"]) {
      await create({ name: "Boots", slug }).expect(400);
    }
  });
});

describe("creating products", () => {
  const post = (token: string, data: object) =>
    request(app)
      .post(`${api}/products`)
      .set("Authorization", token)
      .send({ name: "Boots", price: 10, categoryId, ...data });

  test("starts as a draft owned by the vendor, with ordered images", async () => {
    const images = [
      { url: "https://example.com/b.jpg", altText: "Front" },
      { url: "https://example.com/a.jpg", altText: null },
    ];
    const res = await post(vendor, { price: 19.99, brandId, images }).expect(201);
    expect(res.body.data.product).toMatchObject({
      vendorId,
      price: 19.99,
      status: "DRAFT",
      category: { id: categoryId, name: "Shoes" },
      brand: { id: brandId, name: "Acme" },
      images,
    });
  });

  test("only vendors can create", async () => {
    await post(customer, {}).expect(403);
    await post(admin, {}).expect(403);
  });

  test.each([
    ["a stock quantity", { stock: 5 }],
    ["a vendor ID", { vendorId: randomUUID() }],
    ["a price of zero", { price: 0 }],
    ["three decimal places", { price: 1.005 }],
    ["an unsafe image URL", { images: [{ url: "javascript:alert(1)" }] }],
    ["a null character", { name: "Bo\0ots" }],
  ])("rejects %s", async (_label, data) => {
    const res = await post(vendor, data).expect(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });

  test("reports an unknown category or brand", async () => {
    const category = await post(vendor, { categoryId: randomUUID() }).expect(400);
    expect(category.body.code).toBe("CATEGORY_NOT_FOUND");
    const brand = await post(vendor, { brandId: randomUUID() }).expect(400);
    expect(brand.body.code).toBe("BRAND_NOT_FOUND");
  });
});

describe("changing products", () => {
  test("an update replaces the details and images", async () => {
    const id = await createProduct({
      brandId,
      images: [{ url: "https://example.com/old.jpg" }],
    });
    const res = await request(app)
      .put(`${api}/products/${id}`)
      .set("Authorization", vendor)
      .send({
        name: "Boots",
        price: 5,
        categoryId,
        images: [{ url: "https://example.com/new.jpg" }],
      })
      .expect(200);
    expect(res.body.data.product).toMatchObject({
      name: "Boots",
      price: 5,
      brand: null,
      images: [{ url: "https://example.com/new.jpg", altText: null }],
    });
  });

  test("a failed update changes nothing", async () => {
    const id = await createProduct({
      images: [{ url: "https://example.com/old.jpg" }],
    });
    await request(app)
      .put(`${api}/products/${id}`)
      .set("Authorization", vendor)
      .send({ name: "Boots", price: 5, categoryId: randomUUID() })
      .expect(400);
    const res = await request(app).get(`${api}/products/${id}`).expect(200);
    expect(res.body.data.product.name).toBe("Running Shoes");
    expect(res.body.data.product.images).toHaveLength(1);
  });

  test("the vendor and admins can change the status; others cannot", async () => {
    const id = await createProduct();
    const patch = (token: string, status: string) =>
      request(app)
        .patch(`${api}/products/${id}/status`)
        .set("Authorization", token)
        .send({ status });

    await patch(otherVendor, "INACTIVE").expect(403);
    await patch(customer, "INACTIVE").expect(403);
    await patch(vendor, "INACTIVE").expect(200);
    // Hidden now, so another vendor is not told that it exists.
    await patch(otherVendor, "ACTIVE").expect(404);
    await patch(admin, "ACTIVE").expect(200);
    await patch(vendor, "SOLD").expect(400);
  });

  test("deleting removes the images too", async () => {
    const id = await createProduct({
      images: [{ url: "https://example.com/a.jpg" }],
    });
    const url = `${api}/products/${id}`;
    await request(app).delete(url).set("Authorization", otherVendor).expect(403);
    await request(app).delete(url).set("Authorization", vendor).expect(200);
    await request(app).get(url).expect(404);
    expect(await ProductImage.count({ where: { productId: id } })).toBe(0);
  });
});

describe("reading products", () => {
  test("drafts are only visible to their vendor and admins", async () => {
    const id = await createProduct({ name: "Secret" }, "DRAFT");
    const get = (token?: string) => {
      const req = request(app).get(`${api}/products/${id}`);
      return token ? req.set("Authorization", token) : req;
    };
    await get().expect(404);
    await get(otherVendor).expect(404);
    await get(vendor).expect(200);
    await get(admin).expect(200);

    expect(await listNames({})).toEqual([]);
    expect(await listNames({ status: "ALL" }, vendor)).toEqual(["Secret"]);
    expect(await listNames({ status: "ALL" }, otherVendor)).toEqual([]);
    expect(await listNames({ status: "DRAFT" }, admin)).toEqual(["Secret"]);
    await request(app).get(`${api}/products?status=DRAFT`).expect(403);
    await request(app)
      .get(`${api}/products?status=DRAFT&vendorId=${vendorId}`)
      .set("Authorization", otherVendor)
      .expect(403);
  });

  test("an invalid token is refused even though reading is public", async () => {
    await request(app)
      .get(`${api}/products`)
      .set("Authorization", "Bearer nope")
      .expect(401);
  });

  test("search, filters, sorting and pages", async () => {
    const images = [
      { url: "https://example.com/1.jpg" },
      { url: "https://example.com/2.jpg" },
    ];
    await createProduct({ name: "Red Boots", price: 100, brandId, images });
    await createProduct({ name: "Blue Boots", price: 9.5, images });
    await createProduct({ name: "Socks 100% wool", price: 20, description: "Warm" });

    expect(await listNames({ search: "BOOTS", sort: "name_asc" })).toEqual([
      "Blue Boots",
      "Red Boots",
    ]);
    expect(await listNames({ search: "warm" })).toEqual(["Socks 100% wool"]);
    expect(await listNames({ search: "%" })).toEqual(["Socks 100% wool"]);
    expect(await listNames({ search: "_" })).toEqual([]);
    expect(await listNames({ brandId })).toEqual(["Red Boots"]);
    expect(await listNames({ categoryId: randomUUID() })).toEqual([]);
    expect(await listNames({ vendorId: randomUUID() })).toEqual([]);
    expect(await listNames({ minPrice: 9.5, maxPrice: 20, sort: "price_desc" }))
      .toEqual(["Socks 100% wool", "Blue Boots"]);
    expect(await listNames({ sort: "price_asc" })).toEqual([
      "Blue Boots",
      "Socks 100% wool",
      "Red Boots",
    ]);
    expect(await listNames({})).toEqual([
      "Socks 100% wool",
      "Blue Boots",
      "Red Boots",
    ]);

    const page = await request(app)
      .get(`${api}/products?sort=price_asc&limit=2&page=2`)
      .expect(200);
    expect(page.body.data.products).toHaveLength(1);
    expect(page.body.data.products[0].images).toHaveLength(2);
    expect(page.body.data.pagination).toEqual({
      page: 2,
      limit: 2,
      total: 3,
      totalPages: 2,
    });

    await request(app).get(`${api}/products?minPrice=5&maxPrice=1`).expect(400);
  });
});
