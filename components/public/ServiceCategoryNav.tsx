import { Icon } from "@/components/ui/Icon";

const links = [
  ["Outdoor", "signpost", "outdoor"],
  ["Indoor", "storefront", "indoor"],
  ["Digital", "tv", "digital"],
  ["Mall Media", "shopping_bag", "indoor", "Mall Advertising"],
  ["Transit", "directions_bus", "outdoor", "Transit Media"],
  ["Cinema", "movie", "indoor", "Cinema Advertising"],
  ["Airport", "flight", "indoor", "Airport Advertising"],
  ["Hoardings", "view_carousel", "outdoor", "Hoardings & Billboards"],
] as const;

export function ServiceCategoryNav() {
  return (
    <nav aria-label="Service categories" className="overflow-x-auto border-t border-adpinz-yellow-hover bg-adpinz-yellow text-on-adpinz-yellow">
      <div className="site-width mx-auto flex h-11 w-max items-center gap-6 px-4 sm:px-6 lg:justify-center">
        {links.map(([label, icon, category, service]) => {
          const params = new URLSearchParams({ category });
          if (service) params.set("service", service);
          return (
            <a key={label} href={`/services?${params}`} className="inline-flex h-full items-center gap-1.5 whitespace-nowrap font-label text-label-sm font-semibold hover:underline focus-visible:underline">
              <Icon name={icon} className="text-[16px]" />
              {label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
