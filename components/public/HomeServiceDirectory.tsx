"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { PublicCategory } from "@/lib/public-catalog";

function categoryBadgeClass(slug: string) {
  if (slug === "indoor") return "bg-info-bg text-on-info-bg";
  if (slug === "outdoor") return "bg-adpinz-yellow-soft text-on-adpinz-yellow";
  if (slug === "digital") return "bg-success-bg text-on-success-bg";
  return "bg-surface-subtle text-on-surface";
}

export function HomeServiceDirectory({
  categories,
  fallbackImage,
  eyebrow = "Service Directory",
  heading = "Explore our services",
}: {
  categories: PublicCategory[];
  fallbackImage: string;
  eyebrow?: string;
  heading?: string;
}) {
  const [activeSlug, setActiveSlug] = useState("all");
  const [query, setQuery] = useState("");

  const allItems = useMemo(
    () =>
      categories.flatMap((cat) =>
        cat.subcategories.map((sub) => ({
          ...sub,
          categoryName: cat.name,
          categorySlug: cat.slug,
          categoryImage: cat.imagePath,
        }))
      ),
    [categories]
  );

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      const catMatch = activeSlug === "all" || item.categorySlug === activeSlug;
      const textMatch = !q || `${item.name} ${item.description} ${item.categoryName}`.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [allItems, activeSlug, query]);

  if (!categories.length) {
    return (
      <div className="bg-surface border border-border rounded-xl p-8 text-center font-body text-body-sm text-on-surface-muted shadow-sm">
        No advertising categories are active yet. Add categories in the Admin Console.
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border rounded-xl p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border-subtle">
        <div>
          <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted mb-1">
            {eyebrow}
          </p>
          <h2 className="font-headline text-headline-lg text-on-surface">
            {heading}
          </h2>
        </div>
      </div>

      <div className="mt-6 bg-adpinz-yellow-soft/60 border-2 border-adpinz-yellow/60 rounded-xl p-3 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter services by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeSlug === "all"}
            onClick={() => setActiveSlug("all")}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              activeSlug === "all"
                ? "bg-adpinz-yellow text-on-adpinz-yellow border-adpinz-yellow-hover font-button text-button-md shadow-sm"
                : "bg-surface border-border text-on-surface hover:border-adpinz-yellow font-label text-label-md"
            }`}
          >
            All ({allItems.length})
          </button>
          {categories.map((cat) => {
            const selected = activeSlug === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveSlug(cat.slug)}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  selected
                    ? "bg-adpinz-yellow text-on-adpinz-yellow border-adpinz-yellow-hover font-button text-button-md shadow-sm"
                    : "bg-surface border-border text-on-surface hover:border-adpinz-yellow font-label text-label-md"
                }`}
              >
                {cat.name} ({cat.subcategories.length})
              </button>
            );
          })}
        </div>

        <div className="relative md:w-72">
          <span className="material-symbols-outlined text-[18px] text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2">
            search
          </span>
          <input
            id="directory-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ad formats..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-surface font-body text-body-sm text-on-surface placeholder:text-on-surface-muted focus:border-adpinz-yellow focus:ring-1 focus:ring-adpinz-yellow"
          />
        </div>
      </div>

      <div id="directory-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-6">
        {visibleItems.length === 0 ? (
          <div className="col-span-full py-10 text-center font-body text-body-sm text-on-surface-muted">
            No advertising formats match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          visibleItems.map((sub) => {
            const img = sub.coverImagePath || sub.categoryImage || fallbackImage;
            return (
              <article
                key={sub.id}
                data-cat={sub.categorySlug}
                className="bg-surface border border-border rounded-lg overflow-hidden shadow-sm hover:border-adpinz-yellow hover:shadow-md transition-all duration-state-change flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-40 bg-surface-subtle overflow-hidden">
                    {img ? (
                      <img
                        src={img}
                        alt={sub.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-on-surface-muted">
                        <Icon name={sub.icon} className="text-[36px]" />
                      </div>
                    )}
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-full font-label text-caption ${categoryBadgeClass(sub.categorySlug)}`}
                    >
                      {sub.categoryName}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-headline text-headline-md text-on-surface">{sub.name}</h3>
                    {sub.description ? (
                      <p className="font-body text-body-sm text-on-surface-muted mt-1.5 text-balance">
                        {sub.description}
                      </p>
                    ) : null}
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
                  <span className="font-label text-caption text-on-surface-muted">Always On</span>
                  <a
                    href={`/services?category=${encodeURIComponent(sub.categorySlug)}&subcategory=${encodeURIComponent(sub.slug)}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-adpinz-yellow-soft hover:bg-adpinz-yellow border border-adpinz-yellow/50 font-button text-label-md text-on-adpinz-yellow transition-colors"
                  >
                    Explore more
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
