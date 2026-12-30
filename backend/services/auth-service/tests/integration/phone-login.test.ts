import request from "supertest";
import app from "../../src/app.js";
import { sequelize } from "../../src/database/connection.js";
import { Role, User } from "../../src/models/index.js";
import PhoneLoginCode from "../../src/models/phone-login-code.model.js";
import { hashData } from "../../src/utils/hash.js";

const api = "/api/v1/auth";
const phone = "+919876543210";
const otp = "123456";

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000);

// Codes are stored hashed, so the tests save one they know.
const saveCode = async (data: object = {}) =>
  PhoneLoginCode.create({
    phone,
    otpHash: await hashData(otp, 4),
    expiresAt: minutesAgo(-5),
    ...data,
  });

const send = (body: object = { phone }) =>
  request(app).post(`${api}/phone/send-code`).send(body);
const verify = (body: object = {}) =>
  request(app).post(`${api}/phone/verify`).send({ phone, otp, ...body });

beforeAll(async () => {
  await Role.findOrCreate({ where: { name: "CUSTOMER" } });
});

beforeEach(async () => {
  await User.destroy({ where: {} });
  await PhoneLoginCode.destroy({ where: {} });
});

afterAll(() => sequelize.close());

test("a new number gets a customer account and a session", async () => {
  await saveCode();
  const res = await verify({ whatsappUpdates: true }).expect(200);
  expect(res.body.data.user).toMatchObject({
    phone,
    name: null,
    email: null,
    role: "CUSTOMER",
  });
  expect((await User.findOne({ where: { phone } }))?.whatsappUpdates).toBe(true);

  await request(app)
    .get(`${api}/me`)
    .set("Authorization", `Bearer ${res.body.data.accessToken}`)
    .expect(200);
  await request(app)
    .post(`${api}/refresh-token`)
    .set("Cookie", res.headers["set-cookie"]!)
    .expect(200);
});

test("an existing number logs in to the same account", async () => {
  await saveCode();
  const first = await verify().expect(200);
  await saveCode();
  const second = await verify().expect(200);
  expect(second.body.data.user.id).toBe(first.body.data.user.id);
});

test("ticking WhatsApp opts in, and leaving it unticked changes nothing", async () => {
  const saved = async () =>
    (await User.findOne({ where: { phone } }))?.whatsappUpdates;
  await saveCode();
  await verify({ whatsappUpdates: false }).expect(200);
  expect(await saved()).toBe(false);
  await saveCode();
  await verify({ whatsappUpdates: true }).expect(200);
  expect(await saved()).toBe(true);
  await saveCode();
  await verify({ whatsappUpdates: false }).expect(200);
  expect(await saved()).toBe(true);
});

test("a code works once, even with two requests at the same time", async () => {
  await saveCode();
  const results = await Promise.all([verify(), verify()]);
  expect(results.map((res) => res.status).sort()).toEqual([200, 400]);
  expect(await User.count()).toBe(1);
});

test("five wrong guesses block the code, even in parallel", async () => {
  await saveCode();
  const wrong = await Promise.all(
    Array.from({ length: 6 }, () => verify({ otp: "000000" })),
  );
  expect(wrong.filter((res) => res.body.code === "INVALID_OTP")).toHaveLength(5);
  const res = await verify().expect(429);
  expect(res.body.code).toBe("OTP_ATTEMPTS_EXCEEDED");
  expect(await User.count()).toBe(0);
});

test("expired and replaced codes are refused", async () => {
  await saveCode({ expiresAt: minutesAgo(1) });
  expect((await verify().expect(400)).body.code).toBe("OTP_EXPIRED");

  await saveCode({ createdAt: minutesAgo(2) });
  await saveCode({ otpHash: await hashData("654321", 4) });
  expect((await verify().expect(400)).body.code).toBe("INVALID_OTP");
});

test("a suspended account cannot log in", async () => {
  await saveCode();
  await verify().expect(200);
  await User.update({ status: "SUSPENDED" }, { where: { phone } });
  await saveCode();
  expect((await verify().expect(403)).body.code).toBe("ACCOUNT_NOT_ACTIVE");
});

test("codes can be sent once a minute and five times an hour", async () => {
  await send().expect(200);
  expect((await send().expect(429)).body.code).toBe("OTP_RESEND_TOO_SOON");

  await PhoneLoginCode.destroy({ where: {} });
  for (const minutes of [50, 40, 30, 20, 10]) {
    await saveCode({ createdAt: minutesAgo(minutes) });
  }
  expect((await send().expect(429)).body.code).toBe("OTP_LIMIT_REACHED");
});

test.each(["9876543210", "+911234567890", "+9198765432101", "+14155550123"])(
  "refuses the number %s",
  async (value) => {
    await send({ phone: value }).expect(400);
  },
);

test("an account without a password cannot use password login", async () => {
  await saveCode();
  await verify().expect(200);
  await User.update({ email: "a@example.com" }, { where: { phone } });
  await request(app)
    .post(`${api}/login`)
    .send({ email: "a@example.com", password: "anything" })
    .expect(401);
});

test("registering and logging in with an email still works", async () => {
  const body = { email: "b@example.com", password: "StrongPass1234" };
  await request(app)
    .post(`${api}/register`)
    .send({ ...body, name: "Test User" })
    .expect(201);
  expect((await request(app).post(`${api}/login`).send(body)).body.code).toBe(
    "EMAIL_NOT_VERIFIED",
  );
  await User.update({ emailVerified: true }, { where: { email: body.email } });
  await request(app).post(`${api}/login`).send(body).expect(200);
});
