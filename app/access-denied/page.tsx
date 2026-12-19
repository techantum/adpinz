import { AuthShell } from "@/components/auth/AuthShell";

export default function AccessDeniedPage() {
  return (
    <AuthShell>
      <div className="w-full max-w-[460px] space-y-4 rounded-xl border border-surface/50 bg-surface/85 p-6 text-center shadow-xl backdrop-blur-md sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-adpinz-yellow/50 bg-adpinz-yellow-soft px-3 py-1 font-label text-caption text-on-adpinz-yellow">
          Access restricted
        </span>
        <h1 className="font-display text-headline-lg text-on-surface">This workspace is not available</h1>
        <p className="font-body text-body-md text-on-surface">
          Your account is signed in, but it is not authorized for this Adpinz portal or provider workspace.
        </p>
        <a
          href="/select-workspace"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-adpinz-yellow px-5 font-button text-button-md text-on-adpinz-yellow"
        >
          Choose an authorized workspace
        </a>
      </div>
    </AuthShell>
  );
}
