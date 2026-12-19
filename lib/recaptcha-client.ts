declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

let siteKeyPromise: Promise<string> | null = null;
let scriptPromise: Promise<void> | null = null;

async function recaptchaSiteKey() {
  const fromEnv = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";
  if (fromEnv) return fromEnv;
  if (!siteKeyPromise) {
    siteKeyPromise = fetch("/api/integrations")
      .then((response) => response.json())
      .then((status: { recaptchaSiteKey?: string }) => status.recaptchaSiteKey || "")
      .catch(() => "");
  }
  return siteKeyPromise;
}

function loadRecaptchaScript(siteKey: string) {
  if (window.grecaptcha) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>("script[data-adpinz-recaptcha]");
    if (existing) {
      if (window.grecaptcha) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("reCAPTCHA failed to load")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.dataset.adpinzRecaptcha = "1";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("reCAPTCHA failed to load"));
    document.head.appendChild(script);
  }).catch((error) => {
    scriptPromise = null;
    throw error;
  });

  return scriptPromise;
}

export async function preloadRecaptcha() {
  const siteKey = await recaptchaSiteKey();
  if (!siteKey) return;
  await loadRecaptchaScript(siteKey).catch(() => undefined);
}

export async function getRecaptchaToken(action: string) {
  const siteKey = await recaptchaSiteKey();
  if (!siteKey) return "";
  try {
    await loadRecaptchaScript(siteKey);
    if (!window.grecaptcha) return "";
    await new Promise<void>((resolve) => window.grecaptcha?.ready(() => resolve()));
    return await window.grecaptcha.execute(siteKey, { action });
  } catch {
    return "";
  }
}
