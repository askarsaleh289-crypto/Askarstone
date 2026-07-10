import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async (
  to,
  subject,
  html = "",
  text
) => {
  try {
    const plainText =
      text ||
      (html
        ? html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
        : "");

    const response = await resend.emails.send({
      from: "Askar Stone <onboarding@resend.dev>",
      to,
      subject,
      html,
      text: plainText,
    });

    return response;
  } catch (err) {
    console.error("Send email error:", err);
    throw err;
  }
};

export default sendEmail;
