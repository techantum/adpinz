import { integrationStatus } from "@/lib/integrations";

export async function GET() {
  const status = integrationStatus();
  return Response.json({
    resend: status.resend,
    razorpay: status.razorpay,
    places: status.places,
    recaptcha: status.recaptcha,
    recaptchaKeysPresent: status.recaptchaKeysPresent,
    ga4: status.ga4,
    google: status.google,
    recaptchaSiteKey: status.recaptchaSiteKey,
    razorpayKeyId: status.razorpayKeyId,
  });
}
