import { db } from "@/lib/db";
import { decimal } from "@/lib/format";
import { unavailableListingIds } from "@/lib/availability";
import { ensureCatalogMasters } from "@/lib/catalog-bootstrap";
import {
  defaultFilterControl,
  isPublicFilterSpec,
  parseConfig,
  type FilterControlType,
  type SpecField,
  type SpecRangeGroup,
  type SubcategoryConfig,
} from "@/lib/catalog-config";
import { resolveRequestPartnerFromHttp } from "@/lib/partner-context";
import { detectPortal } from "@/lib/portal";
import { authorizedMarketplaceProviderWhere, partnerIsPubliclyAvailable } from "@/lib/partner-access";
import { getPublicCms } from "@/lib/cms";
import { getMasterDropdowns } from "@/lib/master-data";

export type SearchQuery = {
  q: string;
  categories: string[];
  subcategories: string[];
  cities: string[];
  areas: string[];
  minPrice: number | null;
  maxPrice: number | null;
  availableOnly: boolean;
  availableFrom: string;
  availableTo: string;
  panels: string[];
  sizes: string[];
  materials: string[];
  inclusions: string[];
  specs: Record<string, string[]>;
  ranges: Record<string, { min: number | null; max: number | null }>;
  sort: string;
  page: number;
  pageSize: number;
};

type SnapshotValue = { specId?: string; name?: string; value?: string };

export type ListingSnapshot = {
  id: string;
  slug: string;
  title: string;
  city: string;
  area: string;
  address: string;
  price: number;
  dimensions: string;
  illumination: string;
  categoryId: string;
  category: string;
  categoryName: string;
  genre: string;
  genreSlug: string;
  subcategoryId: string | null;
  subcategory: string;
  subcategoryName: string;
  provider: string;
  providerId: string;
  image: string;
  available: boolean;
  createdAt: string;
  panelId: string;
  panelName: string;
  sizeId: string;
  sizeName: string;
  materialId: string;
  materialName: string;
  inclusionIds: string[];
  inclusionNames: string[];
  values: Record<string, string>;
  valuesBySpecId: Record<string, string>;
  cardSpecs: { label: string; value: string }[];
};

export type FilterOption = {
  id: string;
  value: string;
  label: string;
  count: number;
  disabled: boolean;
};

export type SearchFilter = {
  id: string;
  key: string;
  name: string;
  group: string;
  subcategoryId: string | null;
  subcategoryName: string;
  control: Exclude<FilterControlType, "">;
  unit: string;
  expanded: boolean;
  multiple: boolean;
  searchable: boolean;
  options: FilterOption[];
  min: number | null;
  max: number | null;
  rangeGroups: SpecRangeGroup[];
};

type CatalogSub = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  config: SubcategoryConfig;
  materialNames: string[];
};

const COMMON_SPEC_KEYS = new Set(["operating_city", "operating city"]);
const PANEL_DUPLICATE_KEYS = new Set(["branding_area", "branding area"]);
const MATERIAL_DUPLICATE_KEYS = new Set(["material_type", "material type"]);

