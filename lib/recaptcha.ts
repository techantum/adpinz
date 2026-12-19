export function recaptchaConfigured() {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";
  const secretKey = process.env.RECAPTCHA_SECRET_KEY || "";
  return Boolean(siteKey && secretKey && siteKey !== secretKey);
}

export function recaptchaKeysPresent() {
  return Boolean(process.env.RECAPTCHA_SECRET_KEY && process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY);
}

export async function verifyRecaptcha(token: string | undefined, action: string) {
  if (!recaptchaKeysPresent()) return { ok: true };

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";
  const secretKey = process.env.RECAPTCHA_SECRET_KEY || "";
  if (siteKey === secretKey) {
    console.warn("[adpinz-recaptcha] RECAPTCHA_SECRET_KEY matches the site key. Paste the distinct secret key from the Google reCAPTCHA admin console.");
    if (process.env.NODE_ENV !== "production") return { ok: true };
    return { ok: false, error: "Security check is not configured. Please try again later." };
  }

  if (!token) {
    return { ok: false, error: "Complete the security check to continue." };
  }

  const body = new URLSearchParams({
    secret: secretKey,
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

  const codes = payload["error-codes"] || [];
  if (codes.includes("invalid-input-secret") || codes.includes("missing-input-secret")) {
    console.warn("[adpinz-recaptcha] Google rejected RECAPTCHA_SECRET_KEY.");
  }
  return { ok: false, error: "Security check failed. Please try again." };
}
