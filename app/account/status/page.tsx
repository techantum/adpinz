import { auth, signOut } from "@/auth";
import { AuthShell } from "@/components/auth/AuthShell";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const suspended = session.user.status === "SUSPENDED";
  return (
    <AuthShell>
      <div className="w-full max-w-[460px] space-y-6 rounded-xl border border-surface/50 bg-surface/85 p-6 text-center shadow-xl backdrop-blur-md sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-adpinz-yellow/50 bg-adpinz-yellow-soft px-3 py-1 font-label text-caption text-on-adpinz-yellow">
          <span className="material-symbols-outlined text-[14px]">{suspended ? "block" : "pause_circle"}</span>
          Account Access
        </span>
        <h1 className="font-display text-headline-lg text-on-surface">{suspended ? "Account Suspended" : "Account Inactive"}</h1>
        <p className="font-body text-body-md text-on-surface-muted">
          {suspended
            ? "This Adpinz account is suspended. Please contact support if you believe this is a mistake."
            : "This Adpinz account is inactive. Please contact support to restore access."}
        </p>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <button className="flex h-11 w-full items-center justify-center rounded-lg bg-adpinz-yellow font-button text-button-md text-on-adpinz-yellow shadow-sm hover:bg-adpinz-yellow-hover">
            Return to Login
          </button>
        </form>
      </div>
    </AuthShell>
  );
}
