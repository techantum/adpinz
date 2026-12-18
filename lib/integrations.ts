import { ga4Configured } from "@/lib/ga4";
import { placesConfigured } from "@/lib/places";
import { razorpayConfigured } from "@/lib/razorpay";
import { recaptchaConfigured } from "@/lib/recaptcha";

export function integrationStatus() {
  return {
    resend: Boolean(process.env.RESEND_API_KEY),
    razorpay: razorpayConfigured(),
    places: placesConfigured(),
    recaptcha: recaptchaConfigured(),
    ga4: ga4Configured(),
    google: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
    recaptchaSiteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "",
    razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || "",
  };
}
