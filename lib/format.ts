export function inr(value: number | string) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

export function decimal(value: unknown) {
  return Number(value || 0);
}
