"use client";

import { useEffect } from "react";

const MENU_ID = "adpinz-profile-menu";

function chevronControl(root: ParentNode) {
  return Array.from(root.querySelectorAll<HTMLElement>("header button, header a")).filter(
    (node) =>
      !node.closest('[data-react-profile-menu="1"]') &&
      Array.from(node.querySelectorAll(".material-symbols-outlined")).some(
        (icon) => icon.textContent?.trim() === "keyboard_arrow_down"
      )
  );
}

function customerControl() {
  const el = document.querySelector<HTMLElement>(
    'header a[href="/account"], header a[href="/profile"], header a[href="/login"], header a[href="/onboarding/role"]'
  );
  if (el?.closest('[data-react-profile-menu="1"]')) return null;
  return el;
}

function closeMenu() {
  document.getElementById(MENU_ID)?.remove();
  document.querySelectorAll<HTMLElement>("[data-profile-menu='open']").forEach((node) => {
    node.removeAttribute("data-profile-menu");
    node.setAttribute("aria-expanded", "false");
  });
}

async function logout() {
  const response = await fetch("/api/session/logout", { method: "POST" });
  const payload = (await response.json().catch(() => ({}))) as { href?: string };
  window.location.href = payload.href || "/login";
}

function openMenu(trigger: HTMLElement, items: { label: string; icon: string; href?: string; logout?: boolean }[]) {
  closeMenu();
  const host = trigger.parentElement;
  if (host) host.style.position = "relative";
  trigger.setAttribute("aria-haspopup", "menu");
  trigger.setAttribute("aria-expanded", "true");
  trigger.setAttribute("data-profile-menu", "open");

  const menu = document.createElement("div");
  menu.id = MENU_ID;
  menu.setAttribute("role", "menu");
  menu.className = "absolute right-0 top-full z-50 mt-2 w-52 rounded-lg border border-border bg-surface py-1.5 shadow-md";

  items.forEach((item) => {
    if (item.logout) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "menuitem");
      button.className =
        "mt-1 border-t border-border-subtle flex w-full items-center gap-2.5 px-3.5 py-2 text-left font-label text-label-md text-danger hover:bg-surface-subtle";
      button.innerHTML = `<span class="material-symbols-outlined text-[18px]" aria-hidden="true">${item.icon}</span><span>${item.label}</span>`;
      button.addEventListener("click", () => {
        void logout();
      });
      menu.appendChild(button);
      return;
    }
    const link = document.createElement("a");
    link.href = item.href || "/";
    link.setAttribute("role", "menuitem");
    link.className =
      "flex items-center gap-2.5 px-3.5 py-2 font-label text-label-md text-on-surface hover:bg-surface-subtle";
    link.innerHTML = `<span class="material-symbols-outlined text-[18px] text-on-surface-muted" aria-hidden="true">${item.icon}</span><span>${item.label}</span>`;
    menu.appendChild(link);
  });

  (host || trigger).appendChild(menu);
}

export function ProfileMenu() {
  useEffect(() => {
    let signedIn = false;
    let roleSlug = "";

    const itemsFor = () => {
      const host = window.location.hostname;
      const pathname = window.location.pathname;
      if (host.startsWith("admin.") || pathname.startsWith("/admin") || roleSlug === "superadmin") {
        return [
          { label: "My Dashboard", icon: "dashboard", href: "/admin/dashboard" },
          { label: "My Profile", icon: "person", href: "/admin/profile" },
          { label: "Settings", icon: "settings", href: "/admin/settings" },
          { label: "Logout", icon: "logout", logout: true },
        ];
      }
      if (host.startsWith("provider.") || pathname.startsWith("/provider") || roleSlug === "provider" || roleSlug === "agent") {
        return [
          { label: "My Dashboard", icon: "dashboard", href: "/provider/dashboard" },
          { label: "My Profile", icon: "person", href: "/provider/profile" },
          ...(roleSlug !== "agent"
            ? [{ label: "Business Profile", icon: "business", href: "/provider/business-profile" }]
            : []),
          { label: "Logout", icon: "logout", logout: true },
        ];
      }
      return [
        { label: "My Dashboard", icon: "dashboard", href: "/campaigns" },
        { label: "My Profile", icon: "person", href: "/campaigns?tab=profile" },
        { label: "Logout", icon: "logout", logout: true },
      ];
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(`#${MENU_ID}`) || target?.closest('[data-react-profile-menu="1"]')) return;
      const trigger = target?.closest<HTMLElement>("header button, header a");
      const chevrons = chevronControl(document);
      const account = signedIn ? customerControl() : null;
      const matched = trigger && (chevrons.includes(trigger) || trigger === account);
      if (!matched || !trigger) {
        closeMenu();
        return;
      }
      if (!signedIn && !chevrons.includes(trigger)) return;
      event.preventDefault();
      event.stopPropagation();
      if (trigger.getAttribute("data-profile-menu") === "open") closeMenu();
      else openMenu(trigger, itemsFor());
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    void fetch("/api/auth/session")
      .then((response) => response.json())
      .then((session: { user?: { email?: string; roleSlug?: string } } | null) => {
        signedIn = Boolean(session?.user?.email);
        roleSlug = session?.user?.roleSlug || "";
      })
      .catch(() => {
        signedIn = false;
      });

    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey);
    return () => {
      closeMenu();
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
