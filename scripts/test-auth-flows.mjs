const BASE = {
  public: "http://localhost:3000",
  admin: "http://admin.localhost:3000",
  app: "http://app.localhost:3000",
  partner: "http://partner.localhost:3000",
};

function cookieHeader(jar) {
  return [...jar.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
}

function storeCookies(jar, response) {
  const raw = response.headers.getSetCookie?.() || [];
  for (const item of raw) {
    const [pair] = item.split(";");
    const idx = pair.indexOf("=");
    if (idx > 0) jar.set(pair.slice(0, idx), pair.slice(idx + 1));
  }
}

async function request(jar, url, options = {}) {
  const headers = { ...(options.headers || {}), cookie: cookieHeader(jar) };
  const response = await fetch(url, { ...options, headers, redirect: "manual" });
  storeCookies(jar, response);
  return response;
}

async function login(origin, email, next = "") {
  const jar = new Map();
  const otpRes = await request(jar, `${origin}/api/otp`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email }),
  });
  const otpBody = await otpRes.json();
  if (!otpRes.ok) return { ok: false, stage: "otp", status: otpRes.status, body: otpBody };

  const code = otpBody.devOtp || process.env.AUTH_DEV_OTP;
  const verifyRes = await request(jar, `${origin}/api/otp/verify`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, otp: code }),
  });
  const verifyBody = await verifyRes.json();
  if (!verifyRes.ok) return { ok: false, stage: "verify", status: verifyRes.status, body: verifyBody };

  const csrfRes = await request(jar, `${origin}/api/auth/csrf`);
  const csrf = await csrfRes.json();
  const signRes = await request(jar, `${origin}/api/auth/callback/otp`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      csrfToken: csrf.csrfToken,
      email,
      otp: code,
      remember: "1",
      callbackUrl: `${origin}/login`,
      json: "true",
    }),
  });
  const nextRes = await request(jar, `${origin}/api/auth/next?next=${encodeURIComponent(next)}`);
  const nextBody = await nextRes.json().catch(() => ({}));
  return {
    ok: nextRes.ok,
    signStatus: signRes.status,
    href: nextBody.href,
    nextStatus: nextRes.status,
    nextBody,
  };
}

const cases = [
  ["admin-public", BASE.public, "zara.a@example.net", ""],
  ["partner-public", BASE.public, "xena.w@example.org", ""],
  ["customer-public", BASE.public, "uma.s@example.org", ""],
  ["agent-public", BASE.public, "raj@example.com", ""],
  ["agent-partner-login", BASE.partner, "sudheer.uppuluri@techantum.com", "/techantum/login"],
  ["partner-techantum-login", BASE.partner, "info@sjmedialabs.com", "/techantum/login"],
  ["partner-dashboard-intent", BASE.partner, "info@sjmedialabs.com", "/techantum/dashboard"],
  ["unauthorized-abc-on-techantum", BASE.partner, "xena.w@example.org", "/techantum/login"],
  ["unrelated-agent-on-techantum", BASE.partner, "raj@example.com", "/techantum/login"],
  ["unknown-partner-email", BASE.partner, "nobody-new@example.com", "/techantum/login"],
];

for (const [name, origin, email, next] of cases) {
  try {
    const result = await login(origin, email, next);
    console.log(JSON.stringify({ name, email, ...result }));
  } catch (error) {
    console.log(JSON.stringify({ name, error: String(error) }));
  }
}
