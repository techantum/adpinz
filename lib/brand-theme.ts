import type { BrandingPayload } from "@/lib/cms";

export type BrandPalette = {
  primary: string;
  primaryHover: string;
  secondary: string;
  secondaryHover: string;
  lightAccentBg: string;
  appBackground: string;
  cardBackground: string;
  primaryText: string;
  secondaryText: string;
  borderColor: string;
  success: string;
  warning: string;
  error: string;
  info: string;
};

export const CLASSIC_YELLOW_PALETTE: BrandPalette = {
  primary: "#FFC400",
  primaryHover: "#F2B900",
  secondary: "#111317",
  secondaryHover: "#1B1E24",
  lightAccentBg: "#FFF9E2",
  appBackground: "#F7F8FA",
  cardBackground: "#FFFFFF",
  primaryText: "#171717",
  secondaryText: "#667085",
  borderColor: "#E5E7EB",
  success: "#12883E",
  warning: "#D97706",
  error: "#DC2626",
  info: "#3473DB",
};

export const ORANGE_NAVY_PALETTE: BrandPalette = {
  primary: "#E13401",
  primaryHover: "#C92E00",
  secondary: "#0C2032",
  secondaryHover: "#18364D",
  lightAccentBg: "#FFF2ED",
  appBackground: "#F6F8FA",
  cardBackground: "#FFFFFF",
  primaryText: "#0C2032",
  secondaryText: "#64748B",
  borderColor: "#E2E8F0",
  success: "#16A34A",
  warning: "#D97706",
  error: "#DC2626",
  info: "#2563EB",
};

export const BRAND_COLOR_FIELDS: Array<{
  key: keyof BrandPalette;
  label: string;
  description: string;
}> = [
  { key: "primary", label: "Primary Brand", description: "Main CTA buttons, active tabs, highlights" },
  { key: "primaryHover", label: "Primary Hover", description: "Hover state for primary buttons and links" },
  { key: "secondary", label: "Secondary Brand / Sidebar", description: "Dark sidebar, footer, and dark header surfaces" },
  { key: "secondaryHover", label: "Secondary Hover", description: "Hover state on dark sidebar and dark buttons" },
  { key: "lightAccentBg", label: "Light Accent Background", description: "Soft highlight tint behind icons and active cards" },
  { key: "appBackground", label: "Application Background", description: "Page canvas background across website & portals" },
  { key: "cardBackground", label: "Card Background", description: "Surface background for cards, modals, and inputs" },
  { key: "primaryText", label: "Primary Text", description: "Main headings, body copy, and table values" },
  { key: "secondaryText", label: "Secondary Text", description: "Muted subtitles, labels, and captions" },
  { key: "borderColor", label: "Border / Divider", description: "Card outlines, table rules, and input borders" },
  { key: "success", label: "Success", description: "Approved, published, and paid status accents" },
  { key: "warning", label: "Warning", description: "Pending review and caution indicators" },
  { key: "error", label: "Error", description: "Rejected, failed, and destructive action accents" },
  { key: "info", label: "Information", description: "Informational badges and secondary highlights" },
];

function validHex(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toUpperCase();
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = validHex(hex, "#000000").slice(1);
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function mixHex(hexA: string, hexB: string, weightA: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightA));
  const r = Math.round(r1 * w + r2 * (1 - w));
  const g = Math.round(g1 * w + g2 * (1 - w));
  const b = Math.round(b1 * w + b2 * (1 - w));
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

function contrastOn(hex: string): string {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.42 ? "#111317" : "#FFFFFF";
}

function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function extractBrandPalette(branding: BrandingPayload): BrandPalette {
  const cfg = branding.config;
  return {
    primary: validHex(branding.primaryColor || cfg.primaryColor, CLASSIC_YELLOW_PALETTE.primary),
    primaryHover: validHex(cfg.hoverColor, CLASSIC_YELLOW_PALETTE.primaryHover),
    secondary: validHex(branding.secondaryColor || cfg.secondaryColor, CLASSIC_YELLOW_PALETTE.secondary),
    secondaryHover: validHex(cfg.secondaryHoverColor, CLASSIC_YELLOW_PALETTE.secondaryHover),
    lightAccentBg: validHex(cfg.lightAccentBg, CLASSIC_YELLOW_PALETTE.lightAccentBg),
    appBackground: validHex(cfg.canvasColor, CLASSIC_YELLOW_PALETTE.appBackground),
    cardBackground: validHex(cfg.cardColor, CLASSIC_YELLOW_PALETTE.cardBackground),
    primaryText: validHex(cfg.primaryTextColor, CLASSIC_YELLOW_PALETTE.primaryText),
    secondaryText: validHex(cfg.secondaryTextColor, CLASSIC_YELLOW_PALETTE.secondaryText),
    borderColor: validHex(cfg.borderColor, CLASSIC_YELLOW_PALETTE.borderColor),
    success: validHex(cfg.successColor, CLASSIC_YELLOW_PALETTE.success),
    warning: validHex(cfg.warningColor, CLASSIC_YELLOW_PALETTE.warning),
    error: validHex(cfg.errorColor, CLASSIC_YELLOW_PALETTE.error),
    info: validHex(cfg.infoColor, CLASSIC_YELLOW_PALETTE.info),
  };
}

