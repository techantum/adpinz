import nodemailer from "nodemailer";

function fromAddress() {
  return process.env.RESEND_FROM_EMAIL || process.env.SMTP_FROM || "Adpinz <zara.a@example.net>";
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function sendWithResend(email: string, subject: string, text: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [email],
      subject,
      text,
      html: `<p>${escapeHtml(text).replace(/\n/g, "<br/>")}</p>`,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || "Resend rejected the email.");
  }
  return true;
}

async function sendWithSmtp(email: string, subject: string, text: string) {
  const host = process.env.SMTP_HOST;
  if (!host) return false;
  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  await transporter.sendMail({
    from: fromAddress(),
    to: email,
    subject,
    text,
  });
  return true;
}

async function deliver(email: string, subject: string, text: string, fallbackLabel: string, replyTo?: string) {
  if (await sendWithResend(email, subject, text, replyTo)) return;
  if (await sendWithSmtp(email, subject, text)) return;
  console.info(`[${fallbackLabel}] ${email} => ${subject}: ${text}`);
}

export function resendConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendNoticeEmail(email: string, subject: string, text: string) {
  await deliver(email, subject, text, "adpinz-mail");
}

export async function sendOtpEmail(email: string, code: string) {
  await deliver(email, "Your Adpinz login code", `Your Adpinz one-time code is ${code}. It expires in 10 minutes.`, "adpinz-otp");
}

export async function sendContactEmail(input: { name: string; email: string; phone?: string; message: string }) {
  const inbox = process.env.CONTACT_INBOX || process.env.RESEND_FROM_EMAIL || "zara.a@example.net";
  const inboxAddress = inbox.includes("<") ? inbox.replace(/^.*<([^>]+)>.*$/, "$1") : inbox;
  const text = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    input.phone ? `Phone: ${input.phone}` : null,
    "",
    input.message,
  ]
    .filter((line) => line !== null)
    .join("\n");
  await deliver(inboxAddress, `Adpinz contact from ${input.name}`, text, "adpinz-contact", input.email);
  await sendNoticeEmail(
    input.email,
    "We received your Adpinz message",
    "Thanks for contacting Adpinz. Our media desk will reply shortly."
  );
}
