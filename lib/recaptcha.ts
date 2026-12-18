export function recaptchaConfigured() {
  return Boolean(process.env.RECAPTCHA_SECRET_KEY && process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY);
}

export async function verifyRecaptcha(token: string | undefined, action: string) {
  if (!recaptchaConfigured()) return { ok: true };
  if (!token) {
    if (process.env.NODE_ENV !== "production") return { ok: true };
    return { ok: false, error: "Complete the security check to continue." };
  }

  const body = new URLSearchParams({
    secret: process.env.RECAPTCHA_SECRET_KEY || "",
    response: token,
  });
  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const payload = (await response.json()) as {
    success?: boolean;
    score?: number;
    action?: string;
    hostname?: string;
    "error-codes"?: string[];
  };

  const minScore = Number(process.env.RECAPTCHA_MIN_SCORE || 0.5);
  if (payload.success && (payload.score ?? 1) >= minScore && (!payload.action || payload.action === action)) {
    return { ok: true };
  }

  if (process.env.NODE_ENV !== "production") return { ok: true };
  return { ok: false, error: "Security check failed. Please try again." };
}