function csv(value: string | null) {
  return (value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function num(value: string | null) {
  if (value == null || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseSearchQuery(searchParams: URLSearchParams): SearchQuery {
  const specs: Record<string, string[]> = {};
  const ranges: Record<string, { min: number | null; max: number | null }> = {};
  for (const [key, value] of searchParams.entries()) {
    if (key.startsWith("spec_")) specs[key.slice(5)] = csv(value);
    if (key.startsWith("min_")) ranges[key.slice(4)] = { ...(ranges[key.slice(4)] || { min: null, max: null }), min: num(value) };
    if (key.startsWith("max_")) ranges[key.slice(4)] = { ...(ranges[key.slice(4)] || { min: null, max: null }), max: num(value) };
  }
  return {
    q: (searchParams.get("q") || "").trim(),
    categories: csv(searchParams.get("category")),
    subcategories: csv(searchParams.get("subcategory")),
    cities: csv(searchParams.get("city")).filter((item) => item !== "all" && item !== "All Cities"),
    areas: csv(searchParams.get("area")),
    minPrice: num(searchParams.get("minPrice")),
    maxPrice: num(searchParams.get("maxPrice")),
    availableOnly: searchParams.get("available") === "1",
    availableFrom: searchParams.get("availableFrom") || "",
    availableTo: searchParams.get("availableTo") || "",
    panels: csv(searchParams.get("panel")),
    sizes: csv(searchParams.get("size")),
    materials: csv(searchParams.get("material")),
    inclusions: csv(searchParams.get("inclusion")),
    specs,
    ranges,
    sort: searchParams.get("sort") || "relevant",
    page: Math.max(1, Number(searchParams.get("page") || 1) || 1),
    pageSize: Math.min(24, Math.max(6, Number(searchParams.get("pageSize") || 9) || 9)),
  };
}

function listingImage(imagesJson: unknown, fallback = "") {
  return Array.isArray(imagesJson) && imagesJson[0] ? String(imagesJson[0]) : fallback;
}

function snapshotOf(listing: {
  attributesJson: unknown;
  subcategoryId: string | null;
  dimensions: string;
}) {
  const raw = listing.attributesJson && typeof listing.attributesJson === "object" ? (listing.attributesJson as Record<string, unknown>) : {};
  const values = raw.values && typeof raw.values === "object" ? (raw.values as Record<string, SnapshotValue>) : {};
  const panel = raw.panel && typeof raw.panel === "object" ? (raw.panel as { id?: string; name?: string }) : null;
  const size = raw.size && typeof raw.size === "object" ? (raw.size as { id?: string; name?: string }) : null;
  const material = raw.material && typeof raw.material === "object" ? (raw.material as { id?: string; name?: string }) : null;
  const inclusions = Array.isArray(raw.inclusions) ? (raw.inclusions as { id?: string; name?: string }[]) : [];
  const byKey: Record<string, string> = {};
  const bySpecId: Record<string, string> = {};
  for (const [key, item] of Object.entries(values)) {
    const value = String(item?.value || "").trim();
    if (!value) continue;
    byKey[key] = value;
    if (item?.specId) bySpecId[item.specId] = value;
  }
  return {
    panelId: panel?.id || "",
    panelName: panel?.name || "",
    sizeId: size?.id || "",
    sizeName: size?.name || listing.dimensions || "",
    materialId: material?.id || "",
    materialName: material?.name || "",
    inclusionIds: inclusions.map((item) => item.id || "").filter(Boolean),
    inclusionNames: inclusions.map((item) => item.name || "").filter(Boolean),
    values: byKey,
    valuesBySpecId: bySpecId,
  };
}

function haystack(listing: ListingSnapshot) {
  return [
    listing.title,
    listing.city,
    listing.area,
    listing.address,
    listing.categoryName,
    listing.subcategoryName,
    listing.genre,
    listing.panelName,
    listing.sizeName,
    listing.materialName,
    listing.inclusionNames.join(" "),
    Object.values(listing.values).join(" "),
    listing.dimensions,
  ]
    .join(" ")
    .toLowerCase();
}

function matchesQuery(listing: ListingSnapshot, q: string) {
  if (!q) return true;
  const hay = haystack(listing);
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => hay.includes(token) || listing.city.toLowerCase().includes(token));
}

function specValue(listing: ListingSnapshot, spec: SpecField) {
  return listing.valuesBySpecId[spec.id] || listing.values[spec.fieldKey] || "";
}

function inRange(value: number, min: number | null, max: number | null) {
  if (min != null && value < min) return false;
  if (max != null && value > max) return false;
  return true;
}

function matchesRangeGroup(value: number, group: SpecRangeGroup) {
  return inRange(value, group.min, group.max);
}

function listingMatchesSpec(listing: ListingSnapshot, spec: SpecField, selected: string[], range?: { min: number | null; max: number | null }) {
  const raw = specValue(listing, spec);
  if (range && (range.min != null || range.max != null)) {
    const numeric = Number(raw);
    if (!raw || !Number.isFinite(numeric) || !inRange(numeric, range.min, range.max)) return false;
  }
  if (!selected.length) return true;
  if (!raw) return false;
  const groups = spec.rangeGroups || [];
  if (groups.length) {
    const numeric = Number(raw);
    if (!Number.isFinite(numeric)) return false;
    return selected.some((id) => {
      const group = groups.find((item) => item.id === id || item.label === id);
      return group ? matchesRangeGroup(numeric, group) : raw === id;
    });
  }
  const parts = raw.split(",").map((item) => item.trim()).filter(Boolean);
  return selected.some((value) => parts.includes(value) || raw === value);
}

function listingMatches(
  listing: ListingSnapshot,
  query: SearchQuery,
  catalog: CatalogSub[],
  blocked: Set<string>,
  ignore?: { key: string; subcategoryId?: string | null }
) {
  if (!matchesQuery(listing, query.q)) return false;
  if (ignore?.key !== "category" && query.categories.length && !query.categories.includes(listing.category) && !query.categories.includes(listing.categoryId)) return false;
  if (ignore?.key !== "subcategory" && query.subcategories.length && !query.subcategories.includes(listing.subcategory) && !query.subcategories.includes(listing.subcategoryId || "")) return false;
  if (ignore?.key !== "city" && query.cities.length && !query.cities.includes(listing.city)) return false;
  if (ignore?.key !== "area" && query.areas.length && !query.areas.includes(listing.area)) return false;
  if (ignore?.key !== "price") {
    if (query.minPrice != null && listing.price < query.minPrice) return false;
    if (query.maxPrice != null && listing.price > query.maxPrice) return false;
  }
  if (ignore?.key !== "available" && query.availableOnly && !listing.available) return false;
  if (ignore?.key !== "dates" && blocked.has(listing.id)) return false;
  const listingSub = catalog.find((item) => item.id === listing.subcategoryId);
  if (ignore?.key !== "panel" && query.panels.length) {
    const relevant = query.panels.filter((value) => listingSub?.config.panels.some((panel) => panel.id === value || panel.name === value));
    if (relevant.length && !relevant.includes(listing.panelId) && !relevant.includes(listing.panelName)) return false;
  }
  if (ignore?.key !== "size" && query.sizes.length) {
    const relevant = query.sizes.filter((value) => listingSub?.config.sizes.some((size) => size.id === value || size.name === value));
    if (relevant.length && !relevant.includes(listing.sizeId) && !relevant.includes(listing.sizeName)) return false;
  }
  if (ignore?.key !== "material" && query.materials.length) {
    const relevant = query.materials.filter(
      (value) =>
        listingSub?.config.materialIds.includes(value) ||
        listingSub?.materialNames.includes(value) ||
        listing.materialId === value ||
        listing.materialName === value
    );
    if (relevant.length && !relevant.includes(listing.materialId) && !relevant.includes(listing.materialName)) return false;
  }
  if (ignore?.key !== "inclusion" && query.inclusions.length) {
    const relevant = query.inclusions.filter((value) => listingSub?.config.inclusionIds.includes(value) || listing.inclusionIds.includes(value) || listing.inclusionNames.includes(value));
    if (relevant.length && !relevant.some((value) => listing.inclusionIds.includes(value) || listing.inclusionNames.includes(value))) return false;
  }

  const selectedSubs = catalog.filter((item) => query.subcategories.includes(item.id) || query.subcategories.includes(item.slug));
  for (const sub of selectedSubs.length ? selectedSubs : catalog) {
    if (listing.subcategoryId !== sub.id) continue;
    const specs = [...sub.config.specifications, ...sub.config.additionalSpecifications];
    for (const spec of specs) {
      if (!isPublicFilterSpec(spec)) continue;
      const selected = query.specs[spec.id] || query.specs[spec.fieldKey] || query.specs[`shared_${spec.fieldKey}`] || [];
      const range = query.ranges[spec.id] || query.ranges[spec.fieldKey] || query.ranges[`shared_${spec.fieldKey}`];
      const ignoring = ignore?.key === spec.id || ignore?.key === spec.fieldKey || ignore?.key === `shared_${spec.fieldKey}`;
      if (ignoring) continue;
      if (!selected.length && !(range && (range.min != null || range.max != null))) continue;
      if (!listingMatchesSpec(listing, spec, selected, range)) return false;
    }
  }
  return true;
}

function countBy(listings: ListingSnapshot[], pick: (listing: ListingSnapshot) => string[]) {
  const counts = new Map<string, number>();
  for (const listing of listings) {
    for (const value of new Set(pick(listing).filter(Boolean))) {
      counts.set(value, (counts.get(value) || 0) + 1);
    }
  }
  return counts;
}

function optionsFrom(counts: Map<string, number>, labels: { id: string; value: string; label: string }[]) {
  return labels
    .map((item) => {
      const count = counts.get(item.id) || counts.get(item.value) || counts.get(item.label) || 0;
      return { ...item, count, disabled: count === 0 };
    })
    .filter((item) => item.count > 0 || labels.length <= 12);
}

function cardSpecsFor(listing: ListingSnapshot, sub: CatalogSub | undefined) {
  const rows: { label: string; value: string }[] = [];
  const push = (label: string, value: string) => {
    if (!value || rows.some((row) => row.label === label)) return;
    rows.push({ label, value });
  };
  if (listing.panelName) push("Branding Type", listing.panelName);
  if (sub) {
    const specs = [...sub.config.specifications, ...sub.config.additionalSpecifications]
      .filter((spec) => spec.isActive && spec.showInDetails)
      .sort((a, b) => a.displayOrder - b.displayOrder);
    for (const spec of specs) {
      if (COMMON_SPEC_KEYS.has(spec.fieldKey) || COMMON_SPEC_KEYS.has(spec.name.toLowerCase())) continue;
      if (MATERIAL_DUPLICATE_KEYS.has(spec.fieldKey) && listing.materialName) continue;
      if (listing.panelName && (PANEL_DUPLICATE_KEYS.has(spec.fieldKey) || PANEL_DUPLICATE_KEYS.has(spec.name.toLowerCase()))) continue;
      push(spec.name, specValue(listing, spec) ? `${specValue(listing, spec)}${spec.unit ? ` ${spec.unit}` : ""}` : "");
      if (rows.length >= 4) break;
    }
  }
  if (listing.sizeName) push("Size", listing.sizeName);
  if (listing.materialName) push("Material", listing.materialName);
  if (listing.values.duration_days && !rows.some((row) => row.label.toLowerCase().includes("duration"))) {
    push("Duration", `${listing.values.duration_days} Days`);
  }
  push("Location", listing.city);
  return rows.slice(0, 6);
}

function suggestTaxonomy(q: string, categories: { id: string; slug: string; name: string }[], subs: CatalogSub[]) {
  const needle = q.trim().toLowerCase();
  if (!needle) return { category: "", subcategory: "" };
  const subMatches = subs.filter((item) => item.name.toLowerCase() === needle || needle.includes(item.name.toLowerCase()) || item.slug === needle.replace(/\s+/g, "-"));
  if (subMatches.length === 1) return { category: subMatches[0].categorySlug, subcategory: subMatches[0].slug };
  const catMatches = categories.filter((item) => item.name.toLowerCase() === needle || needle.includes(`${item.name.toLowerCase()} advertising`) || item.slug === needle);
  if (catMatches.length === 1) return { category: catMatches[0].slug, subcategory: "" };
  return { category: "", subcategory: "" };
}

export async function runPublicSearch(request: Request) {
  await ensureCatalogMasters();
  const url = new URL(request.url);
  const query = parseSearchQuery(url.searchParams);
  const partnerPortal = detectPortal(request.headers.get("host")) === "partner";
  const partner = partnerPortal ? await resolveRequestPartnerFromHttp(request) : null;
  if (partnerPortal && (!partner || !partnerIsPubliclyAvailable(partner))) {
    return emptyPayload(query);
  }

  const [categories, subcategories, materials, inclusions, listings, cms, masters] = await Promise.all([
    db.serviceCategory.findMany({
      where: { isActive: true, status: "ACTIVE" },
      orderBy: { displayOrder: "asc" },
    }),
    db.subcategory.findMany({
      where: { status: "ACTIVE", category: { isActive: true, status: "ACTIVE" } },
      include: { category: true },
      orderBy: { displayOrder: "asc" },
    }),
    db.catalogMaterial.findMany({ where: { isActive: true } }),
    db.catalogInclusion.findMany({ where: { isActive: true }, orderBy: { displayOrder: "asc" } }),
    db.mediaListing.findMany({
      where: {
        approvalStatus: "APPROVED",
        status: "ACTIVE",
        ...(partner ? { providerId: partner.id } : { provider: authorizedMarketplaceProviderWhere }),
      },
      include: { category: true, genre: true, provider: true, availability: true, subcategory: true },
      orderBy: { createdAt: "desc" },
    }),
    getPublicCms(["global"]),
    getMasterDropdowns({ groups: ["sort_option"] }),
  ]);
  const defaultFallbackImg = cms.branding.config.defaultListingImage || "";

  const catalog: CatalogSub[] = subcategories.map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    categoryId: item.categoryId,
    categorySlug: item.category.slug,
    categoryName: item.category.name,
    config: parseConfig(item.configJson),
    materialNames: [],
  }));
  const materialById = new Map(materials.map((item) => [item.id, item]));
  for (const item of catalog) {
    item.materialNames = item.config.materialIds.map((id) => materialById.get(id)?.name || "").filter(Boolean);
  }
  const catalogById = new Map(catalog.map((item) => [item.id, item]));
  const inclusionById = new Map(inclusions.map((item) => [item.id, item]));

  const normalized: ListingSnapshot[] = listings
    .filter((listing) => !listing.subcategory || listing.subcategory.status === "ACTIVE")
    .map((listing) => {
      const snap = snapshotOf(listing);
      const sub = listing.subcategoryId ? catalogById.get(listing.subcategoryId) : undefined;
      const row: ListingSnapshot = {
        id: listing.id,
        slug: listing.slug,
        title: listing.title,
        city: listing.city,
        area: listing.area,
        address: listing.address,
        price: decimal(listing.pricePerMonth),
        dimensions: listing.dimensions,
        illumination: listing.illumination,
        categoryId: listing.categoryId,
        category: listing.category.slug,
        categoryName: listing.category.name,
        genre: listing.genre.name,
        genreSlug: listing.genre.slug,
        subcategoryId: listing.subcategoryId,
        subcategory: listing.subcategory?.slug || "",
        subcategoryName: listing.subcategory?.name || "",
        provider: listing.provider.companyName,
        providerId: listing.providerId,
        image: listingImage(
          listing.imagesJson,
          listing.subcategory?.coverImagePath || listing.category.imagePath || defaultFallbackImg
        ),
        available: listing.availability.some((slot) => slot.status === "AVAILABLE"),
        createdAt: listing.createdAt.toISOString(),
        ...snap,
        cardSpecs: [],
      };
      row.cardSpecs = cardSpecsFor(row, sub);
      return row;
    });

  let blocked = new Set<string>();
  if (query.availableFrom && query.availableTo) {
    const start = new Date(query.availableFrom);
    const end = new Date(query.availableTo);
    if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime())) {
      blocked = await unavailableListingIds(
        normalized.map((item) => item.id),
        start,
        end
      );
    }
  }

  const suggested = suggestTaxonomy(query.q, categories, catalog);
  const matched = normalized.filter((listing) => listingMatches(listing, query, catalog, blocked));
  const sorted = [...matched].sort((a, b) => {
    if (query.sort === "price-asc") return a.price - b.price;
    if (query.sort === "price-desc") return b.price - a.price;
    if (query.sort === "recent") return +new Date(b.createdAt) - +new Date(a.createdAt);
    if (query.sort.startsWith("spec:")) {
      const specId = query.sort.slice(5);
      return Number(b.valuesBySpecId[specId] || 0) - Number(a.valuesBySpecId[specId] || 0);
    }
    if (query.q) {
      const aq = haystack(a).includes(query.q.toLowerCase()) ? 1 : 0;
      const bq = haystack(b).includes(query.q.toLowerCase()) ? 1 : 0;
      if (aq !== bq) return bq - aq;
    }
    return +new Date(b.createdAt) - +new Date(a.createdAt);
  });

  const pageCount = Math.max(1, Math.ceil(sorted.length / query.pageSize));
  const page = Math.min(query.page, pageCount);
  const paged = sorted.slice((page - 1) * query.pageSize, page * query.pageSize);

  const forCategories = normalized.filter((listing) => listingMatches(listing, query, catalog, blocked, { key: "category" }));
  const forSubcategories = normalized.filter((listing) => listingMatches(listing, query, catalog, blocked, { key: "subcategory" }));
  const categoryCounts = countBy(forCategories, (listing) => [listing.category, listing.categoryId]);
  const subcategoryCounts = countBy(forSubcategories, (listing) => [listing.subcategory, listing.subcategoryId || ""]);

  const selectedCategorySlugs = query.categories;
  const visibleCategories = categories
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      count: categoryCounts.get(item.slug) || categoryCounts.get(item.id) || 0,
    }));

  const visibleSubcategories = catalog
    .filter((item) => !selectedCategorySlugs.length || selectedCategorySlugs.includes(item.categorySlug) || selectedCategorySlugs.includes(item.categoryId))
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      name: item.name,
      categoryId: item.categoryId,
      categorySlug: item.categorySlug,
      count: subcategoryCounts.get(item.slug) || subcategoryCounts.get(item.id) || 0,
    }))
    .filter((item) => item.count > 0 || query.subcategories.includes(item.slug) || query.subcategories.includes(item.id) || Boolean(selectedCategorySlugs.length));

  const facetBase = (key: string) => normalized.filter((listing) => listingMatches(listing, query, catalog, blocked, { key }));
  const cityCounts = countBy(facetBase("city"), (listing) => [listing.city]);
  const areaCounts = countBy(facetBase("area"), (listing) => [listing.area]);
  const priceListings = facetBase("price");
  const prices = priceListings.map((item) => item.price);
  const priceMin = prices.length ? Math.min(...prices) : 0;
  const priceMax = prices.length ? Math.max(...prices) : 0;

  const selectedSubs = catalog.filter((item) => query.subcategories.includes(item.id) || query.subcategories.includes(item.slug));
  const filters: SearchFilter[] = [];

  if (selectedSubs.length) {
    const grouped = selectedSubs.length > 1;
    for (const sub of selectedSubs) {
      const group = grouped ? `${sub.name} Filters` : "Advertising Options";
      const subListings = facetBase("panel").filter((listing) => listing.subcategoryId === sub.id);
      if (sub.config.sections.brandingPanels) {
        const panels = sub.config.panels.filter((panel) => panel.isActive).sort((a, b) => a.displayOrder - b.displayOrder);
        const counts = countBy(subListings, (listing) => [listing.panelId, listing.panelName]);
        const options = optionsFrom(
          counts,
          panels.map((panel) => ({ id: panel.id, value: panel.id, label: panel.name }))
        ).filter((item) => item.count > 0);
        if (options.length) {
          filters.push({
            id: `panel:${sub.id}`,
            key: "panel",
            name: "Branding Type",
            group,
            subcategoryId: sub.id,
            subcategoryName: sub.name,
            control: "checkbox",
            unit: "",
            expanded: true,
            multiple: true,
            searchable: options.length > 8,
            options,
            min: null,
            max: null,
            rangeGroups: [],
          });
        }
      }

      const selectedPanels = sub.config.panels.filter((panel) => query.panels.includes(panel.id) || query.panels.includes(panel.name));
      if (sub.config.sections.sizeConfigurations) {
        const sizeListings = facetBase("size").filter((listing) => listing.subcategoryId === sub.id);
        const sizes = sub.config.sizes.filter((size) => {
          if (!size.isActive) return false;
          if (!selectedPanels.length) return true;
          return selectedPanels.some((panel) => panel.sizeIds.includes(size.id) || size.panelId === panel.id);
        });
        const counts = countBy(sizeListings, (listing) => [listing.sizeId, listing.sizeName]);
        const options = optionsFrom(
          counts,
          sizes.map((size) => ({ id: size.id, value: size.id, label: size.name }))
        ).filter((item) => item.count > 0);
        if (options.length) {
          filters.push({
            id: `size:${sub.id}`,
            key: "size",
            name: "Size",
            group,
            subcategoryId: sub.id,
            subcategoryName: sub.name,
            control: "checkbox",
            unit: "",
            expanded: true,
            multiple: true,
            searchable: options.length > 8,
            options,
            min: null,
            max: null,
            rangeGroups: [],
          });
        }
      }

      if (sub.config.sections.materials) {
        const materialListings = facetBase("material").filter((listing) => listing.subcategoryId === sub.id);
        const allowed = selectedPanels.length
          ? new Set(selectedPanels.flatMap((panel) => panel.materialIds))
          : new Set(sub.config.materialIds);
        const counts = countBy(materialListings, (listing) => [listing.materialId, listing.materialName]);
        const options = optionsFrom(
          counts,
          [...allowed].map((id) => {
            const material = materialById.get(id);
            return { id, value: id, label: material?.name || id };
          })
        ).filter((item) => item.count > 0);
        if (options.length) {
          filters.push({
            id: `material:${sub.id}`,
            key: "material",
            name: "Material",
            group,
            subcategoryId: sub.id,
            subcategoryName: sub.name,
            control: "checkbox",
            unit: "",
            expanded: true,
            multiple: true,
            searchable: false,
            options,
            min: null,
            max: null,
            rangeGroups: [],
          });
        }
      }

      if (sub.config.sections.serviceInclusions) {
        const inclusionListings = facetBase("inclusion").filter((listing) => listing.subcategoryId === sub.id);
        const allowed = selectedPanels.length
          ? new Set(selectedPanels.flatMap((panel) => panel.inclusionIds))
          : new Set(sub.config.inclusionIds);
        const counts = countBy(inclusionListings, (listing) => [...listing.inclusionIds, ...listing.inclusionNames]);
        const options = optionsFrom(
          counts,
          [...allowed].map((id) => {
            const inclusion = inclusionById.get(id);
            return { id, value: id, label: inclusion?.name || id };
          })
        ).filter((item) => item.count > 0);
        if (options.length) {
          filters.push({
            id: `inclusion:${sub.id}`,
            key: "inclusion",
            name: "Service Inclusions",
            group,
            subcategoryId: sub.id,
            subcategoryName: sub.name,
            control: "checkbox",
            unit: "",
            expanded: false,
            multiple: true,
            searchable: options.length > 8,
            options,
            min: null,
            max: null,
            rangeGroups: [],
          });
        }
      }

      const specs = [...sub.config.specifications, ...sub.config.additionalSpecifications]
        .filter(isPublicFilterSpec)
        .sort((a, b) => (a.filterDisplayOrder ?? a.displayOrder) - (b.filterDisplayOrder ?? b.displayOrder));
      for (const spec of specs) {
        if (COMMON_SPEC_KEYS.has(spec.fieldKey) || COMMON_SPEC_KEYS.has(spec.name.toLowerCase())) continue;
        if (sub.config.sections.brandingPanels && (PANEL_DUPLICATE_KEYS.has(spec.fieldKey) || PANEL_DUPLICATE_KEYS.has(spec.name.toLowerCase()))) continue;
        if (sub.config.sections.materials && (MATERIAL_DUPLICATE_KEYS.has(spec.fieldKey) || MATERIAL_DUPLICATE_KEYS.has(spec.name.toLowerCase()))) continue;
        const specListings = facetBase(spec.id).filter((listing) => listing.subcategoryId === sub.id);
        const values = specListings.map((listing) => specValue(listing, spec)).filter(Boolean);
        if (!values.length) continue;
        const control = spec.filterControlType || defaultFilterControl(spec.fieldType);
        const numeric = ["number", "decimal", "measurement", "currency"].includes(spec.fieldType);
        const numbers = values.map(Number).filter((value) => Number.isFinite(value));
        let options: FilterOption[] = [];
        if (spec.rangeGroups.length && numbers.length) {
          options = spec.rangeGroups.map((range) => {
            const count = specListings.filter((listing) => {
              const value = Number(specValue(listing, spec));
              return Number.isFinite(value) && matchesRangeGroup(value, range);
            }).length;
            return { id: range.id, value: range.id, label: range.label, count, disabled: count === 0 };
          });
        } else if (!numeric || ["dropdown", "radio", "multiselect", "checkbox", "toggle"].includes(spec.fieldType)) {
          const counts = countBy(specListings, (listing) => specValue(listing, spec).split(",").map((item) => item.trim()));
          const labels = spec.options.filter((option) => option.isActive).length
            ? spec.options.filter((option) => option.isActive).map((option) => ({ id: option.value || option.label, value: option.value || option.label, label: option.label }))
            : [...counts.keys()].map((value) => ({ id: value, value, label: value }));
          options = optionsFrom(counts, labels).filter((item) => item.count > 0);
          if (spec.fieldType === "textarea" && options.length > 20) options = [];
        }
        if (!options.length && !numeric && control !== "text" && control !== "date" && control !== "daterange") continue;
        filters.push({
          id: spec.id,
          key: spec.id,
          name: spec.unit && !spec.name.includes(spec.unit) ? `${spec.name}` : spec.name,
          group,
          subcategoryId: sub.id,
          subcategoryName: sub.name,
          control: numeric && spec.rangeGroups.length ? "checkbox" : control,
          unit: spec.unit,
          expanded: spec.filterExpanded,
          multiple: spec.fieldType === "radio" ? false : spec.allowMultiple,
          searchable: spec.searchWithinOptions || options.length > 8,
          options,
          min: numbers.length ? Math.min(...numbers) : spec.minValue,
          max: numbers.length ? Math.max(...numbers) : spec.maxValue,
          rangeGroups: spec.rangeGroups,
        });
      }
    }
  }

  if (selectedSubs.length > 1) {
    const merged: SearchFilter[] = [];
    const seen = new Map<string, SearchFilter>();
    for (const filter of filters) {
      const spec = selectedSubs
        .flatMap((sub) => [...sub.config.specifications, ...sub.config.additionalSpecifications])
        .find((item) => item.id === filter.id);
      const shareKey = spec ? `${spec.fieldKey}|${spec.unit}|${filter.control}` : "";
      if (spec && shareKey && seen.has(shareKey)) {
        const existing = seen.get(shareKey)!;
        existing.subcategoryId = null;
        existing.subcategoryName = "";
        existing.group = "Shared Specifications";
        existing.id = `shared_${spec.fieldKey}`;
        existing.key = `shared_${spec.fieldKey}`;
        const optionMap = new Map(existing.options.map((option) => [option.value, option]));
        for (const option of filter.options) {
          const current = optionMap.get(option.value);
          if (current) current.count += option.count;
          else optionMap.set(option.value, { ...option });
        }
        existing.options = [...optionMap.values()];
        continue;
      }
      if (spec && shareKey) seen.set(shareKey, filter);
      merged.push(filter);
    }
    filters.splice(0, filters.length, ...merged);
  }

  const sortOptions = (masters.byGroup.sort_option || []).map((item) => ({
    id: item.value,
    label: item.label,
  }));
  if (selectedSubs.length === 1) {
    const numericSpecs = [...selectedSubs[0].config.specifications, ...selectedSubs[0].config.additionalSpecifications].filter(
      (spec) => spec.isActive && ["number", "decimal", "measurement", "currency"].includes(spec.fieldType)
    );
    for (const spec of numericSpecs) {
      if (normalized.some((listing) => listing.subcategoryId === selectedSubs[0].id && specValue(listing, spec) && Number.isFinite(Number(specValue(listing, spec))))) {
        sortOptions.push({ id: `spec:${spec.id}`, label: `Highest ${spec.name}` });
      }
    }
  }

  return {
    query,
    suggested,
    partnerScoped: Boolean(partner),
    categories: visibleCategories,
    subcategories: visibleSubcategories,
    locations: {
      cities: [...cityCounts.entries()].map(([value, count]) => ({ value, label: value, count })).sort((a, b) => a.label.localeCompare(b.label)),
      areas: [...areaCounts.entries()].map(([value, count]) => ({ value, label: value, count })).sort((a, b) => a.label.localeCompare(b.label)),
    },
    price: { min: priceMin, max: priceMax, unit: "Per Month" },
    filters,
    sortOptions,
    listings: paged.map((listing) => ({
      id: listing.id,
      slug: listing.slug,
      title: listing.title,
      city: listing.city,
      area: listing.area,
      address: listing.address,
      price: listing.price,
      priceUnit: "Per Month",
      dimensions: listing.dimensions,
      illumination: listing.illumination,
      category: listing.category,
      categoryName: listing.categoryName,
      genre: listing.genre,
      genreSlug: listing.genreSlug,
      subcategory: listing.subcategory,
      subcategoryName: listing.subcategoryName,
      provider: listing.provider,
      image: listing.image,
      available: listing.available && !blocked.has(listing.id),
      panelName: listing.panelName,
      sizeName: listing.sizeName,
      materialName: listing.materialName,
      cardSpecs: listing.cardSpecs,
    })),
    total: sorted.length,
    page,
    pageSize: query.pageSize,
    pageCount,
  };
}

function emptyPayload(query: SearchQuery) {
  return {
    query,
    suggested: { category: "", subcategory: "" },
    partnerScoped: true,
    categories: [],
    subcategories: [],
    locations: { cities: [], areas: [] },
    price: { min: 0, max: 0, unit: "Per Month" },
    filters: [],
    sortOptions: [],
    listings: [],
    total: 0,
    page: 1,
    pageSize: query.pageSize,
    pageCount: 1,
  };
}
