export function inr(value: number | string) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

export function decimal(value: unknown) {
  return Number(value || 0);
}

export function campaignToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}
