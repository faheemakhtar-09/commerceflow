import { transporter } from "../config/mailer.js"
import { env } from "../config/env.js";
interface SendEmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}

export const sendEmail = async ({
    to,
    subject,
    html,
    text,
}: SendEmailOptions) => {
    const info = await transporter.sendMail({
        from: { name: "CommerceFlow", address: env.EMAIL_FROM },
        to,
        subject,
        html,
        text,
    });

    return {
        success: true,
        messageId: info.messageId,
    };
};