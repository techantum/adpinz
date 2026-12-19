import { ga4Configured } from "@/lib/ga4";
import { googleOAuthConfigured } from "@/lib/google-auth";
import { resendConfigured } from "@/lib/mail";
import { placesConfigured } from "@/lib/places";
import { razorpayConfigured } from "@/lib/razorpay";
import { recaptchaConfigured, recaptchaKeysPresent } from "@/lib/recaptcha";

export function integrationStatus() {
  return {
    resend: resendConfigured(),
    razorpay: razorpayConfigured(),
    places: placesConfigured(),
    recaptcha: recaptchaConfigured(),
    recaptchaKeysPresent: recaptchaKeysPresent(),
    ga4: ga4Configured(),
    google: googleOAuthConfigured(),
    recaptchaSiteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "",
    razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || "",
  };
}
