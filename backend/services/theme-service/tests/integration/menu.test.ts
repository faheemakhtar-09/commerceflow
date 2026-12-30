import { randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import request from "supertest";
import app from "../../src/app.js";
import { env } from "../../src/config/env.js";
import { sequelize } from "../../src/database/connection.js";
import MenuItem from "../../src/models/menu-item.model.js";

const api = "/api/v1";
const tokenFor = (role: string) =>
  `Bearer ${jwt.sign({ role }, env.JWT_ACCESS_SECRET, { subject: randomUUID(), expiresIn: 60 })}`;
const admin = tokenFor("ADMIN");

type Method = "get" | "post" | "patch" | "delete";
const asAdmin = (method: Method, path = "") =>
  request(app)[method](`${api}/menu-items${path}`).set("Authorization", admin);

const sale = { section: "HEADER", label: "Sale", url: "/sale" };
const createItem = async (data: object = {}) => {
  const res = await asAdmin("post").send({ ...sale, ...data }).expect(201);
  return res.body.data.menuItem;
};
const getMenus = async () =>
  (await request(app).get(`${api}/menus`).expect(200)).body.data.menus;

beforeEach(() => MenuItem.destroy({ where: {} }));
afterAll(() => sequelize.close());

test("menus are empty, not missing, when there are no links", async () => {
  expect(await getMenus()).toEqual({
    header: [],
    footer: { help: [], company: [], legal: [] },
  });
});

test("anyone can read the visible links, grouped and in order", async () => {
  const terms = await createItem({ section: "LEGAL", label: "Terms", url: "/terms" });
  await createItem({ label: "B" });
  await createItem({ label: "A" });
  await createItem({ label: "First", sortOrder: 1 });
  await createItem({ label: "Hidden", isActive: false });

  const menus = await getMenus();
  expect(menus.header.map((link: { label: string }) => link.label)).toEqual([
    "First",
    "A",
    "B",
  ]);
  expect(menus.footer).toEqual({
    help: [],
    company: [],
    legal: [{ id: terms.id, label: "Terms", labelHi: null, url: "/terms" }],
  });
  expect((await asAdmin("get").expect(200)).body.data.menuItems).toHaveLength(5);
});

test.each<[Method, string]>([
  ["get", ""],
  ["post", ""],
  ["patch", `/${randomUUID()}`],
  ["delete", `/${randomUUID()}`],
])("%s /menu-items%s is for admins only", async (method, path) => {
  const url = `${api}/menu-items${path}`;
  await request(app)[method](url).expect(401);
  await request(app)
    [method](url)
    .set("Authorization", tokenFor("CUSTOMER"))
    .expect(403);
});

test("a new link gets the defaults", async () => {
  const item = await createItem();
  expect(item).toEqual({
    ...sale,
    id: item.id,
    labelHi: null,
    sortOrder: 100,
    isActive: true,
  });
});

test("an update changes only the fields that were sent", async () => {
  const item = await createItem({ labelHi: "सेल", sortOrder: 5, isActive: false });
  const res = await asAdmin("patch", `/${item.id}`)
    .send({ label: "Big sale" })
    .expect(200);
  expect(res.body.data.menuItem).toEqual({ ...item, label: "Big sale" });
  await asAdmin("patch", `/${item.id}`).send({}).expect(400);
});

test.each(["/", "/category/toys?sort=new#top", "https://example.com/help"])(
  "accepts the link %s",
  async (url) => {
    expect((await createItem({ url })).url).toBe(url);
  },
);

test.each([
  { url: "sale" },
  { url: "//evil.example" },
  { url: "/\\evil.example" },
  { url: "javascript:alert(1)" },
  { url: `/${"a".repeat(2048)}` },
  { section: "SIDEBAR" },
  { label: " " },
  { sortOrder: -1 },
  { extra: true },
])("refuses %j", async (data) => {
  await asAdmin("post").send({ ...sale, ...data }).expect(400);
});

test("a deleted link is gone, and unknown links return 404", async () => {
  const { id } = await createItem();
  await asAdmin("delete", `/${id}`).expect(200);
  expect((await getMenus()).header).toEqual([]);
  await asAdmin("delete", `/${id}`).expect(404);
  await asAdmin("patch", `/${id}`).send({ label: "X" }).expect(404);
  await asAdmin("delete", "/not-an-id").expect(400);
});
