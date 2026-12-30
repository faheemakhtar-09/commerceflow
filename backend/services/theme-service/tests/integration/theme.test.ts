import { randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import request from "supertest";
import app from "../../src/app.js";
import { env } from "../../src/config/env.js";
import { sequelize } from "../../src/database/connection.js";
import Theme from "../../src/models/theme.model.js";

const url = "/api/v1/themes";
const tokenFor = (role: string) =>
  `Bearer ${jwt.sign({ role }, env.JWT_ACCESS_SECRET, { subject: randomUUID(), expiresIn: 60 })}`;
const admin = tokenFor("ADMIN");

const summer = {
  name: "Summer",
  mode: "light",
  primaryColor: "#ff6f00",
  secondaryColor: "#00897b",
  backgroundColor: "#ffffff",
  textColor: "#212121",
};

type Method = "get" | "post" | "patch" | "delete";
const asAdmin = (method: Method, path = "") =>
  request(app)[method](`${url}${path}`).set("Authorization", admin);

const createTheme = async (data: object = {}) => {
  const res = await asAdmin("post").send({ ...summer, ...data }).expect(201);
  return res.body.data.theme;
};

let defaultId: string;

beforeEach(async () => {
  await Theme.destroy({ where: {} });
  const theme = await Theme.create({ ...summer, name: "Default", fontFamily: "Arial", borderRadius: 4, isActive: true });
  defaultId = theme.id;
});

afterAll(() => sequelize.close());

test("anyone can read the active theme", async () => {
  const res = await request(app).get(`${url}/active`).expect(200);
  expect(res.body.data.theme).toMatchObject({ id: defaultId, isActive: true });
});

test.each<[Method, string]>([
  ["get", ""],
  ["post", ""],
  ["get", `/${randomUUID()}`],
  ["patch", `/${randomUUID()}`],
  ["delete", `/${randomUUID()}`],
  ["post", `/${randomUUID()}/activate`],
])("%s %s is for admins only", async (method, path) => {
  await request(app)[method](`${url}${path}`).expect(401);
  for (const role of ["CUSTOMER", "VENDOR"]) {
    await request(app)
      [method](`${url}${path}`)
      .set("Authorization", tokenFor(role))
      .expect(403);
  }
});

test("a new theme is inactive and gets the defaults", async () => {
  const theme = await createTheme();
  expect(theme).toEqual({
    ...summer,
    id: theme.id,
    fontFamily: "Poppins, Arial, sans-serif",
    borderRadius: 4,
    logoUrl: null,
    isActive: false,
  });
  const read = await asAdmin("get", `/${theme.id}`).expect(200);
  expect(read.body.data.theme).toEqual(theme);
  const list = await asAdmin("get").expect(200);
  expect(list.body.data.themes).toHaveLength(2);
});

test("an update changes only the fields that were sent", async () => {
  const theme = await createTheme({ fontFamily: "Georgia", borderRadius: 12, logoUrl: "https://example.com/a.png" });
  const res = await asAdmin("patch", `/${theme.id}`).send({ mode: "dark" }).expect(200);
  expect(res.body.data.theme).toEqual({ ...theme, mode: "dark" });
});

test.each([
  { primaryColor: "red" },
  { textColor: "#fff" },
  { mode: "blue" },
  { fontFamily: "Arial; } body { display: none" },
  { borderRadius: -1 },
  { logoUrl: "javascript:alert(1)" },
  { isActive: true },
])("refuses %j", async (data) => {
  const res = await asAdmin("post").send({ ...summer, ...data }).expect(400);
  expect(res.body.code).toBe("VALIDATION_ERROR");
  await asAdmin("patch", `/${defaultId}`).send(data).expect(400);
});

test("refuses an empty update", async () => {
  await asAdmin("patch", `/${defaultId}`).send({}).expect(400);
});

test("names are unique, ignoring case", async () => {
  const theme = await createTheme();
  const created = await asAdmin("post").send({ ...summer, name: "SUMMER" }).expect(409);
  expect(created.body.code).toBe("THEME_ALREADY_EXISTS");
  await asAdmin("patch", `/${theme.id}`).send({ name: "default" }).expect(409);
});

test("activating a theme replaces the previous one", async () => {
  const theme = await createTheme();
  await asAdmin("post", `/${theme.id}/activate`).expect(200);
  await asAdmin("post", `/${theme.id}/activate`).expect(200); // no change
  const res = await request(app).get(`${url}/active`).expect(200);
  expect(res.body.data.theme.id).toBe(theme.id);
  expect(await Theme.count({ where: { isActive: true } })).toBe(1);
});

test("activations at the same time leave one active theme", async () => {
  const themes = await Promise.all(
    ["A1", "B1", "C1", "D1"].map((name) => createTheme({ name })),
  );
  await Promise.all(
    themes.map(({ id }) => asAdmin("post", `/${id}/activate`).expect(200)),
  );
  expect(await Theme.count({ where: { isActive: true } })).toBe(1);
});

test("the active theme cannot be deleted", async () => {
  const theme = await createTheme();
  const res = await asAdmin("delete", `/${defaultId}`).expect(409);
  expect(res.body.code).toBe("THEME_ACTIVE");
  await asAdmin("delete", `/${theme.id}`).expect(200);
  await asAdmin("get", `/${theme.id}`).expect(404);
});

test("unknown themes return 404, and the active theme stays", async () => {
  const id = randomUUID();
  await asAdmin("get", `/${id}`).expect(404);
  await asAdmin("patch", `/${id}`).send({ mode: "dark" }).expect(404);
  await asAdmin("delete", `/${id}`).expect(404);
  await asAdmin("post", `/${id}/activate`).expect(404);
  await request(app).get(`${url}/active`).expect(200);
  await asAdmin("get", "/not-an-id").expect(400);
});
