import { getMasterDropdowns } from "@/lib/master-data";
import { getPublicCms, sectionText } from "@/lib/cms";

export async function BookingModal() {
  const [masters, cms] = await Promise.all([
    getMasterDropdowns({ groups: ["duration_months"] }),
    getPublicCms(["services"]),
  ]);
  const durations = masters.byGroup.duration_months || [];
  const defaultImg = cms.branding.config.defaultListingImage || "";
  const servicesPage = cms.pages.services;

  return (
    <div id="booking-modal" hidden className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-xl border border-border bg-surface p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-on-surface">
            {sectionText(servicesPage, "bookingModalHeading", "Book or Request Quotation")}
          </h2>
          <button type="button" id="close-booking-btn" aria-label="Close" className="h-8 w-8 rounded hover:bg-surface-subtle inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-subtle p-3">
          {defaultImg ? <img id="book-img" src={defaultImg} alt="" className="h-16 w-20 rounded object-cover border border-border shrink-0" /> : <img id="book-img" alt="" className="h-16 w-20 rounded object-cover border border-border shrink-0" />}
          <div className="min-w-0">
            <p id="book-title" className="font-title text-title-md text-on-surface truncate" />
            <p id="book-meta" className="font-caption text-caption text-on-surface-muted" />
            <p id="book-price" className="font-label text-label-md text-on-surface tabular-nums mt-0.5" />
          </div>
        </div>

        <form id="online-booking-form" className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-label text-label-sm">Campaign Start Date</span>
              <input id="book-start-date" type="date" name="startDate" required className="h-10 w-full rounded border border-border bg-surface px-3 font-body text-body-sm" />
            </label>
            <label className="space-y-1">
              <span className="font-label text-label-sm">Duration</span>
              <select name="durationMonths" className="h-10 w-full rounded border border-border bg-surface px-3 font-body text-body-sm">
                {durations.map((opt) => (
                  <option key={opt.id} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-label text-label-sm">Your Name</span>
              <input name="name" required placeholder="Full name" className="h-10 w-full rounded border border-border bg-surface px-3 font-body text-body-sm" />
            </label>
            <label className="space-y-1">
              <span className="font-label text-label-sm">Work Email</span>
              <input type="email" name="email" required placeholder="you@company.com" className="h-10 w-full rounded border border-border bg-surface px-3 font-body text-body-sm" />
            </label>
          </div>
          <label className="inline-flex items-center gap-2 font-body text-body-sm text-on-surface">
            <input type="checkbox" name="printing" />
            Include printing & mounting quote
          </label>
          <p id="booking-error" hidden className="font-body text-body-sm text-danger" />
          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <button type="button" id="cancel-booking-btn" className="h-10 px-4 rounded border border-border font-button text-label-md">
              Cancel
            </button>
            <button type="button" id="request-quote-btn" className="h-10 px-4 rounded border border-border bg-surface-subtle font-button text-label-md">
              <span id="request-quote-label">Request Quotation</span>
            </button>
            <button type="submit" id="submit-booking-btn" className="h-10 px-5 rounded bg-adpinz-yellow hover:bg-adpinz-yellow-hover font-button text-label-md text-on-adpinz-yellow">
              Add to Campaign Bag
            </button>
          </div>
        </form>

        <div id="booking-confirmed" hidden tabIndex={-1} className="rounded-lg border border-success/40 bg-success-bg p-4 space-y-3">
          <h3 id="confirmed-heading" className="font-title text-title-md text-on-success-bg" />
          <p id="confirmed-desc" className="font-body text-body-sm text-on-success-bg" />
          <button type="button" id="done-booking-btn" className="h-10 px-4 rounded bg-adpinz-yellow font-button text-label-md text-on-adpinz-yellow">
            View Bag
          </button>
        </div>
      </div>
    </div>
  );
}
