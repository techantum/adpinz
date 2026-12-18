import nodemailer from "nodemailer";

function fromAddress() {
  return process.env.RESEND_FROM_EMAIL || process.env.SMTP_FROM || "Adpinz <zara.a@example.net>";
}

async function sendWithResend(email: string, subject: string, text: string) {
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
      html: `<p>${text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br/>")}</p>`,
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

async function deliver(email: string, subject: string, text: string, fallbackLabel: string) {
  if (await sendWithResend(email, subject, text)) return;
  if (await sendWithSmtp(email, subject, text)) return;
  console.info(`[${fallbackLabel}] ${email} => ${subject}: ${text}`);
}

export async function sendNoticeEmail(email: string, subject: string, text: string) {
  await deliver(email, subject, text, "adpinz-mail");
}

export async function sendOtpEmail(email: string, code: string) {
  await deliver(email, "Your Adpinz login code", `Your Adpinz one-time code is ${code}. It expires in 10 minutes.`, "adpinz-otp");
}
