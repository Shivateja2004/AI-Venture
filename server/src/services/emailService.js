import nodemailer from "nodemailer";
import { env } from "../config/env.js";
import { buildMarkdownExport, buildPdfBuffer } from "./exportService.js";

export async function sendProjectEmail(project, recipient) {
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return { sent: false, reason: "SMTP is not configured" };
  }

  const transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: { user: env.smtp.user, pass: env.smtp.pass }
  });

  const markdown = await buildMarkdownExport(project);
  const pdf = await buildPdfBuffer(project);

  await transporter.sendMail({
    from: env.smtp.from,
    to: recipient,
    subject: `${project.startupName} Venture Blueprint`,
    text: "Your AI Venture Studio reports are attached.",
    attachments: [
      { filename: "venture-blueprint.md", content: markdown },
      { filename: "venture-blueprint.pdf", content: pdf }
    ]
  });

  return { sent: true };
}
