"use client";

export type SecondaryNavItem = {
  id: string;
  label: string;
  icon?: string;
  href?: string;
};

export function SecondaryNav({
  title,
  items,
  active,
  onChange,
}: {
  title?: string;
  items: SecondaryNavItem[];
  active: string;
  onChange?: (id: string) => void;
}) {
  return (
    <aside
      className="w-full lg:w-[232px] shrink-0 bg-surface border border-border rounded-xl p-2 lg:sticky lg:top-[96px]"
      aria-label={title || "Section navigation"}
    >
      {title ? <p className="px-3 py-2 font-label text-label-sm text-on-surface-muted">{title}</p> : null}
      <nav className="flex lg:flex-col gap-1 overflow-x-auto" role="tablist">
        {items.map((item) => {
          const selected = item.id === active;
          const className = `w-full inline-flex items-center justify-start gap-2 h-10 px-3 rounded font-label text-label-md transition-colors whitespace-nowrap ${
            selected ? "bg-adpinz-yellow text-on-adpinz-yellow" : "text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle"
          }`;
          const content = (
            <>
              {item.icon ? <span className="material-symbols-outlined text-[18px]">{item.icon}</span> : null}
              <span>{item.label}</span>
            </>
          );
          if (item.href) {
            return (
              <a key={item.id} href={item.href} className={className} aria-current={selected ? "page" : undefined} role="tab" aria-selected={selected}>
                {content}
              </a>
            );
          }
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onChange?.(item.id)}
              className={className}
            >
              {content}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
