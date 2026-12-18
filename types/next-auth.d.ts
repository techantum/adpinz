import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      phone: string | null;
      phoneVerified: boolean;
      roleSlug: string | null;
      roleName: string | null;
      providerId: string | null;
      status: string;
      onboardingStatus: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    phone?: string | null;
    phoneVerified?: boolean;
    roleSlug?: string | null;
    roleName?: string | null;
    providerId?: string | null;
    status?: string;
    onboardingStatus?: string;
  }
}
