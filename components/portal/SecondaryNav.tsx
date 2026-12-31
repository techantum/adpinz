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
  actions,
}: {
  title?: string;
  items: SecondaryNavItem[];
  active: string;
  onChange?: (id: string) => void;
  actions?: React.ReactNode;
}) {
  return (
    <div
      className="bg-surface border border-border rounded-xl p-1.5 shadow-sm flex flex-wrap items-center justify-between gap-2"
      aria-label={title || "Section navigation"}
    >
      <nav className="flex items-center gap-1 overflow-x-auto" role="tablist">
        {items.map((item) => {
          const selected = item.id === active;
          const className = `inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg font-label text-label-md transition-colors whitespace-nowrap ${
            selected
              ? "bg-adpinz-yellow text-on-adpinz-yellow shadow-sm"
              : "text-on-surface-muted hover:text-on-surface hover:bg-surface-subtle"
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
      {actions ? <div className="flex items-center gap-2 shrink-0 px-1">{actions}</div> : null}
    </div>
  );
}
