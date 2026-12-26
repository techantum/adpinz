export const CATALOG_STATUSES = ["DRAFT", "ACTIVE", "INACTIVE", "ARCHIVED"] as const;
export type CatalogStatus = (typeof CATALOG_STATUSES)[number];

export const SPEC_FIELD_TYPES = [
  "text",
  "textarea",
  "number",
  "decimal",
  "dropdown",
  "multiselect",
  "radio",
  "checkbox",
  "toggle",
  "date",
  "daterange",
  "measurement",
  "currency",
  "url",
] as const;
export type SpecFieldType = (typeof SPEC_FIELD_TYPES)[number];

export const SIZE_UNITS = ["ft", "in", "cm", "m", "px"] as const;
export type SizeUnit = (typeof SIZE_UNITS)[number];

export const FILTER_CONTROL_TYPES = [
  "",
  "checkbox",
  "dropdown",
  "radio",
  "toggle",
  "range",
  "slider",
  "date",
  "daterange",
  "text",
] as const;
export type FilterControlType = (typeof FILTER_CONTROL_TYPES)[number];

export type SpecRangeGroup = {
  id: string;
  label: string;
  min: number | null;
  max: number | null;
};

export const DEFAULT_QUANTITY_RANGES: SpecRangeGroup[] = [
  { id: "qty-1-10", label: "1–10", min: 1, max: 10 },
  { id: "qty-11-25", label: "11–25", min: 11, max: 25 },
  { id: "qty-26-50", label: "26–50", min: 26, max: 50 },
  { id: "qty-51-100", label: "51–100", min: 51, max: 100 },
  { id: "qty-101", label: "101 and above", min: 101, max: null },
];

export type SpecOption = {
  id: string;
  label: string;
  value: string;
  displayOrder: number;
  isDefault: boolean;
  isActive: boolean;
};

export type SpecField = {
  id: string;
  name: string;
  fieldKey: string;
  fieldType: SpecFieldType;
  placeholder: string;
  helpText: string;
  defaultValue: string;
  required: boolean;
  displayOrder: number;
  isActive: boolean;
  showInForm: boolean;
  showInDetails: boolean;
  availableAsFilter: boolean;
  filterControlType: FilterControlType;
  filterDisplayOrder: number | null;
  filterExpanded: boolean;
  allowMultiple: boolean;
  searchWithinOptions: boolean;
  rangeGroups: SpecRangeGroup[];
  minValue: number | null;
  maxValue: number | null;
  decimalPrecision: number | null;
  unit: string;
  panelId: string | null;
  options: SpecOption[];
};

export type SizeConfig = {
  id: string;
  name: string;
  code: string;
  length: number | null;
  height: number | null;
  unit: SizeUnit;
  area: number | null;
  isDefault: boolean;
  isActive: boolean;
  panelId: string | null;
};

export type BrandingPanel = {
  id: string;
  name: string;
  code: string;
  description: string;
  images: string[];
  videoPath: string;
  sizeIds: string[];
  materialIds: string[];
  inclusionIds: string[];
  displayOrder: number;
  isDefault: boolean;
  isActive: boolean;
  previewImage: string;
  markers: { label: string; x: number; y: number }[];
};

export type MediaItem = {
  id: string;
  kind: "IMAGE" | "VIDEO" | "FOOTAGE";
  path: string;
  title: string;
  caption: string;
  altText: string;
  thumbnail: string;
  description: string;
  displayOrder: number;
  isPrimary: boolean;
  panelId: string | null;
};

export type SubcategorySections = {
  specifications: boolean;
  additionalSpecifications: boolean;
  brandingPanels: boolean;
  sizeConfigurations: boolean;
  materials: boolean;
  serviceInclusions: boolean;
  mediaReferences: boolean;
  panelView: boolean;
};

export type SubcategoryConfig = {
  sections: SubcategorySections;
  specifications: SpecField[];
  additionalSpecifications: SpecField[];
  panels: BrandingPanel[];
  sizes: SizeConfig[];
  materialIds: string[];
  inclusionIds: string[];
  media: MediaItem[];
};

