export function maskEmail(email: string) {
  const [name, domain] = email.split("@");
  if (!name || !domain) return email;
  const visible = name.slice(0, 1);
  return `${visible}${"*".repeat(Math.max(name.length - 1, 4))}@${domain}`;
}

export function maskPhone(countryCode: string, phone: string) {
  const digits = phone.replace(/\D/g, "");
  const tail = digits.slice(-4);
  return `${countryCode} ******${tail}`;
}

export function normalizePhone(value: string) {
  return value.replace(/\D/g, "").slice(-10);
}