function sanitizeFontName(font: string | undefined, fallback: string): string {
  const cleaned = (font || "").replace(/[^a-zA-Z0-9\s-]/g, "").trim();
  return cleaned || fallback;
}

export function brandingToCssVars(branding: BrandingPayload): Record<string, string> {
  const p = extractBrandPalette(branding);
  const headingFont = sanitizeFontName(branding.fontHeading, "Plus Jakarta Sans");
  const bodyFont = sanitizeFontName(branding.fontBody, "Inter");

  const headingStack =
    headingFont === "Plus Jakarta Sans"
      ? `var(--font-plus-jakarta), var(--font-inter), sans-serif`
      : `"${headingFont}", var(--font-plus-jakarta), var(--font-inter), sans-serif`;
  const bodyStack =
    bodyFont === "Inter"
      ? `var(--font-inter), Inter, sans-serif`
      : `"${bodyFont}", var(--font-inter), sans-serif`;

  return {
    "--brand-primary": p.primary,
    "--brand-primary-hover": p.primaryHover,
    "--brand-primary-soft": p.lightAccentBg,
    "--brand-primary-tint": mixHex(p.primary, "#FFFFFF", 0.18),
    "--brand-on-primary": contrastOn(p.primary),
    "--brand-primary-ring": rgba(p.primary, 0.24),
    "--brand-row-hover": rgba(p.primary, 0.06),

    "--brand-secondary": p.secondary,
    "--brand-secondary-hover": p.secondaryHover,
    "--brand-sidebar-border": mixHex(p.secondary, "#FFFFFF", 0.86),
    "--brand-sidebar-text": contrastOn(p.secondary) === "#FFFFFF" ? "#E5E7EB" : "#111317",
    "--brand-sidebar-muted": contrastOn(p.secondary) === "#FFFFFF" ? "#9CA3AF" : "#4B5563",

    "--brand-canvas-bg": p.appBackground,
    "--brand-surface": p.cardBackground,
    "--brand-surface-subtle": mixHex(p.appBackground, p.cardBackground, 0.65),
    "--brand-text-primary": p.primaryText,
    "--brand-text-secondary": p.secondaryText,
    "--brand-border": p.borderColor,
    "--brand-border-subtle": mixHex(p.borderColor, p.cardBackground, 0.5),

    "--brand-success": p.success,
    "--brand-success-bg": mixHex(p.success, "#FFFFFF", 0.14),
    "--brand-on-success-bg": mixHex(p.success, "#000000", 0.72),

    "--brand-warning": p.warning,
    "--brand-warning-bg": mixHex(p.warning, "#FFFFFF", 0.15),
    "--brand-on-warning-bg": mixHex(p.warning, "#000000", 0.68),

    "--brand-danger": p.error,
    "--brand-danger-bg": mixHex(p.error, "#FFFFFF", 0.12),
    "--brand-on-danger-bg": mixHex(p.error, "#000000", 0.72),

    "--brand-info": p.info,
    "--brand-info-bg": mixHex(p.info, "#FFFFFF", 0.14),
    "--brand-on-info-bg": mixHex(p.info, "#000000", 0.72),

    "--brand-font-heading": headingStack,
    "--brand-font-body": bodyStack,
  };
}

export function brandingCssBlock(branding: BrandingPayload): string {
  const vars = brandingToCssVars(branding);
  const body = Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n");
  return `:root {\n${body}\n}`;
}

export function googleFontsUrlForBranding(branding: BrandingPayload): string | null {
  const bundled = new Set(["Inter", "Plus Jakarta Sans"]);
  const needed = Array.from(
    new Set(
      [branding.fontHeading, branding.fontBody]
        .map((f) => sanitizeFontName(f, ""))
        .filter((f) => f && !bundled.has(f))
    )
  );
  if (!needed.length) return null;
  const families = needed
    .map((name) => `family=${encodeURIComponent(name)}:wght@400;500;600;700;800`)
    .join("&");
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}