export const DEFAULT_SECTIONS: SubcategorySections = {
  specifications: true,
  additionalSpecifications: false,
  brandingPanels: false,
  sizeConfigurations: false,
  materials: false,
  serviceInclusions: false,
  mediaReferences: true,
  panelView: false,
};

export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function fieldKeyFromName(value: string) {
  return slugify(value).replace(/-/g, "_") || "field";
}

export function newId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

export function emptySpec(order = 1): SpecField {
  return {
    id: newId("spec"),
    name: "",
    fieldKey: "",
    fieldType: "text",
    placeholder: "",
    helpText: "",
    defaultValue: "",
    required: false,
    displayOrder: order,
    isActive: true,
    showInForm: true,
    showInDetails: true,
    availableAsFilter: true,
    filterControlType: "",
    filterDisplayOrder: null,
    filterExpanded: true,
    allowMultiple: true,
    searchWithinOptions: false,
    rangeGroups: [],
    minValue: null,
    maxValue: null,
    decimalPrecision: null,
    unit: "",
    panelId: null,
    options: [],
  };
}

export function defaultFilterControl(fieldType: SpecFieldType): Exclude<FilterControlType, ""> {
  if (fieldType === "dropdown" || fieldType === "multiselect" || fieldType === "checkbox") return "checkbox";
  if (fieldType === "radio") return "radio";
  if (fieldType === "toggle") return "toggle";
  if (fieldType === "number" || fieldType === "decimal" || fieldType === "measurement") return "range";
  if (fieldType === "currency") return "slider";
  if (fieldType === "date") return "date";
  if (fieldType === "daterange") return "daterange";
  return "text";
}

export function normalizeSpec(spec: Partial<SpecField> & Pick<SpecField, "id">): SpecField {
  const fieldType = (SPEC_FIELD_TYPES as readonly string[]).includes(String(spec.fieldType))
    ? (spec.fieldType as SpecFieldType)
    : "text";
  const filterControlType = (FILTER_CONTROL_TYPES as readonly string[]).includes(String(spec.filterControlType || ""))
    ? ((spec.filterControlType || "") as FilterControlType)
    : "";
  return {
    id: spec.id,
    name: spec.name || "",
    fieldKey: spec.fieldKey || fieldKeyFromName(spec.name || spec.id),
    fieldType,
    placeholder: spec.placeholder || "",
    helpText: spec.helpText || "",
    defaultValue: spec.defaultValue || "",
    required: Boolean(spec.required),
    displayOrder: Number(spec.displayOrder || 0),
    isActive: spec.isActive !== false,
    showInForm: spec.showInForm !== false,
    showInDetails: spec.showInDetails !== false,
    availableAsFilter: spec.availableAsFilter !== false,
    filterControlType,
    filterDisplayOrder: spec.filterDisplayOrder == null ? null : Number(spec.filterDisplayOrder),
    filterExpanded: spec.filterExpanded !== false,
    allowMultiple: spec.allowMultiple !== false,
    searchWithinOptions: Boolean(spec.searchWithinOptions),
    rangeGroups: Array.isArray(spec.rangeGroups)
      ? spec.rangeGroups.map((group, index) => ({
          id: group.id || `range-${index + 1}`,
          label: group.label || "",
          min: group.min == null || group.min === ("" as unknown) ? null : Number(group.min),
          max: group.max == null || group.max === ("" as unknown) ? null : Number(group.max),
        }))
      : [],
    minValue: spec.minValue == null ? null : Number(spec.minValue),
    maxValue: spec.maxValue == null ? null : Number(spec.maxValue),
    decimalPrecision: spec.decimalPrecision == null ? null : Number(spec.decimalPrecision),
    unit: spec.unit || "",
    panelId: spec.panelId || null,
    options: Array.isArray(spec.options) ? spec.options : [],
  };
}

