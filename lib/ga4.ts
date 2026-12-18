import { createSign } from "crypto";
import { readFileSync } from "fs";
import { join } from "path";

type ServiceAccount = {
  client_email?: string;
  private_key?: string;
  token_uri?: string;
};

function extractJsonBlock(raw: string) {
  const marker = "GA4_SERVICE_ACCOUNT_JSON=";
  const start = raw.indexOf(marker);
  if (start < 0) return "";
  const from = raw.slice(start + marker.length).trimStart();
  if (from.startsWith("{")) {
    let depth = 0;
    for (let index = 0; index < from.length; index += 1) {
      if (from[index] === "{") depth += 1;
      if (from[index] === "}") {
        depth -= 1;
        if (depth === 0) return from.slice(0, index + 1);
      }
    }
  }
  return from.split(/\r?\n/)[0]?.replace(/^"|"$/g, "") || "";
}

function parseAccount(raw: string): ServiceAccount | null {
  try {
    const parsed = JSON.parse(raw) as ServiceAccount;
    if (parsed.client_email && parsed.private_key && parsed.private_key.includes("END PRIVATE KEY")) return parsed;
  } catch {
    return null;
  }
  return null;
}

function loadAccount(): ServiceAccount | null {
  const envValue = process.env.GA4_SERVICE_ACCOUNT_JSON || "";
  const fromEnv = parseAccount(envValue);
  if (fromEnv) return fromEnv;
  try {
    const file = readFileSync(join(process.cwd(), ".env"), "utf8");
    return parseAccount(extractJsonBlock(file));
  } catch {
    return null;
  }
}

export function ga4Configured() {
  return Boolean(process.env.GA4_PROPERTY_ID && loadAccount());
}

function base64url(value: string | Buffer) {
  return Buffer.from(value).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function accessToken(account: ServiceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64url(
    JSON.stringify({
      iss: account.client_email,
      scope: "https://www.googleapis.com/auth/analytics.readonly",
      aud: account.token_uri || "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const jwt = `${header}.${claim}.${base64url(signer.sign(account.private_key || ""))}`;
  const response = await fetch(account.token_uri || "https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  const payload = (await response.json()) as { access_token?: string };
  return payload.access_token || "";
}

export async function ga4Overview() {
  const account = loadAccount();
  const propertyId = process.env.GA4_PROPERTY_ID;
  if (!account || !propertyId) return null;
  try {
    const token = await accessToken(account);
    if (!token) return null;
    const response = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dateRanges: [{ startDate: "28daysAgo", endDate: "today" }],
        metrics: [{ name: "activeUsers" }, { name: "sessions" }, { name: "screenPageViews" }],
      }),
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as { rows?: { metricValues?: { value?: string }[] }[] };
    const values = payload.rows?.[0]?.metricValues || [];
    return {
      activeUsers: Number(values[0]?.value || 0),
      sessions: Number(values[1]?.value || 0),
      pageViews: Number(values[2]?.value || 0),
    };
  } catch {
    return null;
  }
}
