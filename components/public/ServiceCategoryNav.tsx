import { Icon } from "@/components/ui/Icon";
import { getPublicCatalog } from "@/lib/public-catalog";

export async function ServiceCategoryNav() {
  const catalog = await getPublicCatalog();

  const items: Array<{ label: string; icon: string; href: string }> = [
    ...catalog.categories.map((cat) => ({
      label: cat.name,
      icon: cat.icon || "category",
      href: `/services?category=${encodeURIComponent(cat.slug)}`,
    })),
    ...catalog.subcategories.slice(0, 6).map((sub) => ({
      label: sub.name,
      icon: sub.icon || "campaign",
      href: `/services?category=${encodeURIComponent(sub.categorySlug)}&subcategory=${encodeURIComponent(sub.slug)}`,
    })),
  ];

  return (
    <nav aria-label="Service categories" className="overflow-x-auto border-t border-adpinz-yellow-hover bg-adpinz-yellow text-on-adpinz-yellow">
      <div className="site-width mx-auto flex h-11 w-max items-center gap-6 px-4 sm:px-6 lg:justify-center">
        {items.map((item) => (
          <a
            key={`${item.href}-${item.label}`}
            href={item.href}
            className="inline-flex h-full items-center gap-1.5 whitespace-nowrap font-label text-label-sm font-semibold hover:underline focus-visible:underline"
          >
            <Icon name={item.icon} className="text-[16px]" />
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