export function isPublicFilterSpec(spec: SpecField) {
  if (!spec.isActive || !spec.availableAsFilter) return false;
  if (spec.fieldType === "url") return false;
  const hay = `${spec.name} ${spec.fieldKey} ${spec.helpText}`.toLowerCase();
  return !/(internal|confidential|admin only|commission|margin|base price)/.test(hay);
}

export function emptySize(order = 1): SizeConfig {
  return {
    id: newId("size"),
    name: "",
    code: `SIZE-${order}`,
    length: null,
    height: null,
    unit: "ft",
    area: null,
    isDefault: order === 1,
    isActive: true,
    panelId: null,
  };
}

export function emptyPanel(order = 1): BrandingPanel {
  return {
    id: newId("panel"),
    name: "",
    code: `PANEL-${order}`,
    description: "",
    images: [],
    videoPath: "",
    sizeIds: [],
    materialIds: [],
    inclusionIds: [],
    displayOrder: order,
    isDefault: order === 1,
    isActive: true,
    previewImage: "",
    markers: [],
  };
}

export function emptyConfig(): SubcategoryConfig {
  return {
    sections: { ...DEFAULT_SECTIONS },
    specifications: [],
    additionalSpecifications: [],
    panels: [],
    sizes: [],
    materialIds: [],
    inclusionIds: [],
    media: [],
  };
}

export function parseConfig(value: unknown): SubcategoryConfig {
  const base = emptyConfig();
  if (!value || typeof value !== "object") return base;
  const raw = value as Partial<SubcategoryConfig>;
  return {
    sections: { ...base.sections, ...(raw.sections || {}) },
    specifications: Array.isArray(raw.specifications) ? raw.specifications.map((spec) => normalizeSpec(spec)) : [],
    additionalSpecifications: Array.isArray(raw.additionalSpecifications)
      ? raw.additionalSpecifications.map((spec) => normalizeSpec(spec))
      : [],
    panels: Array.isArray(raw.panels) ? raw.panels : [],
    sizes: Array.isArray(raw.sizes) ? raw.sizes.map((size) => ({ ...size, area: calcArea(size.length, size.height, size.unit) })) : [],
    materialIds: Array.isArray(raw.materialIds) ? raw.materialIds : [],
    inclusionIds: Array.isArray(raw.inclusionIds) ? raw.inclusionIds : [],
    media: Array.isArray(raw.media) ? raw.media : [],
  };
}

const TO_METERS: Record<SizeUnit, number> = {
  ft: 0.3048,
  in: 0.0254,
  cm: 0.01,
  m: 1,
  px: 1,
};

export function calcArea(length: number | null | undefined, height: number | null | undefined, unit: SizeUnit) {
  if (length == null || height == null || Number.isNaN(length) || Number.isNaN(height)) return null;
  if (unit === "px") return Number((length * height).toFixed(2));
  const lengthM = length * TO_METERS[unit];
  const heightM = height * TO_METERS[unit];
  const areaM = lengthM * heightM;
  const unitSq = TO_METERS[unit] * TO_METERS[unit];
  return Number((areaM / unitSq).toFixed(2));
}

export function areaLabel(unit: SizeUnit) {
  if (unit === "ft") return "sq. ft.";
  if (unit === "in") return "sq. in.";
  if (unit === "cm") return "sq. cm";
  if (unit === "m") return "sq. m";
  return "px²";
}

export function unitLabel(unit: SizeUnit) {
  if (unit === "ft") return "ft";
  if (unit === "in") return "in";
  if (unit === "cm") return "cm";
  if (unit === "m") return "m";
  return "px";
}

export function isLiveStatus(status: string) {
  return status === "ACTIVE";
}

export function listingUsesConfig(attributes: unknown, ids: string[]) {
  const hay = JSON.stringify(attributes || {});
  return ids.some((id) => hay.includes(id));
}

export function categoryStatusFromFlags(isActive: boolean, status?: string | null): CatalogStatus {
  if (status && CATALOG_STATUSES.includes(status as CatalogStatus)) return status as CatalogStatus;
  return isActive ? "ACTIVE" : "INACTIVE";
}
