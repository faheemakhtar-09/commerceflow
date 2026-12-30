import nodemailer from "nodemailer";
import { env } from "./env.js";
export const transporter = nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: env.EMAIL_PORT,
    secure: env.EMAIL_SECURE,
    auth: {
        user: env.EMAIL_USER,
        pass: env.EMAIL_PASS,
    },
    // The defaults are minutes long, but someone is waiting for the answer.
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 10000,
});