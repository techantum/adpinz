export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue | undefined };
export type InputJsonValue = string | number | boolean | object;

/** Fixed-point column value that serializes to a string in JSON responses. */
export class Decimal {
  private readonly value: string;

  constructor(value: number | string | Decimal) {
    const n = Number(value instanceof Decimal ? value.value : value);
    if (!Number.isFinite(n)) throw new Error(`Invalid decimal value: ${String(value)}`);
    this.value = typeof value === "string" && /^-?\d+(\.\d+)?$/.test(value.trim()) ? normalize(value.trim()) : String(n);
  }

  toString() {
    return this.value;
  }

  toJSON() {
    return this.value;
  }

  valueOf() {
    return this.value;
  }

  toNumber() {
    return Number(this.value);
  }

  toFixed(digits?: number) {
    return Number(this.value).toFixed(digits);
  }
}

function normalize(value: string) {
  return value.includes(".") ? value.replace(/0+$/, "").replace(/\.$/, "") : value;
}
